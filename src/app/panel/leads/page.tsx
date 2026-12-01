'use client'
import { useEffect, useState, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import { supabase, Lead, SUCURSALES, leadSucursal, fuenteOrigen } from '@/lib/supabase'
import { TagPill } from '@/components/TagPill'
import { Avatar } from '@/components/Avatar'
import { LeadModal } from '@/components/LeadModal'
import { EmptyState } from '@/components/EmptyState'
import { exportCSV } from '@/lib/export'
import { logActividad } from '@/lib/actividad'
import { limpiarInteres } from '@/lib/interes'
import { geoDeLead } from '@/lib/provincia'
import { FuenteBadge } from '@/components/FuenteBadge'
import { ScoreBadge, SeguimientoBadge } from '@/components/ScoreBadge'
import { scoreLead } from '@/lib/scoring'
import { PageHero } from '@/components/PageHero'
import { Search, Plus, Download, ChevronRight, ChevronLeft, Phone, Mail, Filter, X, Trash2, RotateCcw, Flame, CloudSun, Snowflake, Check, Calendar, MapPin, Gift, Clock, AlertTriangle } from 'lucide-react'

const TOPE_DESCARGA = 3000  // máximo de leads que se traen al navegador
const POR_PAGINA = 25       // leads visibles por página

const TAGS_FILTRO = [
  { key: 'todos', label: 'Todos', icon: null, color: '#6b7a76', bg: '#f0f4f1' },
  { key: 'caliente', label: 'Calientes', icon: Flame, color: '#c23a22', bg: '#fef0ed' },
  { key: 'tibio', label: 'Tibios', icon: CloudSun, color: '#a8741a', bg: '#f8efd9' },
  { key: 'frio', label: 'Fríos', icon: Snowflake, color: '#2b6fb0', bg: '#eaf3ff' },
  { key: 'cliente', label: 'Clientes', icon: Check, color: '#0F7A63', bg: '#e3f1ec' },
]

// Rango de fechas del filtro rápido de periodo (usa la hora LOCAL del navegador)
function rangoPeriodo(p: string): { desde: Date | null; hasta: Date | null } {
  const now = new Date()
  const inicioHoy = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  if (p === 'hoy') return { desde: inicioHoy, hasta: null }
  if (p === 'ayer') {
    const ayer = new Date(inicioHoy); ayer.setDate(ayer.getDate() - 1)
    return { desde: ayer, hasta: inicioHoy }
  }
  if (p === '7d') { const d = new Date(inicioHoy); d.setDate(d.getDate() - 6); return { desde: d, hasta: null } }
  if (p === '30d') { const d = new Date(inicioHoy); d.setDate(d.getDate() - 29); return { desde: d, hasta: null } }
  return { desde: null, hasta: null }
}

// Hora de entrada legible: "Hoy 14:32" · "Ayer 09:10" · "12 jul 14:32"
function formatoEntrada(iso: string): string {
  const d = new Date(iso)
  const now = new Date()
  const inicioHoy = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const hora = d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
  if (d >= inicioHoy) return `Hoy ${hora}`
  const inicioAyer = new Date(inicioHoy); inicioAyer.setDate(inicioAyer.getDate() - 1)
  if (d >= inicioAyer) return `Ayer ${hora}`
  return `${d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })} ${hora}`
}

function LeadsContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [leads, setLeads] = useState<Lead[]>([])
  const [busqueda, setBusqueda] = useState('')
  const [orden, setOrden] = useState('recientes')
  const [periodo, setPeriodo] = useState('todos')
  const [filtroTag, setFiltroTag] = useState('todos')
  const [filtroSucursal, setFiltroSucursal] = useState('todos')
  const [filtroProvincia, setFiltroProvincia] = useState('todos')
  const [filtroFuente, setFiltroFuente] = useState('todos')
  const [filtroRecordatorio, setFiltroRecordatorio] = useState(false)
  const [filtroSinAtender, setFiltroSinAtender] = useState(false)
  const [filtroSeguimiento, setFiltroSeguimiento] = useState(false)
  const [fechaDesde, setFechaDesde] = useState('')
  const [fechaHasta, setFechaHasta] = useState('')
  const [showFiltros, setShowFiltros] = useState(false)
  const [showModal, setShowModal] = useState(searchParams.get('modal') === 'nuevo')
  const [hovered, setHovered] = useState<string | null>(null)
  const [pagina, setPagina] = useState(1)
  const [verPapelera, setVerPapelera] = useState(false)
  const [papelera, setPapelera] = useState<Lead[]>([])
  const [deshacer, setDeshacer] = useState<{ id: string; nombre: string } | null>(null)

  // Al volver de borrar un lead llega ?deshacer=<id>: ofrecemos restaurarlo
  useEffect(() => {
    const id = searchParams.get('deshacer')
    if (!id) return
    supabase.from('leads').select('id,nombre').eq('id', id).single().then(({ data }) => {
      if (data) setDeshacer({ id: data.id, nombre: data.nombre })
    })
    router.replace('/panel/leads')
  }, [searchParams, router])

  useEffect(() => { if (verPapelera) fetchPapelera() }, [verPapelera])

  // Al cambiar cualquier filtro/búsqueda/orden, volver a la primera página
  useEffect(() => { setPagina(1) }, [busqueda, orden, periodo, filtroTag, filtroSucursal, filtroProvincia, filtroFuente, filtroRecordatorio, filtroSinAtender, filtroSeguimiento, fechaDesde, fechaHasta])

  useEffect(() => {
    fetchLeads()
    const ch = supabase.channel('leads_lista')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'leads' }, fetchLeads)
      .subscribe()
    return () => { supabase.removeChannel(ch) }
  }, [])

  // Recordar la última selección de periodo y orden entre visitas
  useEffect(() => {
    const p = localStorage.getItem('dkv-leads-periodo'); if (p) setPeriodo(p)
    const o = localStorage.getItem('dkv-leads-orden'); if (o) setOrden(o)
  }, [])
  useEffect(() => { localStorage.setItem('dkv-leads-periodo', periodo) }, [periodo])
  useEffect(() => { localStorage.setItem('dkv-leads-orden', orden) }, [orden])

  async function fetchLeads() {
    // Supabase corta en 1000 filas por petición: paginamos para traerlos TODOS
    // (hasta TOPE_DESCARGA) y que la lista y los conteos no se queden cortos.
    // `borrado_at is null` = solo leads activos (los de la papelera se excluyen).
    const CHUNK = 1000
    const todos: Lead[] = []
    for (let desde = 0; desde < TOPE_DESCARGA; desde += CHUNK) {
      const hasta = Math.min(desde + CHUNK, TOPE_DESCARGA) - 1
      const { data, error } = await supabase.from('leads').select('*')
        .is('borrado_at', null)
        .order('created_at', { ascending: false })
        .range(desde, hasta)
      if (error || !data || data.length === 0) break
      todos.push(...(data as Lead[]))
      if (data.length < hasta - desde + 1) break
    }
    setLeads(todos)
  }

  // Leads en la papelera (se cargan solo al abrir esa vista)
  async function fetchPapelera() {
    const { data } = await supabase.from('leads').select('*')
      .not('borrado_at', 'is', null)
      .order('borrado_at', { ascending: false })
      .limit(200)
    setPapelera((data ?? []) as Lead[])
  }

  async function restaurar(leadId: string, nombre: string) {
    await supabase.from('leads').update({ borrado_at: null }).eq('id', leadId)
    await logActividad('lead_restaurado', `Lead restaurado de la papelera: ${nombre}`, { lead_id: leadId, lead_nombre: nombre })
    setDeshacer(null)
    fetchLeads(); if (verPapelera) fetchPapelera()
  }

  function clearFiltros() {
    setFiltroFuente('todos'); setFiltroRecordatorio(false); setFiltroSinAtender(false); setFiltroSeguimiento(false); setFechaDesde(''); setFechaHasta('')
  }

  const hasExtraFiltros = filtroFuente !== 'todos' || filtroRecordatorio || filtroSinAtender || filtroSeguimiento || fechaDesde || fechaHasta

  // Puntuación calculada una sola vez por lead (se reutiliza en filtro, orden y fila)
  const scores = new Map(leads.map(l => [l.id, scoreLead(l)]))

  const filtered = leads
    .filter(l => filtroTag === 'todos' || l.tag === filtroTag)
    .filter(l => !filtroSeguimiento || !!scores.get(l.id)?.seguimiento)
    .filter(l => {
      if (periodo === 'todos') return true
      const { desde, hasta } = rangoPeriodo(periodo)
      const t = new Date(l.created_at)
      if (desde && t < desde) return false
      if (hasta && t >= hasta) return false
      return true
    })
    .filter(l => filtroSucursal === 'todos' || (leadSucursal(l) ?? '') === filtroSucursal)
    .filter(l => filtroProvincia === 'todos' || geoDeLead(l).provincia === filtroProvincia)
    .filter(l => filtroFuente === 'todos' || fuenteOrigen(l.fuente) === filtroFuente)
    .filter(l => !filtroRecordatorio || !!l.recordatorio)
    .filter(l => !filtroSinAtender || (l.tag === 'frio' && (!l.notas || l.notas.length === 0)))
    .filter(l => {
      if (!fechaDesde) return true
      return new Date(l.created_at) >= new Date(fechaDesde)
    })
    .filter(l => {
      if (!fechaHasta) return true
      const hasta = new Date(fechaHasta); hasta.setDate(hasta.getDate() + 1)
      return new Date(l.created_at) < hasta
    })
    .filter(l => {
      if (!busqueda) return true
      const q = busqueda.toLowerCase()
      return l.nombre.toLowerCase().includes(q) || (l.email ?? '').toLowerCase().includes(q) || (l.telefono ?? '').includes(q) || (l.interes ?? '').toLowerCase().includes(q) || (leadSucursal(l) ?? '').toLowerCase().includes(q)
    })
    .sort((a, b) => {
      if (orden === 'az') return a.nombre.localeCompare(b.nombre)
      if (orden === 'estado') return a.tag.localeCompare(b.tag)
      if (orden === 'prioridad') return (scores.get(b.id)?.score ?? 0) - (scores.get(a.id)?.score ?? 0)
      if (orden === 'antiguos') return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
      // 'recientes' (por defecto): por hora de entrada, más nuevos primero
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    })

  // Paginación sobre el resultado ya filtrado
  const totalPaginas = Math.max(1, Math.ceil(filtered.length / POR_PAGINA))
  const paginaActual = Math.min(pagina, totalPaginas)
  const desdeIdx = (paginaActual - 1) * POR_PAGINA
  const visibles = filtered.slice(desdeIdx, desdeIdx + POR_PAGINA)
  const topeAlcanzado = leads.length >= TOPE_DESCARGA

  const counts: Record<string, number> = { todos: leads.length }
  leads.forEach(l => { counts[l.tag] = (counts[l.tag] ?? 0) + 1 })

  const inicioHoy = new Date(); inicioHoy.setHours(0, 0, 0, 0)
  const hoyCount = leads.filter(l => new Date(l.created_at) >= inicioHoy).length

  return (
    <div style={{ padding: '32px 36px', maxWidth: 1120, margin: '0 auto' }}>
      {showModal && <LeadModal onClose={() => { setShowModal(false); router.replace('/panel/leads') }} onSaved={() => { setShowModal(false); router.replace('/panel/leads'); fetchLeads() }} />}

      {/* Aviso de deshacer tras mover un lead a la papelera */}
      {deshacer && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap', padding: '13px 18px', borderRadius: 13, background: '#f8efd9', border: '1px solid #f0d9a0', marginBottom: 16 }}>
          <span style={{ fontSize: 13.5, color: '#7a5c10', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Trash2 size={14} /> <b>{deshacer.nombre}</b> está en la papelera.
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => restaurar(deshacer.id, deshacer.nombre)}
              style={{ padding: '7px 15px', borderRadius: 10, border: 'none', background: '#a8741a', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
              Deshacer
            </button>
            <button onClick={() => setDeshacer(null)} aria-label="Cerrar aviso"
              style={{ padding: '7px 10px', borderRadius: 10, border: '1px solid #ecdcae', background: '#fff', color: '#a8741a', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Header premium */}
      <PageHero
        title="Leads"
        subtitle={`${leads.length} lead${leads.length !== 1 ? 's' : ''} en total · ${hoyCount} hoy · ${filtered.length} mostrados`}
        right={
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => setVerPapelera(v => !v)}
              style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '10px 18px', borderRadius: 12, border: '1.5px solid rgba(255,255,255,0.35)', background: verPapelera ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.14)', color: '#fff', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
              <Trash2 size={14} /> {verPapelera ? 'Ver leads' : 'Papelera'}
            </button>
            <button onClick={() => exportCSV(filtered)}
              style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '10px 18px', borderRadius: 12, border: '1.5px solid rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.14)', color: '#fff', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
              <Download size={14} /> Exportar
            </button>
            <button onClick={() => setShowModal(true)}
              style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '10px 18px', borderRadius: 12, border: 'none', background: '#fff', color: '#0a2f27', fontSize: 13.5, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', boxShadow: '0 6px 16px -6px rgba(0,0,0,0.4)' }}>
              <Plus size={14} /> Nuevo lead
            </button>
          </div>
        }
      />

      {verPapelera ? (
        /* ---------- PAPELERA ---------- */
        <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #edf1ef', overflow: 'hidden', boxShadow: '0 1px 2px rgba(16,32,29,0.04), 0 10px 30px -20px rgba(16,32,29,0.18)' }}>
          <div style={{ padding: '18px 22px', borderBottom: '1px solid #eaeeed', background: '#f8fbf9' }}>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: '#16201d', margin: '0 0 3px' }}>Papelera</h2>
            <p style={{ fontSize: 12.5, color: '#9aaba5', margin: 0 }}>
              Leads borrados. Puedes restaurarlos en cualquier momento — no se han perdido.
            </p>
          </div>
          {papelera.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#c8d4ce', fontSize: 14 }}>
              La papelera está vacía.
            </div>
          ) : papelera.map(l => (
            <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 22px', borderBottom: '1px solid #f5f7f5' }}>
              <Avatar nombre={l.nombre} size={36} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#16201d' }}>{l.nombre}</div>
                <div style={{ fontSize: 12, color: '#9aaba5' }}>
                  {l.telefono || l.email || 'Sin contacto'}
                  {l.borrado_at && ` · borrado el ${new Date(l.borrado_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}`}
                </div>
              </div>
              <button onClick={() => restaurar(l.id, l.nombre)}
                style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 15px', borderRadius: 10, border: '1.5px solid #0F7A63', background: '#e3f1ec', color: '#0F7A63', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                <RotateCcw size={13} /> Restaurar
              </button>
            </div>
          ))}
        </div>
      ) : (
      <>
      {/* Filters bar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 280, position: 'relative' }}>
          <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9aaba5' }} />
          <input value={busqueda} onChange={e => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre, correo, teléfono o interés…"
            style={{ width: '100%', padding: '11px 14px 11px 40px', borderRadius: 12, border: '1.5px solid #e2e8e4', background: '#fff', color: '#16201d', fontSize: 14, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }} />
        </div>
        <select value={filtroSucursal} onChange={e => setFiltroSucursal(e.target.value)}
          style={{ padding: '11px 14px', borderRadius: 12, border: `1.5px solid ${filtroSucursal !== 'todos' ? '#0F7A63' : '#e2e8e4'}`, background: filtroSucursal !== 'todos' ? '#e3f1ec' : '#fff', color: filtroSucursal !== 'todos' ? '#0F7A63' : '#16201d', fontWeight: filtroSucursal !== 'todos' ? 700 : 400, fontSize: 13.5, outline: 'none', fontFamily: 'inherit', cursor: 'pointer' }}>
          <option value="todos">Todas las sucursales</option>
          {SUCURSALES.map(s => <option key={s} value={s}>{s}</option>)}
          <option value="">Sin asignar</option>
        </select>
        <select value={filtroProvincia} onChange={e => setFiltroProvincia(e.target.value)}
          style={{ padding: '11px 14px', borderRadius: 12, border: `1.5px solid ${filtroProvincia !== 'todos' ? '#0F7A63' : '#e2e8e4'}`, background: filtroProvincia !== 'todos' ? '#e3f1ec' : '#fff', color: filtroProvincia !== 'todos' ? '#0F7A63' : '#16201d', fontWeight: filtroProvincia !== 'todos' ? 700 : 400, fontSize: 13.5, outline: 'none', fontFamily: 'inherit', cursor: 'pointer' }}>
          <option value="todos">Toda España</option>
          {[...new Set(leads.map(l => geoDeLead(l).provincia).filter(Boolean))].sort().map(p => <option key={p} value={p!}>{p}</option>)}
        </select>
        <select value={periodo} onChange={e => setPeriodo(e.target.value)}
          style={{ padding: '11px 14px', borderRadius: 12, border: `1.5px solid ${periodo !== 'todos' ? '#0F7A63' : '#e2e8e4'}`, background: periodo !== 'todos' ? '#e3f1ec' : '#fff', color: periodo !== 'todos' ? '#0F7A63' : '#16201d', fontWeight: periodo !== 'todos' ? 700 : 400, fontSize: 13.5, outline: 'none', fontFamily: 'inherit', cursor: 'pointer' }}>
          <option value="todos">Cualquier fecha</option>
          <option value="hoy">Hoy{hoyCount > 0 ? ` (${hoyCount})` : ''}</option>
          <option value="ayer">Ayer</option>
          <option value="7d">Últimos 7 días</option>
          <option value="30d">Últimos 30 días</option>
        </select>
        <select value={orden} onChange={e => setOrden(e.target.value)}
          style={{ padding: '11px 14px', borderRadius: 12, border: '1.5px solid #e2e8e4', background: '#fff', color: '#16201d', fontSize: 13.5, outline: 'none', fontFamily: 'inherit', cursor: 'pointer' }}>
          <option value="prioridad">Prioridad (puntuación)</option>
          <option value="recientes">Más recientes</option>
          <option value="antiguos">Más antiguos</option>
          <option value="az">Nombre A–Z</option>
          <option value="estado">Por estado</option>
        </select>
        <button onClick={() => setShowFiltros(v => !v)}
          style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '11px 16px', borderRadius: 12, border: `1.5px solid ${showFiltros || hasExtraFiltros ? '#0F7A63' : '#e2e8e4'}`, background: showFiltros || hasExtraFiltros ? '#e3f1ec' : '#fff', color: showFiltros || hasExtraFiltros ? '#0F7A63' : '#6b7a76', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', position: 'relative' }}>
          <Filter size={14} /> Filtros avanzados
          {hasExtraFiltros && <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#0F7A63', position: 'absolute', top: 8, right: 8 }} />}
        </button>
      </div>

      {/* Filtros avanzados panel */}
      {showFiltros && (
        <div style={{ background: '#fff', border: '1.5px solid #e2e8e4', borderRadius: 14, padding: '18px 20px', marginBottom: 14, display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#9aaba5', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Fuente</label>
            <select value={filtroFuente} onChange={e => setFiltroFuente(e.target.value)}
              style={{ padding: '9px 12px', borderRadius: 10, border: '1.5px solid #e2e8e4', background: '#f8fbf9', color: '#16201d', fontSize: 13.5, outline: 'none', fontFamily: 'inherit', cursor: 'pointer' }}>
              <option value="todos">Todos</option>
              <option value="instagram">Instagram</option>
              <option value="formulario">Formulario web (antiguo)</option>
              <option value="web-dkv">Formulario web (DKV)</option>
              <option value="meta">Facebook</option>
              <option value="chatbot">Chatbot</option>
              <option value="tests">Tests de salud</option>
              <option value="manual">Alta manual</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#9aaba5', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Fecha desde</label>
            <input type="date" value={fechaDesde} onChange={e => setFechaDesde(e.target.value)}
              style={{ padding: '9px 12px', borderRadius: 10, border: '1.5px solid #e2e8e4', background: '#f8fbf9', color: '#16201d', fontSize: 13.5, outline: 'none', fontFamily: 'inherit' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#9aaba5', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Fecha hasta</label>
            <input type="date" value={fechaHasta} onChange={e => setFechaHasta(e.target.value)}
              style={{ padding: '9px 12px', borderRadius: 10, border: '1.5px solid #e2e8e4', background: '#f8fbf9', color: '#16201d', fontSize: 13.5, outline: 'none', fontFamily: 'inherit' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#9aaba5', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Con recordatorio</label>
            <button onClick={() => setFiltroRecordatorio(v => !v)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '9px 14px', borderRadius: 10, border: `1.5px solid ${filtroRecordatorio ? '#0F7A63' : '#e2e8e4'}`, background: filtroRecordatorio ? '#e3f1ec' : '#f8fbf9', color: filtroRecordatorio ? '#0F7A63' : '#6b7a76', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
              {filtroRecordatorio ? <><Check size={14} /> Activado</> : 'Solo con recordatorio'}
            </button>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#9aaba5', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Seguimiento</label>
            <button onClick={() => setFiltroSeguimiento(v => !v)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '9px 14px', borderRadius: 10, border: `1.5px solid ${filtroSeguimiento ? '#c23a22' : '#e2e8e4'}`, background: filtroSeguimiento ? '#fef0ed' : '#f8fbf9', color: filtroSeguimiento ? '#c23a22' : '#6b7a76', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
              {filtroSeguimiento ? <><Check size={14} /> Requieren seguimiento</> : <><Clock size={14} /> Requieren seguimiento</>}
            </button>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#9aaba5', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Sin atender</label>
            <button onClick={() => setFiltroSinAtender(v => !v)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '9px 14px', borderRadius: 10, border: `1.5px solid ${filtroSinAtender ? '#c23a22' : '#e2e8e4'}`, background: filtroSinAtender ? '#fef0ed' : '#f8fbf9', color: filtroSinAtender ? '#c23a22' : '#6b7a76', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
              {filtroSinAtender ? <><Check size={14} /> Fríos sin nota</> : 'Fríos sin nota'}
            </button>
          </div>
          {hasExtraFiltros && (
            <button onClick={clearFiltros}
              style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '9px 12px', borderRadius: 10, border: 'none', background: '#fef0ed', color: '#c23a22', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
              <X size={13} /> Limpiar filtros
            </button>
          )}
        </div>
      )}

      {/* Tag chips */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {TAGS_FILTRO.map(t => {
          const active = filtroTag === t.key
          return (
            <button key={t.key} onClick={() => setFiltroTag(t.key)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '7px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none', fontFamily: 'inherit',
                background: active ? t.color : '#fff',
                color: active ? '#fff' : '#6b7a76',
                boxShadow: active ? `0 2px 8px -2px ${t.color}55` : '0 1px 3px rgba(0,0,0,0.06)',
                transition: 'all 0.15s',
              }}>
              {t.icon && <t.icon size={14} />}{t.label} {counts[t.key] !== undefined && <span style={{ opacity: 0.75, marginLeft: 3 }}>({counts[t.key] ?? 0})</span>}
            </button>
          )
        })}
      </div>

      {/* Tabla en escritorio · tarjetas apiladas en móvil */}
      <style>{`
        .lead-etiqueta{display:none}
        @media(max-width:720px){
          .leads-cabecera{display:none!important}
          .lead-fila{grid-template-columns:1fr!important;gap:6px;padding:15px 18px!important;align-items:flex-start!important}
          .lead-chevron{display:none!important}
          .lead-etiqueta{display:inline;font-size:11px;font-weight:700;color:#9aaba5;text-transform:uppercase;letter-spacing:0.05em;margin-right:6px}
          .lead-celda:empty{display:none}
          /* Ocultar las celdas vacías (las que solo tienen el guión "—") para que no dejen huecos ni rayitas sueltas */
          .lead-celda:has(.lead-guion){display:none!important}
        }
      `}</style>
      <div style={{ borderRadius: 18 }}>
      <div className="leads-table" style={{ background: '#fff', borderRadius: 18, border: '1px solid #edf1ef', overflow: 'hidden', boxShadow: '0 1px 2px rgba(16,32,29,0.04), 0 10px 30px -20px rgba(16,32,29,0.18)' }}>
        <div className="leads-cabecera" style={{ display: 'grid', gridTemplateColumns: '2.2fr 1.3fr 1.3fr 1fr 40px', padding: '12px 20px', background: '#f8fbf9', borderBottom: '1px solid #eaeeed' }}>
          {['Contacto', 'Teléfono', 'Interés', 'Estado', ''].map(h => (
            <span key={h} style={{ fontSize: 11.5, fontWeight: 700, color: '#9aaba5', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</span>
          ))}
        </div>

        {filtered.length === 0
          ? <EmptyState icon={Search} title="Sin resultados"
              description={leads.length === 0 ? 'Aún no tienes ningún lead. Cuando alguien rellene el formulario o crees uno manualmente, aparecerá aquí.' : 'No hay leads que coincidan con los filtros aplicados. Prueba a cambiar la búsqueda o el estado.'} />
          : visibles.map(l => (
            <Link key={l.id} href={`/panel/leads/${l.id}`} className="lead-fila"
              style={{
                display: 'grid', gridTemplateColumns: '2.2fr 1.3fr 1.3fr 1fr 40px',
                padding: '14px 20px', textDecoration: 'none', borderBottom: '1px solid #f5f7f5',
                background: hovered === l.id ? '#f8fbf9' : '#fff', transition: 'background 0.1s', alignItems: 'center',
              }}
              onMouseEnter={() => setHovered(l.id)}
              onMouseLeave={() => setHovered(null)}>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <Avatar nombre={l.nombre} size={38} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#16201d', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 6 }}>
                    {l.nombre}
                    {l.recordatorio && <span title="Tiene recordatorio" style={{ fontSize: 10, background: '#f8efd9', color: '#a8741a', padding: '2px 6px', borderRadius: 999, fontWeight: 700, flexShrink: 0, display: 'inline-flex', alignItems: 'center' }}><Calendar size={11} /></span>}
                    {leadSucursal(l) && <span title={`Sucursal: ${leadSucursal(l)}`} style={{ fontSize: 10, background: '#eef3f1', color: '#0F7A63', padding: '1px 7px', borderRadius: 999, fontWeight: 700, flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: 2 }}><MapPin size={11} /> {leadSucursal(l)}</span>}
                    {(l.wallet_guardada || (l.wallet_sellos ?? 0) > 0) && (() => {
                      const n = l.wallet_sellos ?? 0, premio = n >= 3
                      return <span title={premio ? 'Club Protección DKV: ¡regalo sorpresa!' : `Club Protección DKV: ${n}/3 seguros`}
                        style={{ fontSize: 10, background: premio ? '#f8efd9' : '#e3f1ec', color: premio ? '#a8741a' : '#0F7A63', padding: '1px 7px', borderRadius: 999, fontWeight: 700, flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: 2 }}><Gift size={11} /> {n}/3</span>
                    })()}
                  </div>
                  {l.email && <div style={{ fontSize: 12, color: '#9aaba5', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 3, marginTop: 1 }}>
                    <Mail size={10} style={{ flexShrink: 0 }} />{l.email}
                  </div>}
                  {geoDeLead(l).provincia && <div style={{ fontSize: 11.5, color: '#9aaba5', marginTop: 1, display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={11} /> {geoDeLead(l).provincia}</div>}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3, flexWrap: 'wrap' }}>
                    <FuenteBadge fuente={l.fuente} />
                    <span style={{ fontSize: 11.5, color: '#9aaba5', display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={11} /> {formatoEntrada(l.created_at)}</span>
                    <SeguimientoBadge score={scores.get(l.id)} />
                  </div>
                </div>
              </div>

              <div className="lead-celda" style={{ fontSize: 13.5, color: '#48574f', display: 'flex', alignItems: 'center', gap: 4 }}>
                {l.telefono
                  ? <><span className="lead-etiqueta">Teléfono</span><Phone size={11} style={{ color: '#9aaba5' }} /> {l.telefono}</>
                  : <span className="lead-guion" style={{ color: '#c8d4ce' }}>—</span>}
              </div>

              <div className="lead-celda" style={{ fontSize: 13, color: '#6b7a76', fontWeight: 500 }}>
                {limpiarInteres(l.interes)
                  ? <><span className="lead-etiqueta">Interés</span>{limpiarInteres(l.interes)}</>
                  : <span className="lead-guion" style={{ color: '#c8d4ce' }}>—</span>}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
                <TagPill tag={l.tag} />
                <ScoreBadge score={scores.get(l.id)} />
              </div>

              <ChevronRight className="lead-chevron" size={15} style={{ color: '#c8d4ce' }} />
            </Link>
          ))
        }
      </div>
      </div>

      {filtered.length > 0 && (
        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          {totalPaginas > 1 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button onClick={() => setPagina(p => Math.max(1, p - 1))} disabled={paginaActual === 1}
                aria-label="Página anterior"
                style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '8px 14px', borderRadius: 10, border: '1.5px solid #e2e8e4', background: '#fff', color: paginaActual === 1 ? '#c8d4ce' : '#16201d', fontSize: 13.5, fontWeight: 600, cursor: paginaActual === 1 ? 'not-allowed' : 'pointer', fontFamily: 'inherit' }}>
                <ChevronLeft size={14} /> Anterior
              </button>
              <span style={{ fontSize: 13.5, color: '#6b7a76', fontWeight: 600, padding: '0 6px' }}>
                Página {paginaActual} de {totalPaginas}
              </span>
              <button onClick={() => setPagina(p => Math.min(totalPaginas, p + 1))} disabled={paginaActual === totalPaginas}
                aria-label="Página siguiente"
                style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '8px 14px', borderRadius: 10, border: '1.5px solid #e2e8e4', background: '#fff', color: paginaActual === totalPaginas ? '#c8d4ce' : '#16201d', fontSize: 13.5, fontWeight: 600, cursor: paginaActual === totalPaginas ? 'not-allowed' : 'pointer', fontFamily: 'inherit' }}>
                Siguiente <ChevronRight size={14} />
              </button>
            </div>
          )}
          <p style={{ textAlign: 'center', fontSize: 12.5, color: '#c8d4ce', margin: 0 }}>
            Mostrando {desdeIdx + 1}–{Math.min(desdeIdx + POR_PAGINA, filtered.length)} de {filtered.length} lead{filtered.length !== 1 ? 's' : ''}
          </p>
          {topeAlcanzado && (
            <p style={{ textAlign: 'center', fontSize: 12, color: '#a8741a', background: '#f8efd9', padding: '8px 14px', borderRadius: 10, margin: 0, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <AlertTriangle size={13} style={{ flexShrink: 0 }} /> Mostrando los {TOPE_DESCARGA} leads más recientes. Usa los filtros de fecha para ver los anteriores.
            </p>
          )}
        </div>
      )}
      </>
      )}
    </div>
  )
}

export default function LeadsPage() {
  return <Suspense><LeadsContent /></Suspense>
}
