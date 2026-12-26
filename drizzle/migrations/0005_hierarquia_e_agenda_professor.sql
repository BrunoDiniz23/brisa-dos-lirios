alter table public.admin_emails add column access text not null default 'admin'
  check (access in ('mestre', 'admin', 'professor'));

create or replace function public.grant_pending_admin()
returns trigger language plpgsql security definer set search_path = public as $$
declare _access text;
begin
  if new.email_confirmed_at is null then return new; end if;
  select a.access into _access from public.admin_emails a where lower(a.email) = lower(new.email);
  if _access is null then return new; end if;
  if _access in ('mestre', 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin') on conflict (user_id, role) do nothing;
  end if;
  if _access in ('mestre', 'professor') then
    insert into public.user_roles (user_id, role) values (new.id, 'professor') on conflict (user_id, role) do nothing;
  end if;
  return new;
end $$;
revoke execute on function public.grant_pending_admin() from public, anon, authenticated;

create function public.team_members()
returns table (email text, is_owner boolean, access text, has_account boolean)
language sql stable security definer set search_path = public as $$
  select a.email, a.is_owner, a.access,
    exists (select 1 from auth.users u where lower(u.email) = lower(a.email) and u.email_confirmed_at is not null)
  from public.admin_emails a
  order by a.is_owner desc, a.created_at;
$$;

create function public.team_set_access(_email text, _access text)
returns boolean language plpgsql security definer set search_path = public as $$
declare _e text := lower(trim(_email));
begin
  if _access not in ('mestre', 'admin', 'professor') then return false; end if;
  if _access = 'professor' and exists (select 1 from public.admin_emails a where lower(a.email) = _e and a.is_owner) then
    return false;
  end if;
  insert into public.admin_emails (email, access) values (_e, _access)
  on conflict (email) do update set access = excluded.access;

  delete from public.user_roles r using auth.users u
  where r.user_id = u.id and lower(u.email) = _e
    and ((r.role = 'admin' and _access = 'professor') or (r.role = 'professor' and _access = 'admin'));

  insert into public.user_roles (user_id, role)
  select u.id, x.role from auth.users u
  cross join (values ('admin'::public.app_role), ('professor'::public.app_role)) as x(role)
  where lower(u.email) = _e and u.email_confirmed_at is not null
    and ((x.role = 'admin' and _access in ('mestre', 'admin')) or (x.role = 'professor' and _access in ('mestre', 'professor')))
  on conflict (user_id, role) do nothing;
  return true;
end $$;

create or replace function public.team_remove(_email text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.admin_emails a where lower(a.email) = lower(trim(_email)) and a.is_owner) then
    return false;
  end if;
  delete from public.user_roles r using auth.users u
  where r.user_id = u.id and r.role in ('admin', 'professor') and lower(u.email) = lower(trim(_email));
  delete from public.admin_emails a where lower(a.email) = lower(trim(_email));
  return true;
end $$;

revoke execute on function public.team_members() from public, anon, authenticated;
revoke execute on function public.team_set_access(text, text) from public, anon, authenticated;
revoke execute on function public.team_remove(text) from public, anon, authenticated;
grant execute on function public.team_members() to service_role;
grant execute on function public.team_set_access(text, text) to service_role;
grant execute on function public.team_remove(text) to service_role;
comment on function public.team_add(text) is 'DEPRECATED: replaced by team_set_access';
comment on function public.team_list() is 'DEPRECATED: replaced by team_members';

create table public.teacher_blocks (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  date date not null,
  time text not null check (time ~ '^(0[6-9]|1[0-6]):00$'),
  kind text not null check (kind in ('indisponivel', 'particular')),
  created_at timestamptz not null default now(),
  unique (teacher_id, date, time)
);
grant select, insert, delete on public.teacher_blocks to authenticated;
grant all on public.teacher_blocks to service_role;
alter table public.teacher_blocks enable row level security;
create policy "Teacher reads own agenda" on public.teacher_blocks for select to authenticated
  using (teacher_id = (select auth.uid()));
create policy "Teacher blocks own agenda" on public.teacher_blocks for insert to authenticated
  with check (teacher_id = (select auth.uid()) and (select public.has_role((select auth.uid()), 'professor')));
create policy "Teacher frees own agenda" on public.teacher_blocks for delete to authenticated
  using (teacher_id = (select auth.uid()));