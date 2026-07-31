'use client'
import { Lead } from '@/lib/supabase'
import { scoreLead, NIVEL_STYLE, type Score } from '@/lib/scoring'

// Insignia con la puntuación 0-100 del lead. `size="lg"` para la ficha.
export function ScoreBadge({ lead, score, size = 'sm' }: { lead?: Lead; score?: Score; size?: 'sm' | 'lg' }) {
  const s = score ?? (lead ? scoreLead(lead) : null)
  if (!s) return null
  const st = NIVEL_STYLE[s.nivel]
  const lg = size === 'lg'
  return (
    <span
      title={`${st.label} · ${s.score}/100${s.motivos.length ? ` — ${s.motivos.join(' · ')}` : ''}`}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: lg ? 6 : 4,
        padding: lg ? '5px 12px' : '2px 8px', borderRadius: 999,
        background: st.bg, color: st.color, fontWeight: 800,
        fontSize: lg ? 13 : 11, lineHeight: 1, whiteSpace: 'nowrap',
      }}>
      <span style={{ width: lg ? 7 : 5, height: lg ? 7 : 5, borderRadius: 999, background: st.color, opacity: 0.8, flexShrink: 0 }} />
      <span>{s.nivel === 'cliente' ? 'Cliente' : s.score}</span>
      {lg && s.nivel !== 'cliente' && <span style={{ opacity: 0.65, fontWeight: 600 }}>/100</span>}
    </span>
  )
}

// Aviso de seguimiento ("Nuevo · sin contactar" / "Sin contactar hace X días").
export function SeguimientoBadge({ lead, score }: { lead?: Lead; score?: Score }) {
  const s = score ?? (lead ? scoreLead(lead) : null)
  if (!s?.seguimiento) return null
  const nuevo = s.seguimiento.tipo === 'nuevo'
  return (
    <span
      title={s.seguimiento.texto}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 4,
        padding: '2px 8px', borderRadius: 999, fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap',
        background: nuevo ? '#e3f1ec' : '#fef0ed', color: nuevo ? '#0F7A63' : '#c23a22',
      }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: nuevo ? '#0F7A63' : '#c23a22', flexShrink: 0 }} />
      {s.seguimiento.texto}
    </span>
  )
}
