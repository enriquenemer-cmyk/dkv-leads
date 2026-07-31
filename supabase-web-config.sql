-- ============================================================
-- Configuración editable de la web pública (Editor de la web).
-- Una sola fila (id=1). La web la lee; los asesores la editan.
-- Ejecutar UNA vez en Supabase → SQL Editor.
-- ============================================================

create table if not exists web_config (
  id             int primary key default 1,
  telefono       text default '699 66 96 03',
  whatsapp_texto text default 'Hola, quiero información sobre un seguro DKV',
  email          text default '',
  hero_titulo    text,
  hero_subtitulo text,
  actualizado_at timestamptz default now(),
  constraint web_config_una_fila check (id = 1)
);

insert into web_config (id) values (1) on conflict (id) do nothing;

alter table web_config enable row level security;

-- La web (pública) puede leer la configuración.
drop policy if exists "web_config lectura publica" on web_config;
create policy "web_config lectura publica"
  on web_config for select to anon, authenticated using (true);

-- Solo los asesores con sesión pueden editarla.
drop policy if exists "web_config edicion asesores" on web_config;
create policy "web_config edicion asesores"
  on web_config for update to authenticated using (true) with check (true);
