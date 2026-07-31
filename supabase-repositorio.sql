-- ============================================================
-- Repositorio de contenido — activa el guardado compartido.
-- Sube imágenes y las archiva "como publicadas" en Instagram /
-- TikTok / LinkedIn (SIMULADO, no se publica nada de verdad).
-- Mantener sincronizado con src/app/panel/repositorio/setup-sql.ts.
-- Ejecutar UNA vez en Supabase → SQL Editor.
-- ============================================================

-- 1) Bucket público para las imágenes archivadas.
insert into storage.buckets (id, name, public)
values ('repositorio-contenido', 'repositorio-contenido', true)
on conflict (id) do update set public = true;

drop policy if exists "repositorio lectura publica" on storage.objects;
create policy "repositorio lectura publica"
  on storage.objects for select to public using (bucket_id = 'repositorio-contenido');

drop policy if exists "repositorio subida asesores" on storage.objects;
create policy "repositorio subida asesores"
  on storage.objects for insert to authenticated with check (bucket_id = 'repositorio-contenido');

drop policy if exists "repositorio borrado asesores" on storage.objects;
create policy "repositorio borrado asesores"
  on storage.objects for delete to authenticated using (bucket_id = 'repositorio-contenido');

-- 2) Tabla del repositorio.
create table if not exists public.repositorio_contenido (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  autor       text,
  titulo      text,
  nota        text,
  categoria   text,
  red         text,
  formato     text,
  reaccion    text,
  presupuesto numeric,
  dias        integer,
  estado      text not null default 'idea',
  comentarios jsonb not null default '[]'::jsonb,
  checklist   jsonb not null default '[]'::jsonb,
  metricas    jsonb not null default '{}'::jsonb,
  enlaces     text,
  images      jsonb not null default '[]'::jsonb,
  redes       text[] not null default '{}',
  fecha       timestamptz,
  img_url     text,
  img_path    text,
  thumb       text
);

-- Migraciones idempotentes (si la tabla ya existía).
alter table public.repositorio_contenido add column if not exists categoria   text;
alter table public.repositorio_contenido add column if not exists red         text;
alter table public.repositorio_contenido add column if not exists formato     text;
alter table public.repositorio_contenido add column if not exists reaccion    text;      -- 'like' | 'cambios' | 'dislike' (valoración del jefe)
alter table public.repositorio_contenido add column if not exists presupuesto numeric;   -- presupuesto en € que decide el jefe
alter table public.repositorio_contenido add column if not exists dias        integer;   -- días que estará puesta
alter table public.repositorio_contenido add column if not exists estado      text not null default 'idea';        -- idea | haciendose | listo | publicado
alter table public.repositorio_contenido add column if not exists comentarios jsonb not null default '[]'::jsonb;   -- [{autor, texto, fecha}]
alter table public.repositorio_contenido add column if not exists checklist   jsonb not null default '[]'::jsonb;   -- [{id, texto, hecho}]
alter table public.repositorio_contenido add column if not exists enlaces     text;      -- enlace(s) a Canva/Drive
alter table public.repositorio_contenido add column if not exists images      jsonb not null default '[]'::jsonb;  -- [{url, path, thumb}] carrusel
alter table public.repositorio_contenido add column if not exists metricas    jsonb not null default '{}'::jsonb;  -- métricas reales metidas a mano (alcance, likes…)
alter table public.repositorio_contenido add column if not exists responsable text;      -- quién se encarga de esta publicación
alter table public.repositorio_contenido add column if not exists pagada      boolean not null default false; -- publicación pagada (anuncio)
alter table public.repositorio_contenido add column if not exists historial   jsonb not null default '[]'::jsonb; -- [{autor, accion, fecha}] historial de cambios
alter table public.repositorio_contenido add column if not exists campania    text;      -- agrupa publicaciones bajo una misma campaña
alter table public.repositorio_contenido add column if not exists tema        text;      -- etiqueta/tema para clasificar
alter table public.repositorio_contenido add column if not exists guion       jsonb not null default '[]'::jsonb; -- guion por escenas (reel/vídeo/historia)
alter table public.repositorio_contenido alter column img_url drop not null;
alter table public.repositorio_contenido alter column fecha   drop not null;  -- banco de ideas: publicaciones sin fecha

alter table public.repositorio_contenido enable row level security;

drop policy if exists "repositorio lectura asesores" on public.repositorio_contenido;
create policy "repositorio lectura asesores"
  on public.repositorio_contenido for select to authenticated using (true);

drop policy if exists "repositorio insert asesores" on public.repositorio_contenido;
create policy "repositorio insert asesores"
  on public.repositorio_contenido for insert to authenticated with check (true);

drop policy if exists "repositorio update asesores" on public.repositorio_contenido;
create policy "repositorio update asesores"
  on public.repositorio_contenido for update to authenticated using (true) with check (true);

drop policy if exists "repositorio delete asesores" on public.repositorio_contenido;
create policy "repositorio delete asesores"
  on public.repositorio_contenido for delete to authenticated using (true);

-- 3) Tiempo real (idempotente).
do $$
begin
  alter publication supabase_realtime add table public.repositorio_contenido;
exception when others then null;
end $$;

-- 4) Presupuesto mensual (control de gasto).
create table if not exists public.estudio_presupuestos (
  mes text primary key,
  monto numeric not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.estudio_presupuestos add column if not exists meta_pub integer; -- objetivo de nº de publicaciones del mes
alter table public.estudio_presupuestos enable row level security;
drop policy if exists "pres lectura" on public.estudio_presupuestos;
create policy "pres lectura" on public.estudio_presupuestos for select to authenticated using (true);
drop policy if exists "pres escritura" on public.estudio_presupuestos;
create policy "pres escritura" on public.estudio_presupuestos for all to authenticated using (true) with check (true);
do $$ begin alter publication supabase_realtime add table public.estudio_presupuestos; exception when others then null; end $$;

-- 5) Papelera (borrado suave) + Biblioteca (plantillas y hashtags).
alter table public.repositorio_contenido add column if not exists borrado_at timestamptz;
create table if not exists public.estudio_biblioteca (
  id uuid primary key default gen_random_uuid(),
  tipo text not null,
  nombre text not null,
  contenido jsonb not null default '{}'::jsonb,
  autor text,
  created_at timestamptz not null default now()
);
alter table public.estudio_biblioteca enable row level security;
drop policy if exists "bib lectura" on public.estudio_biblioteca;
create policy "bib lectura" on public.estudio_biblioteca for select to authenticated using (true);
drop policy if exists "bib escritura" on public.estudio_biblioteca;
create policy "bib escritura" on public.estudio_biblioteca for all to authenticated using (true) with check (true);
do $$ begin alter publication supabase_realtime add table public.estudio_biblioteca; exception when others then null; end $$;
