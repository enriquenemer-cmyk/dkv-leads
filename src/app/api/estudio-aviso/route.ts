import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// ============================================================
//  AVISOS DEL ESTUDIO (calendario de contenido)
//  Envía un correo cuando hay actividad: el jefe valora una
//  publicación, alguien comenta, o se añade contenido nuevo.
//  Solo lo puede llamar un usuario con sesión válida (Bearer token).
//  Reutiliza el mismo Resend que /api/notify-lead.
//    Recipiente:  NOTIFY_ESTUDIO_EMAIL  (o NOTIFY_EMAIL de respaldo)
//    Remitente:   NOTIFY_FROM
//    Clave:       RESEND_API_KEY
// ============================================================

const RESEND = 'https://api.resend.com/emails'
const esc = (s: unknown): string =>
  String(s ?? '').replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c] as string))

export async function POST(req: NextRequest) {
  // --- Autenticación: solo usuarios con sesión ---
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  const supa = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
  const { data: { user } } = await supa.auth.getUser(token)
  if (!user) return NextResponse.json({ error: 'Sesión no válida' }, { status: 401 })

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return NextResponse.json({ error: 'Correo no configurado (falta RESEND_API_KEY)' }, { status: 503 })

  const from = process.env.NOTIFY_FROM || 'Estudio <onboarding@resend.dev>'
  const to = process.env.NOTIFY_ESTUDIO_EMAIL || process.env.NOTIFY_EMAIL || 'enriquenemer@gmail.com'
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ergopymes.com'

  const b = await req.json().catch(() => ({}))
  const tipo = String(b.tipo || 'actividad')
  const titulo = esc(b.titulo || 'una publicación')
  const detalle = esc(b.detalle || '')
  const quien = esc((user.email || 'alguien').split('@')[0])

  const meta: Record<string, { asunto: string; linea: string }> = {
    valoracion: { asunto: `Valoración en el Estudio · ${titulo}`, linea: `${quien} ha valorado la publicación` },
    comentario: { asunto: `Nuevo comentario en el Estudio · ${titulo}`, linea: `${quien} ha comentado en la publicación` },
    nueva: { asunto: `Nueva publicación planificada · ${titulo}`, linea: `${quien} ha planificado una publicación` },
    actividad: { asunto: `Novedad en el Estudio`, linea: `${quien} ha hecho un cambio` },
  }
  const m = meta[tipo] || meta.actividad

  const html = `
    <div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:480px;margin:0 auto;background:#f4f3fa;padding:24px;border-radius:16px">
      <div style="background:linear-gradient(120deg,#2a1e4d,#7c5cff);border-radius:16px;padding:22px 24px;color:#fff">
        <div style="font-size:12px;opacity:.85;font-weight:700;text-transform:uppercase;letter-spacing:.04em">Estudio · Calendario de contenido</div>
        <div style="font-size:18px;font-weight:800;margin-top:8px">${m.linea}</div>
      </div>
      <div style="background:#fff;border-radius:14px;padding:18px 20px;margin-top:12px">
        <div style="font-size:15px;font-weight:700;color:#191527">${titulo}</div>
        ${detalle ? `<div style="font-size:14px;color:#615c74;margin-top:8px;line-height:1.5">${detalle}</div>` : ''}
        <a href="${siteUrl}/estudio" style="display:inline-block;margin-top:16px;background:#7c5cff;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:11px 20px;border-radius:11px">Ver en el Estudio</a>
      </div>
      <div style="font-size:11px;color:#9a95ad;text-align:center;margin-top:14px">Aviso automático del Estudio · ${siteUrl}/estudio</div>
    </div>`

  const res = await fetch(RESEND, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, subject: m.asunto, html }),
  })
  if (!res.ok) return NextResponse.json({ error: 'No se pudo enviar', detail: await res.text() }, { status: 502 })
  return NextResponse.json({ ok: true })
}
