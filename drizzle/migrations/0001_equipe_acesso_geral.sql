alter table public.admin_emails add column is_owner boolean not null default false;

insert into public.admin_emails (email, is_owner) values ('jbarretodiniz123@gmail.com', true)
on conflict (email) do update set is_owner = true;

create or replace function public.team_is_owner(_user_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from auth.users u
    join public.admin_emails a on lower(a.email) = lower(u.email)
    where u.id = _user_id and u.email_confirmed_at is not null and a.is_owner
  );
$$;

create or replace function public.team_list()
returns table (email text, is_owner boolean, has_account boolean, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select a.email, a.is_owner,
    exists (select 1 from auth.users u where lower(u.email) = lower(a.email) and u.email_confirmed_at is not null),
    a.created_at
  from public.admin_emails a
  order by a.is_owner desc, a.created_at;
$$;

create or replace function public.team_add(_email text)
returns void language plpgsql security definer set search_path = public as $$
begin
  insert into public.admin_emails (email) values (lower(trim(_email))) on conflict (email) do nothing;
  insert into public.user_roles (user_id, role)
  select u.id, 'admin'::public.app_role from auth.users u
  where lower(u.email) = lower(trim(_email)) and u.email_confirmed_at is not null
  on conflict (user_id, role) do nothing;
end $$;

create or replace function public.team_remove(_email text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.admin_emails a where lower(a.email) = lower(trim(_email)) and a.is_owner) then
    return false;
  end if;
  delete from public.user_roles r using auth.users u
  where r.user_id = u.id and r.role = 'admin' and lower(u.email) = lower(trim(_email));
  delete from public.admin_emails a where lower(a.email) = lower(trim(_email));
  return true;
end $$;

revoke execute on function public.team_is_owner(uuid) from public, anon, authenticated;
revoke execute on function public.team_list() from public, anon, authenticated;
revoke execute on function public.team_add(text) from public, anon, authenticated;
revoke execute on function public.team_remove(text) from public, anon, authenticated;
grant execute on function public.team_is_owner(uuid) to service_role;
grant execute on function public.team_list() to service_role;
grant execute on function public.team_add(text) to service_role;
grant execute on function public.team_remove(text) to service_role;