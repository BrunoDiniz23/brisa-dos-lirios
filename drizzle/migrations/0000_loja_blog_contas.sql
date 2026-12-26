-- roles
create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

-- admin e-mails (internal only)
create table public.admin_emails (
  email text primary key,
  created_at timestamptz not null default now()
);
grant all on public.admin_emails to service_role;
alter table public.admin_emails enable row level security;

-- profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 60),
  created_at timestamptz not null default now()
);
grant select on public.profiles to anon;
grant select, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "Anyone reads profiles" on public.profiles for select to anon, authenticated using (true);
create policy "Users update own profile" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  _name text;
begin
  _name := left(nullif(btrim(coalesce(new.raw_user_meta_data ->> 'display_name', '')), ''), 60);
  if _name is null then
    _name := left(split_part(coalesce(new.email, 'visitante'), '@', 1), 60);
  end if;
  insert into public.profiles (id, display_name) values (new.id, _name)
  on conflict (id) do nothing;
  return new;
end $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.grant_pending_admin()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.email_confirmed_at is not null
     and exists (select 1 from public.admin_emails where lower(email) = lower(new.email)) then
    insert into public.user_roles (user_id, role) values (new.id, 'admin')
    on conflict (user_id, role) do nothing;
  end if;
  return new;
end $$;
revoke execute on function public.grant_pending_admin() from public, anon, authenticated;
create trigger on_auth_user_confirmed after insert or update of email_confirmed_at on auth.users
  for each row execute function public.grant_pending_admin();

-- products
create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null,
  description text not null default '',
  price_cents integer not null check (price_cents >= 0),
  image_url text,
  badge text,
  available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create index products_category_idx on public.products (category);
grant select on public.products to anon;
grant select, insert, update, delete on public.products to authenticated;
grant all on public.products to service_role;
alter table public.products enable row level security;
create policy "Public reads available products" on public.products for select to anon using (available);
create policy "Signed-in reads products" on public.products for select to authenticated
  using (available or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins insert products" on public.products for insert to authenticated
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update products" on public.products for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete products" on public.products for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')));

-- shop settings (single row)
create table public.shop_settings (
  id boolean primary key default true check (id),
  whatsapp text not null,
  discount_percent integer not null default 0 check (discount_percent between 0 and 90),
  shipping_base_cents integer not null default 0 check (shipping_base_cents >= 0),
  delivery_min_days integer not null default 1 check (delivery_min_days >= 0),
  delivery_max_days integer not null default 1 check (delivery_max_days >= 0),
  updated_at timestamptz not null default now()
);
grant select on public.shop_settings to anon;
grant select, update on public.shop_settings to authenticated;
grant all on public.shop_settings to service_role;
alter table public.shop_settings enable row level security;
create policy "Anyone reads settings" on public.shop_settings for select to anon, authenticated using (true);
create policy "Admins update settings" on public.shop_settings for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));

-- orders
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  user_id uuid,
  customer_name text not null,
  cep text not null,
  subtotal_cents integer not null,
  discount_cents integer not null,
  shipping_cents integer not null,
  total_cents integer not null,
  status text not null default 'Novo'
    check (status in ('Novo', 'Em atendimento', 'Separando', 'Concluído', 'Cancelado')),
  created_at timestamptz not null default now()
);
create index orders_user_created_idx on public.orders (user_id, created_at desc);
create index orders_created_idx on public.orders (created_at desc);
grant select, update on public.orders to authenticated;
grant all on public.orders to service_role;
alter table public.orders enable row level security;
create policy "Owner or admin reads orders" on public.orders for select to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update orders" on public.orders for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid,
  name text not null,
  quantity integer not null check (quantity > 0),
  price_cents integer not null
);
create index order_items_order_idx on public.order_items (order_id);
grant select on public.order_items to authenticated;
grant all on public.order_items to service_role;
alter table public.order_items enable row level security;
create policy "Owner or admin reads order items" on public.order_items for select to authenticated
  using (
    order_id in (select id from public.orders where user_id = (select auth.uid()))
    or (select public.has_role((select auth.uid()), 'admin'))
  );

-- blog
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  cover_url text,
  category text not null default 'Guia',
  related_product_slugs text[] not null default '{}',
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index posts_published_idx on public.posts (published, published_at desc);
grant select on public.posts to anon;
grant select, insert, update, delete on public.posts to authenticated;
grant all on public.posts to service_role;
alter table public.posts enable row level security;
create policy "Public reads published posts" on public.posts for select to anon using (published);
create policy "Signed-in reads posts" on public.posts for select to authenticated
  using (published or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins insert posts" on public.posts for insert to authenticated
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update posts" on public.posts for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete posts" on public.posts for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')));

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index comments_post_created_idx on public.comments (post_id, created_at);
create index comments_user_idx on public.comments (user_id);
grant select on public.comments to anon;
grant select, insert, update, delete on public.comments to authenticated;
grant all on public.comments to service_role;
alter table public.comments enable row level security;
create policy "Public reads visible comments" on public.comments for select to anon using (not hidden);
create policy "Signed-in reads comments" on public.comments for select to authenticated
  using (not hidden or user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Signed-in users comment as themselves" on public.comments for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and hidden = false
    and post_id in (select id from public.posts where published)
  );
create policy "Admins moderate comments" on public.comments for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Author or admin deletes comments" on public.comments for delete to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));

-- seed
insert into public.shop_settings (id, whatsapp, discount_percent, shipping_base_cents, delivery_min_days, delivery_max_days)
values (true, '5585984033425', 8, 1200, 3, 7);

insert into public.products (slug, name, category, description, price_cents, badge, sort_order) values
  ('orbit-dichavador', 'Orbit · dichavador', 'Dichavadores', 'Metal texturizado, quatro partes, compacto e feito para acompanhar você.', 8900, 'Escolha da casa', 1),
  ('kit-essencial', 'Maré · kit essencial', 'Kits', 'Seda, piteira, dichavador e bandeja: o essencial para a rotina em um conjunto só.', 12900, 'Kit', 2),
  ('bandeja-sombra', 'Sombra · bandeja', 'Acessórios', 'Cerâmica preta, linhas orgânicas e presença discreta.', 7400, null, 3),
  ('bong-farol', 'Farol · bong de vidro', 'Vidros', 'Vidro borossilicato de 25 cm, base firme e fácil de limpar.', 18900, 'Novo', 4),
  ('piteira-concha', 'Concha · piteira de vidro', 'Piteiras', 'Piteira de vidro 6 mm com ponta achatada. Lavável e reutilizável.', 2400, null, 5),
  ('seda-brisa', 'Brisa · seda slim', 'Sedas', 'Livreto com 50 folhas slim de queima lenta, sem cloro.', 900, null, 6),
  ('piteira-papel', 'Areia · piteira de papel', 'Piteiras', 'Bloco com 50 piteiras de papel firme, sem tinta.', 700, null, 7),
  ('kit-limpeza', 'Ressaca · kit de limpeza', 'Acessórios', 'Escovas flexíveis e tampas de silicone para deixar o vidro novo de novo.', 3900, null, 8);
