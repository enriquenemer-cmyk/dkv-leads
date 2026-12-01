'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase, Lead } from '@/lib/supabase'
import { scoreLead } from '@/lib/scoring'
import { limpiarInteres } from '@/lib/interes'
import { Loader } from '@/components/Loader'
import { PageHero } from '@/components/PageHero'
import { Avatar } from '@/components/Avatar'
import { TagPill } from '@/components/TagPill'
import { ScoreBadge } from '@/components/ScoreBadge'
import { Bell, Sparkles, Clock, Flame, Phone, MessageCircle, ChevronRight, ArrowRight } from 'lucide-react'

import { card as cardBase } from '@/lib/theme'

const card = { ...cardBase, padding: '22px' }

const hoyISO = () => {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

// Una fila de lead reutilizable, con acceso directo a llamar / WhatsApp
function FilaLead({ lead, nota }: { lead: Lead; nota?: string }) {
  const tel = (lead.telefono ?? '').replace(/\D/g, '')
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', borderBottom: '1px solid #f5f7f5' }}>
      <Avatar nombre={lead.nombre} size={36} />
      <Link href={`/panel/leads/${lead.id}`} style={{ flex: 1, minWidth: 0, textDecoration: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#16201d' }}>{lead.nombre}</span>
          <TagPill tag={lead.tag} />
          <ScoreBadge lead={lead} />
        </div>
        <div style={{ fontSize: 12, color: '#9aaba5', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {nota ?? (limpiarInteres(lead.interes) || 'Sin interés indicado')}
        </div>
      </Link>
      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
        {tel && (
          <>
            <a href={`https://wa.me/${tel}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp a ${lead.nombre}`}
              style={{ width: 34, height: 34, borderRadius: 10, background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MessageCircle size={15} style={{ color: '#fff' }} />
            </a>
            <a href={`tel:+${tel}`} aria-label={`Llamar a ${lead.nombre}`}
              style={{ width: 34, height: 34, borderRadius: 10, background: '#f0f4f1', border: '1px solid #e2e8e4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Phone size={15} style={{ color: '#0F7A63' }} />
            </a>
          </>
        )}
        <Link href={`/panel/leads/${lead.id}`} aria-label={`Abrir ficha de ${lead.nombre}`}
          style={{ width: 34, height: 34, borderRadius: 10, background: '#f0f4f1', border: '1px solid #e2e8e4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ChevronRight size={15} style={{ color: '#6b7a76' }} />
        </Link>
      </div>
    </div>
  )
}

function Bloque({ icon: Icon, titulo, subtitulo, color, bg, items, count, vacio, verTodos }: {
  icon: typeof Bell; titulo: string; subtitulo: string; color: string; bg: string
  items: React.ReactNode[]; count?: number; vacio: string; verTodos?: string
}) {
  const total = count ?? items.length
  return (
    <div style={card}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 14 }}>
        <div style={{ width: 36, height: 36, borderRadius: 11, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon size={17} style={{ color }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: '#16201d', margin: 0 }}>
            {titulo} {total > 0 && <span style={{ color, fontWeight: 800 }}>({total})</span>}
          </h2>
          <p style={{ fontSize: 12, color: '#9aaba5', margin: '2px 0 0' }}>{subtitulo}</p>
        </div>
      </div>
      {items.length === 0
        ? <div style={{ padding: '18px 0', textAlign: 'center', color: '#c8d4ce', fontSize: 13.5 }}>{vacio}</div>
        : <div>{items}</div>}
      {verTodos && total > items.length && (
        <Link href={verTodos} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 12, fontSize: 12.5, fontWeight: 700, color, textDecoration: 'none' }}>
          Ver los {total} en Leads <ArrowRight size={13} />
        </Link>
      )}
    </div>
  )
}

export default function MiDiaPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      // Supabase corta en 1000 filas por petición: paginamos para traerlos todos.
      const CHUNK = 1000
      const todos: Lead[] = []
      for (let desde = 0; desde < 5000; desde += CHUNK) {
        const { data, error } = await supabase.from('leads').select('*')
          .is('borrado_at', null)
          .order('created_at', { ascending: false })
          .range(desde, desde + CHUNK - 1)
        if (error || !data || data.length === 0) break
        todos.push(...(data as Lead[]))
        if (data.length < CHUNK) break
      }
      setLeads(todos); setLoading(false)
    }
    load()
    const ch = supabase.channel('mi-dia-rt')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'leads' }, load).subscribe()
    return () => { supabase.removeChannel(ch) }
  }, [])

  if (loading) return <div style={{ padding: 40 }}><Loader label="Preparando tu día…" /></div>

  const hoy = hoyISO()

  // 1· Recordatorios de hoy o ya vencidos
  const recordatorios = leads
    .filter(l => l.recordatorio?.fecha && l.recordatorio.fecha <= hoy)
    .sort((a, b) => (a.recordatorio!.fecha).localeCompare(b.recordatorio!.fecha))

  // 2· Leads nuevos que nadie ha tocado todavía
  const nuevos = leads.filter(l => scoreLead(l).seguimiento?.tipo === 'nuevo')

  // 3· Se están enfriando: llevan días sin contacto
  const atrasados = leads
    .filter(l => scoreLead(l).seguimiento?.tipo === 'atrasado')
    .sort((a, b) => scoreLead(b).diasSinContacto - scoreLead(a).diasSinContacto)

  // 4· Mejores oportunidades abiertas por puntuación
  const calientes = leads
    .filter(l => l.tag !== 'cliente')
    .map(l => ({ l, s: scoreLead(l) }))
    .filter(x => x.s.nivel === 'alta')
    .sort((a, b) => b.s.score - a.s.score)

  // El "hoy" que importa: recordatorios + leads nuevos sin tocar.
  const urgentes = recordatorios.length + nuevos.length

  return (
    <div style={{ padding: '32px 36px', maxWidth: 1000, margin: '0 auto' }}>
      <PageHero
        title="Mi día"
        subtitle={urgentes === 0
          ? '¡Todo al día! No tienes seguimientos urgentes.'
          : `${urgentes} seguimiento${urgentes !== 1 ? 's' : ''} para atender hoy`}
      />

      <style>{`@media(max-width:820px){.mi-dia-grid{grid-template-columns:1fr!important}}`}</style>
      <div className="mi-dia-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, alignItems: 'start' }}>

        <Bloque icon={Bell} titulo="Recordatorios" subtitulo="Vencidos o para hoy"
          color="#a8741a" bg="#f8efd9" vacio="Sin recordatorios pendientes."
          count={recordatorios.length}
          items={recordatorios.slice(0, 12).map(l => (
            <FilaLead key={l.id} lead={l}
              nota={`${l.recordatorio!.fecha === hoy ? 'Para hoy' : `Vencía el ${l.recordatorio!.fecha}`} · ${l.recordatorio!.texto}`} />
          ))} />

        <Bloque icon={Sparkles} titulo="Nuevos sin contactar" subtitulo="Llegaron hace poco — llámalos ya"
          color="#0F7A63" bg="#e3f1ec" vacio="Ningún lead nuevo sin atender."
          count={nuevos.length} verTodos="/panel/leads"
          items={nuevos.slice(0, 12).map(l => <FilaLead key={l.id} lead={l} />)} />

        <Bloque icon={Flame} titulo="Mejores oportunidades" subtitulo="Mayor puntuación, aún sin cerrar"
          color="#d98324" bg="#fdf0e3" vacio="Aún no hay oportunidades de alta prioridad."
          count={calientes.length} verTodos="/panel/leads"
          items={calientes.slice(0, 10).map(({ l }) => <FilaLead key={l.id} lead={l} />)} />

        <Bloque icon={Clock} titulo="Retoma el contacto" subtitulo="Llevan días sin seguimiento"
          color="#c23a22" bg="#fef0ed" vacio="Nadie se está enfriando. Buen trabajo."
          count={atrasados.length} verTodos="/panel/leads"
          items={atrasados.slice(0, 8).map(l => (
            <FilaLead key={l.id} lead={l} nota={scoreLead(l).seguimiento!.texto} />
          ))} />

      </div>
    </div>
  )
}
