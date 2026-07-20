-- ============================================================
-- PAPELERA DE LEADS (borrado reversible)
-- ============================================================
-- Ejecuta este script en Supabase → SQL Editor ANTES de desplegar
-- el código nuevo. Si no, las consultas que filtran por `borrado_at`
-- fallarán porque la columna todavía no existe.
--
-- Qué hace: en vez de borrar un lead de verdad (DELETE, irreversible),
-- se marca con la fecha de borrado. Sigue en la base de datos, pero
-- desaparece del panel y se puede restaurar desde la papelera.
-- ============================================================

-- 1. Columna con la fecha de borrado (NULL = lead activo)
alter table public.leads
  add column if not exists borrado_at timestamptz;

-- 2. Quién lo borró (para el registro de actividad)
alter table public.leads
  add column if not exists borrado_por text;

-- 3. Índice parcial: acelera "dame solo los leads activos",
--    que es la consulta más frecuente del panel.
create index if not exists leads_activos_idx
  on public.leads (created_at desc)
  where borrado_at is null;

-- ============================================================
-- COMPROBACIÓN (opcional): cuántos leads activos y en papelera
-- ============================================================
-- select
--   count(*) filter (where borrado_at is null) as activos,
--   count(*) filter (where borrado_at is not null) as en_papelera
-- from public.leads;

-- ============================================================
-- VACIAR LA PAPELERA (opcional, IRREVERSIBLE)
-- Borra definitivamente lo que lleve más de 30 días en la papelera.
-- ============================================================
-- delete from public.leads
--  where borrado_at is not null
--    and borrado_at < now() - interval '30 days';
