// SQL de activación del guardado compartido (bucket + tabla + permisos).
// Se muestra en la app con un botón "Copiar SQL" para pegarlo en Supabase → SQL Editor.
// Mantener sincronizado con /supabase-contenido-social.sql.
export const SETUP_SQL = `-- Simulador de contenido social — activa el guardado compartido. Ejecutar una vez.

-- 1) Bucket público para las imágenes.
insert into storage.buckets (id, name, public)
values ('contenido-social', 'contenido-social', true)
on conflict (id) do update set public = true;

drop policy if exists "contenido-social lectura publica" on storage.objects;
create policy "contenido-social lectura publica"
  on storage.objects for select to public using (bucket_id = 'contenido-social');

drop policy if exists "contenido-social subida asesores" on storage.objects;
create policy "contenido-social subida asesores"
  on storage.objects for insert to authenticated with check (bucket_id = 'contenido-social');

drop policy if exists "contenido-social borrado asesores" on storage.objects;
create policy "contenido-social borrado asesores"
  on storage.objects for delete to authenticated using (bucket_id = 'contenido-social');

-- 2) Tabla de la colección compartida.
create table if not exists public.contenido_simulaciones (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  autor       text,
  platform    text not null,
  ratio       text not null,
  username    text,
  ubicacion   text,
  likes       text,
  caption     text,
  verified    boolean not null default false,
  fit         text not null default 'cover',
  bg          text not null default '#ffffff',
  img_url     text not null,
  img_path    text,
  pub_url     text,
  pub_path    text,
  thumb       text,
  estado          text not null default 'borrador',
  programado_para timestamptz,
  publicado_en    timestamptz,
  post_url        text
);

alter table public.contenido_simulaciones add column if not exists pub_url         text;
alter table public.contenido_simulaciones add column if not exists pub_path        text;
alter table public.contenido_simulaciones add column if not exists estado          text not null default 'borrador';
alter table public.contenido_simulaciones add column if not exists programado_para timestamptz;
alter table public.contenido_simulaciones add column if not exists publicado_en    timestamptz;
alter table public.contenido_simulaciones add column if not exists post_url        text;

alter table public.contenido_simulaciones enable row level security;

drop policy if exists "contenido lectura asesores" on public.contenido_simulaciones;
create policy "contenido lectura asesores"
  on public.contenido_simulaciones for select to authenticated using (true);

drop policy if exists "contenido insert asesores" on public.contenido_simulaciones;
create policy "contenido insert asesores"
  on public.contenido_simulaciones for insert to authenticated with check (true);

drop policy if exists "contenido update asesores" on public.contenido_simulaciones;
create policy "contenido update asesores"
  on public.contenido_simulaciones for update to authenticated using (true) with check (true);

drop policy if exists "contenido delete asesores" on public.contenido_simulaciones;
create policy "contenido delete asesores"
  on public.contenido_simulaciones for delete to authenticated using (true);

-- 3) Tiempo real (idempotente).
do $$
begin
  alter publication supabase_realtime add table public.contenido_simulaciones;
exception when others then null;
end $$;
`
