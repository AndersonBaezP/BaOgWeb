# Supabase + Admin CSR en Next.js (sin API Routes)

## A) SQL completo (tablas + RLS + policies + storage + primer admin)

```sql
-- =========================
-- 1) Extensiones y helpers
-- =========================
create extension if not exists pgcrypto;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles ur
    where ur.user_id = auth.uid()
      and ur.role = 'admin'
  );
$$;

-- =========================
-- 2) Tablas
-- =========================
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  icon text,
  service_section text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  constraint services_section_valid check (
    service_section is null or service_section in ('paginas-web', 'streaming', 'antivirus', 'otros-servicios')
  )
);

create table if not exists public.plans (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric(10,2) not null,
  discount_percentage numeric(5,2),
  pricing_section text,
  billing_period text not null,
  features jsonb not null default '[]'::jsonb,
  is_basic boolean not null default false,
  is_premium boolean not null default false,
  is_popular boolean not null default false,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  constraint plans_features_array check (jsonb_typeof(features) = 'array'),
  constraint plans_pricing_section_valid check (
    pricing_section is null or pricing_section in ('ofertas', 'paginas-web', 'streaming', 'antivirus', 'otros-planes')
  )
);

create table if not exists public.portfolio (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  image_url text not null,
  tags jsonb not null default '[]'::jsonb,
  project_url text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  constraint portfolio_tags_array check (jsonb_typeof(tags) = 'array')
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin')),
  created_at timestamptz not null default now()
);

-- =========================
-- 3) RLS ON
-- =========================
alter table public.services enable row level security;
alter table public.plans enable row level security;
alter table public.portfolio enable row level security;
alter table public.leads enable row level security;
alter table public.user_roles enable row level security;

-- =========================
-- 4) Policies: services
-- =========================
drop policy if exists services_public_read_active on public.services;
create policy services_public_read_active
on public.services
for select
using (is_active = true);

drop policy if exists services_admin_all on public.services;
create policy services_admin_all
on public.services
for all
using (public.is_admin())
with check (public.is_admin());

-- =========================
-- 4.1) Migración services (si la tabla ya existía)
-- =========================
alter table public.services
  add column if not exists service_section text;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'services_section_valid'
  ) then
    alter table public.services
      add constraint services_section_valid
      check (
        service_section is null
        or service_section in ('paginas-web', 'streaming', 'antivirus', 'otros-servicios')
      );
  end if;
end $$;

-- =========================
-- 5) Policies: plans
-- =========================
drop policy if exists plans_public_read_active on public.plans;
create policy plans_public_read_active
on public.plans
for select
using (is_active = true);

drop policy if exists plans_admin_all on public.plans;
create policy plans_admin_all
on public.plans
for all
using (public.is_admin())
with check (public.is_admin());

-- =========================
-- 5.1) Migración (si la tabla plans ya existía)
-- =========================
alter table public.plans
  add column if not exists is_basic boolean not null default false;

alter table public.plans
  add column if not exists is_premium boolean not null default false;

alter table public.plans
  add column if not exists is_standard boolean not null default false;

alter table public.plans
  add column if not exists discount_percentage numeric(5,2);

alter table public.plans
  add column if not exists original_price numeric(10,2);

alter table public.plans
  add column if not exists offer_price numeric(10,2);

alter table public.plans
  add column if not exists pricing_section text;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'plans_pricing_section_valid'
  ) then
    alter table public.plans
      add constraint plans_pricing_section_valid
      check (
        pricing_section is null
        or pricing_section in ('ofertas', 'paginas-web', 'streaming', 'antivirus', 'otros-planes')
      );
  end if;
end $$;

-- =========================
-- 6) Policies: portfolio
-- =========================
drop policy if exists portfolio_public_read_active on public.portfolio;
create policy portfolio_public_read_active
on public.portfolio
for select
using (is_active = true);

drop policy if exists portfolio_admin_all on public.portfolio;
create policy portfolio_admin_all
on public.portfolio
for all
using (public.is_admin())
with check (public.is_admin());

-- =========================
-- 7) Policies: leads
-- =========================
drop policy if exists leads_public_insert on public.leads;
create policy leads_public_insert
on public.leads
for insert
with check (true);

drop policy if exists leads_admin_select on public.leads;
create policy leads_admin_select
on public.leads
for select
using (public.is_admin());

drop policy if exists leads_admin_update on public.leads;
create policy leads_admin_update
on public.leads
for update
using (public.is_admin())
with check (public.is_admin());

drop policy if exists leads_admin_delete on public.leads;
create policy leads_admin_delete
on public.leads
for delete
using (public.is_admin());

-- =========================
-- 8) Policies: user_roles
-- =========================
drop policy if exists user_roles_select_own on public.user_roles;
create policy user_roles_select_own
on public.user_roles
for select
using (auth.uid() = user_id or public.is_admin());

drop policy if exists user_roles_admin_manage on public.user_roles;
create policy user_roles_admin_manage
on public.user_roles
for all
using (public.is_admin())
with check (public.is_admin());

-- =========================
-- 9) Storage: bucket portfolio
-- =========================
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists portfolio_bucket_public_read on storage.objects;
create policy portfolio_bucket_public_read
on storage.objects
for select
using (bucket_id = 'portfolio');

drop policy if exists portfolio_bucket_admin_insert on storage.objects;
create policy portfolio_bucket_admin_insert
on storage.objects
for insert
with check (bucket_id = 'portfolio' and public.is_admin());

drop policy if exists portfolio_bucket_admin_update on storage.objects;
create policy portfolio_bucket_admin_update
on storage.objects
for update
using (bucket_id = 'portfolio' and public.is_admin())
with check (bucket_id = 'portfolio' and public.is_admin());

drop policy if exists portfolio_bucket_admin_delete on storage.objects;
create policy portfolio_bucket_admin_delete
on storage.objects
for delete
using (bucket_id = 'portfolio' and public.is_admin());
```

### Crear el primer admin (instrucción)

1. Crea el usuario en Auth (Email/Password) desde Supabase Auth UI o con signup.
2. Ejecuta:

```sql
insert into public.user_roles (user_id, role)
select id, 'admin'
from auth.users
where email = 'tu-admin@dominio.com'
on conflict (user_id) do update set role = excluded.role;
```

## B) Estructura de archivos creados/modificados

### Creados

- `src/lib/supabaseClient.ts`
- `src/lib/db.types.ts`
- `src/lib/adminAuth.ts`
- `src/components/admin/AdminShell.tsx`
- `src/app/admin/layout.tsx`
- `src/app/admin/login/page.tsx`
- `src/app/admin/page.tsx`
- `src/app/admin/services/page.tsx`
- `src/app/admin/plans/page.tsx`
- `src/app/admin/portfolio/page.tsx`
- `src/app/admin/leads/page.tsx`
- `SUPABASE_SETUP.md`

### Modificados

- `src/components/shared/ContactForm.tsx`
- `src/app/servicios/page.tsx`
- `src/app/precios/page.tsx`
- `src/components/shared/PricingCard.tsx`
- `src/app/portafolio/page.tsx`

### Eliminados

- `src/app/api/contact/route.ts`

## C) Código TSX listo para pegar

Ya está implementado en los archivos anteriores dentro del proyecto actual.

## D) Ejemplos de queries supabase (CRUD + frontend público)

```ts
import { supabase } from "@/lib/supabaseClient";

// ---------- Public frontend ----------
// services activos
await supabase
  .from("services")
  .select("*")
  .eq("is_active", true)
  .order("sort_order", { ascending: true });

// plans activos
await supabase
  .from("plans")
  .select("*")
  .eq("is_active", true)
  .order("sort_order", { ascending: true });

// portfolio activo
await supabase
  .from("portfolio")
  .select("*")
  .eq("is_active", true)
  .order("sort_order", { ascending: true });

// contacto (public insert lead)
await supabase.from("leads").insert({
  full_name: "Juan Pérez",
  email: "juan@mail.com",
  message: "Hola, quiero una propuesta",
});

// ---------- Auth ----------
await supabase.auth.signInWithPassword({ email: "admin@mail.com", password: "123456" });
await supabase.auth.signOut();

// ---------- Admin CRUD services ----------
await supabase
  .from("services")
  .insert({ title: "SEO", description: "Servicio SEO", icon: "LineChart" });
await supabase.from("services").update({ title: "SEO Pro", is_active: true }).eq("id", "uuid");
await supabase.from("services").delete().eq("id", "uuid");

// ---------- Admin CRUD plans ----------
await supabase.from("plans").insert({
  name: "Básico",
  price: 199.99,
  discount_percentage: 20,
  pricing_section: "paginas-web",
  billing_period: "mes",
  features: ["Landing", "Soporte"],
  is_popular: false,
});
await supabase.from("plans").update({ is_popular: true }).eq("id", "uuid");
await supabase.from("plans").delete().eq("id", "uuid");

// ---------- Admin CRUD portfolio ----------
await supabase.from("portfolio").insert({
  title: "Proyecto X",
  description: "Descripción",
  image_url: "https://...",
  tags: ["Next.js", "Tailwind"],
  project_url: "https://demo.com",
});
await supabase.from("portfolio").update({ is_active: false }).eq("id", "uuid");
await supabase.from("portfolio").delete().eq("id", "uuid");

// ---------- Storage upload (admin) ----------
const file = new File(["..."], "demo.png", { type: "image/png" });
const path = `projects/${crypto.randomUUID()}.png`;
await supabase.storage.from("portfolio").upload(path, file);
const publicUrl = supabase.storage.from("portfolio").getPublicUrl(path).data.publicUrl;
```

## E) Checklist deploy Vercel (sin functions)

1. En Supabase ejecuta el SQL completo de este documento.
2. Crea usuario admin (Auth + `user_roles`).
3. En Vercel define variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Confirma que **no existe** `src/app/api` para contacto (ya removido).
5. Verifica en Supabase > Auth > URL Configuration el dominio de producción en `Site URL`.
6. Build: `npm run build`.
7. Prueba pública:
   - `/servicios`, `/precios`, `/portafolio` cargan desde Supabase.
   - `/contacto` inserta en `leads`.
8. Prueba admin:
   - `/admin/login` autentica.
   - CRUD en `/admin/services`, `/admin/plans`, `/admin/portfolio`, `/admin/leads`.
   - Upload al bucket `portfolio`.
9. Revisa que usuarios no-admin no puedan leer `leads` ni modificar tablas de contenido.
