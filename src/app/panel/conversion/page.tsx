'use client'
import { useEffect, useState } from 'react'
import { supabase, Lead, fuenteOrigen } from '@/lib/supabase'
import { Loader } from '@/components/Loader'
import { PageHero } from '@/components/PageHero'
import { TrendingUp, Users, Trophy, Euro, Pencil } from 'lucide-react'
import { card } from '@/lib/theme'


const VALOR_DEFECTO = 500 // € que deja de media una póliza cerrada (editable)

function eur(n: number): string {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)
}

// Nombre bonito para cada origen de lead
function nombreFuente(o: string): string {
  const m: Record<string, string> = {
    'web-dkv': 'Web DKV', 'web': 'Web', 'formulario': 'Formulario', 'manual': 'Alta manual', 'meta': 'Meta Ads',
  }
  return m[o] ?? (o ? o.charAt(0).toUpperCase() + o.slice(1) : 'Sin origen')
}

export default function ConversionPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [valor, setValor] = useState(VALOR_DEFECTO)
  const [editandoValor, setEditandoValor] = useState(false)

  useEffect(() => {
    const v = Number(localStorage.getItem('dkv-valor-poliza'))
    if (v > 0) setValor(v)
  }, [])
  function guardarValor(n: number) {
    const v = Math.max(0, Math.round(n))
    setValor(v); localStorage.setItem('dkv-valor-poliza', String(v))
  }

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.from('leads').select('*')
      setLeads(data ?? []); setLoading(false)
    }
    load()
    const ch = supabase.channel('conv-rt').on('postgres_changes', { event: '*', schema: 'public', table: 'leads' }, load).subscribe()
    return () => { supabase.removeChannel(ch) }
  }, [])

  // Agrupar por origen
  const grupos: Record<string, { total: number; clientes: number; calientes: number }> = {}
  leads.forEach(l => {
    const o = fuenteOrigen(l.fuente) || 'sin-origen'
    const g = grupos[o] ?? (grupos[o] = { total: 0, clientes: 0, calientes: 0 })
    g.total++
    if (l.tag === 'cliente') g.clientes++
    if (l.tag === 'caliente') g.calientes++
  })
  const filas = Object.entries(grupos)
    .map(([o, g]) => ({ o, ...g, conv: g.total ? Math.round((g.clientes / g.total) * 100) : 0, ingresos: g.clientes * valor }))
    .sort((a, b) => b.total - a.total)

  const totalLeads = leads.length
  const totalClientes = leads.filter(l => l.tag === 'cliente').length
  const cualificados = leads.filter(l => l.tag !== 'frio').length // tibio + caliente + cliente
  const interesados = leads.filter(l => l.tag === 'caliente' || l.tag === 'cliente').length
  const convGlobal = totalLeads ? Math.round((totalClientes / totalLeads) * 100) : 0
  const maxTotal = Math.max(1, ...filas.map(f => f.total))

  const ingresos = totalClientes * valor
  // Potencial: oportunidades aún abiertas (interesados que no son clientes todavía)
  const abiertos = leads.filter(l => l.tag === 'caliente' || l.tag === 'tibio').length
  const potencial = abiertos * valor

  // Embudo: pasos estrictamente anidados (cada uno es subconjunto del anterior)
  const pasos = [
    { label: 'Leads captados', n: totalLeads, color: '#3b6fb0' },
    { label: 'Cualificados (no fríos)', n: cualificados, color: '#a8741a' },
    { label: 'Interesados (calientes)', n: interesados, color: '#d98324' },
    { label: 'Clientes cerrados', n: totalClientes, color: '#0F7A63' },
  ]

  const kpis = [
    { label: 'Leads totales', value: String(totalLeads), icon: Users, bg: '#eaf1fb', ic: '#3b6fb0' },
    { label: 'Clientes cerrados', value: String(totalClientes), icon: Trophy, bg: '#e3f1ec', ic: '#0F7A63' },
    { label: 'Conversión global', value: `${convGlobal}%`, icon: TrendingUp, bg: '#f8efd9', ic: '#a8741a' },
    { label: 'Ingresos estimados', value: eur(ingresos), icon: Euro, bg: '#e3f1ec', ic: '#0F7A63' },
  ]

  if (loading) return <div style={{ padding: 40 }}><Loader label="Cargando conversión…" /></div>

  return (
    <div style={{ padding: '32px 36px', maxWidth: 1000, margin: '0 auto' }}>
      <PageHero title="Conversión e ingresos" subtitle="Qué canal te trae los mejores leads y cuánto valen" />

      {/* Valor medio de póliza editable */}
      <div style={{ ...card, padding: '16px 20px', marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: 11, background: '#e3f1ec', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Euro size={17} style={{ color: '#0F7A63' }} />
          </div>
          <div>
            <div style={{ fontSize: 12.5, color: '#9aaba5', fontWeight: 600 }}>Valor medio de una póliza cerrada</div>
            {editandoValor ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                <input type="number" min={0} defaultValue={valor} autoFocus
                  onKeyDown={e => { if (e.key === 'Enter') { guardarValor(Number((e.target as HTMLInputElement).value)); setEditandoValor(false) } }}
                  onBlur={e => { guardarValor(Number(e.target.value)); setEditandoValor(false) }}
                  style={{ width: 110, padding: '6px 10px', borderRadius: 9, border: '1.5px solid #0F7A63', fontSize: 16, fontWeight: 800, color: '#16201d', outline: 'none', fontFamily: 'inherit' }} />
                <span style={{ fontSize: 13, color: '#9aaba5' }}>€ · Enter para guardar</span>
              </div>
            ) : (
              <button onClick={() => setEditandoValor(true)}
                style={{ display: 'flex', alignItems: 'center', gap: 7, background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginTop: 2, fontFamily: 'inherit' }}>
                <span style={{ fontSize: 20, fontWeight: 800, color: '#16201d' }}>{eur(valor)}</span>
                <Pencil size={13} style={{ color: '#9aaba5' }} />
              </button>
            )}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 12.5, color: '#9aaba5', fontWeight: 600 }}>Potencial en cartera abierta</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#a8741a' }}>{eur(potencial)}</div>
          <div style={{ fontSize: 11.5, color: '#c8d4ce' }}>{abiertos} oportunidad{abiertos !== 1 ? 'es' : ''} sin cerrar</div>
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }} className="conv-kpis">
        <style>{`@media(max-width:820px){.conv-kpis{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:460px){.conv-kpis{grid-template-columns:1fr!important}}`}</style>
        {kpis.map(k => (
          <div key={k.label} style={card}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: k.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
              <k.icon size={18} style={{ color: k.ic }} />
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#16201d', lineHeight: 1.1 }}>{k.value}</div>
            <div style={{ fontSize: 12.5, color: '#9aaba5', fontWeight: 600, marginTop: 3 }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Embudo de conversión */}
      <div style={{ ...card, marginBottom: 24 }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: '#16201d', margin: '0 0 4px' }}>Embudo de conversión</h2>
        <p style={{ fontSize: 12.5, color: '#9aaba5', margin: '0 0 22px' }}>Cuánta gente pasa de una etapa a la siguiente. El % rojo es lo que se pierde en cada salto.</p>
        {totalLeads === 0 ? (
          <div style={{ textAlign: 'center', padding: '30px 0', color: '#9aaba5' }}>Aún no hay leads.</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {pasos.map((p, i) => {
              const pctTotal = Math.round((p.n / totalLeads) * 100)
              const anterior = i > 0 ? pasos[i - 1].n : p.n
              const pasoPct = anterior ? Math.round((p.n / anterior) * 100) : 0
              const caida = i > 0 ? 100 - pasoPct : null
              return (
                <div key={p.label}>
                  {i > 0 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '2px 0 6px 4px' }}>
                      <span style={{ fontSize: 11.5, fontWeight: 700, color: pasoPct >= 50 ? '#0F7A63' : '#a8741a' }}>↓ {pasoPct}% pasa</span>
                      {caida !== null && caida > 0 && <span style={{ fontSize: 11, color: '#c23a22', fontWeight: 600 }}>· se pierde {caida}%</span>}
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ flex: 1, height: 40, borderRadius: 10, background: '#f0f4f1', overflow: 'hidden', position: 'relative' }}>
                      <div style={{ height: '100%', width: `${Math.max(pctTotal, 4)}%`, background: p.color, borderRadius: 10, transition: 'width 0.6s ease', display: 'flex', alignItems: 'center', paddingLeft: 14 }}>
                        <span style={{ fontSize: 13, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap' }}>{p.n}</span>
                      </div>
                      <span style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 13, fontWeight: 700, color: '#48574f' }}>{p.label}</span>
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 800, color: p.color, width: 46, textAlign: 'right' }}>{pctTotal}%</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Tabla por fuente */}
      <div style={card}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: '#16201d', margin: '0 0 4px' }}>Detalle por origen</h2>
        <p style={{ fontSize: 12.5, color: '#9aaba5', margin: '0 0 20px' }}>Ordenado por volumen. Conversión = clientes ÷ leads · Ingresos = clientes × valor de póliza.</p>
        {filas.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '30px 0', color: '#9aaba5' }}>Aún no hay leads.</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {filas.map(f => (
              <div key={f.o}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 7, flexWrap: 'wrap', gap: 6 }}>
                  <span style={{ fontSize: 14.5, fontWeight: 700, color: '#16201d' }}>{nombreFuente(f.o)}</span>
                  <span style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 12.5, color: '#9aaba5' }}>{f.total} lead{f.total !== 1 ? 's' : ''} · {f.clientes} cliente{f.clientes !== 1 ? 's' : ''}</span>
                    {f.ingresos > 0 && <span style={{ fontSize: 12.5, fontWeight: 700, color: '#0F7A63' }}>{eur(f.ingresos)}</span>}
                    <span style={{ fontSize: 15, fontWeight: 800, color: f.conv >= convGlobal ? '#0F7A63' : '#a8741a' }}>{f.conv}%</span>
                  </span>
                </div>
                <div style={{ height: 12, borderRadius: 99, background: '#f0f4f1', overflow: 'hidden' }}>
                  <div style={{ height: 12, borderRadius: 99, background: 'linear-gradient(90deg,#0F7A63,#2f9e83)', width: `${Math.round((f.total / maxTotal) * 100)}%`, transition: 'width 0.6s ease' }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
