import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

// ============================================================
// Envío de campañas de email marketing (correos masivos).
// - Autenticación: token del asesor (admin) en la cabecera Authorization.
// - Envío: Resend, en lotes de 100 (endpoint /emails/batch).
// - Plantilla con marca DKV + pie legal (RGPD) con baja de 1 clic.
// ============================================================

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL!
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const RESEND_BATCH = 'https://api.resend.com/emails/batch'

// Datos del negocio para el pie del correo (identificación del remitente = obligatorio).
const NEGOCIO = 'DKV Seguros · Agente exclusivo'
const CONTACTO = '699 66 96 03'
const WHATSAPP = '34699669603'                       // número para wa.me (34 + teléfono)
const DIRECCION: string = ''                         // dirección postal (LSSI) — rellenar cuando la tengamos
const FOTO_ASESOR: string = ''                       // URL de la foto del asesor (si está vacía, se usan iniciales)
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://ergopymes.com' // para enlaces (baja) e iconos
const ICON_WA = `${BASE_URL}/email-icons/wa-white.png`
const ICON_TEL = `${BASE_URL}/email-icons/phone-teal.png`
const SHIMMER = `${BASE_URL}/email-icons/shimmer.gif`   // GIF animado (línea lima con brillo en movimiento)
const B_MED = `${BASE_URL}/email-icons/b-med.png`
const B_VIDEO = `${BASE_URL}/email-icons/b-video.png`
const B_SHIELD = `${BASE_URL}/email-icons/b-shield.png`

// Enlace de baja de 1 clic (Gmail/Yahoo lo exigen en envíos masivos).
const bajaUrl = (email: string) => `${BASE_URL}/api/baja?e=${encodeURIComponent((email || '').trim())}`

type Destinatario = { email: string; nombre?: string | null }

// Acento visual por tipo de campaña (color + degradado para botón/detalles).
const ACENTO: Record<string, { color: string; grad: string; soft: string; label: string }> = {
  informacion:  { color: '#0F7A63', grad: 'linear-gradient(135deg,#12a07f,#0a5b49)', soft: '#e3f1ec', label: 'Información' },
  promocion:    { color: '#c7902a', grad: 'linear-gradient(135deg,#f2b431,#c7902a)', soft: '#f8efd9', label: 'Promoción' },
  compensacion: { color: '#2b6fb0', grad: 'linear-gradient(135deg,#3f86c9,#2b6fb0)', soft: '#eaf3ff', label: 'Compensación' },
  sorteo:       { color: '#8a5cc7', grad: 'linear-gradient(135deg,#a672e0,#7c4fbf)', soft: '#f0eafa', label: 'Resultado del sorteo' },
}

function esEmail(e: string) {
  const s = (e || '').trim()
  // Resend rechaza direcciones con caracteres no ASCII (tildes, ñ, símbolos ocultos
  // de importaciones). Las descartamos aquí para que no tumben el lote de envío.
  if (/[^\x00-\x7F]/.test(s)) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)
}

// Convierte "a@x.com, b@y.com; c@z.com" en un array de correos válidos.
function listaCorreos(s?: string | null): string[] {
  return (s || '')
    .split(/[,;\s]+/)
    .map((x) => x.trim())
    .filter((x) => esEmail(x))
}

// Solo dejamos pasar URLs http(s) en atributos (imagen / botón).
function urlSegura(u?: string | null): string {
  const s = (u || '').trim()
  return /^https?:\/\//i.test(s) ? s.replace(/"/g, '%22') : ''
}

type Contenido = {
  titulo: string
  mensaje: string
  nombre?: string | null
  email?: string | null
  imagenUrl?: string | null
  videoUrl?: string | null
  botonTexto?: string | null
  botonUrl?: string | null
}

// Logo oficial DKV (servido estático desde /public, accesible sin login).
const LOGO_DKV = `${BASE_URL}/dkv-logo-wordmark.png`

// Construye el HTML del correo para un destinatario concreto (saludo personalizado).
// Diseño premium sin emojis: logo real DKV, franja de cifras, portada con opción de
// vídeo, firma del asesor con foto, botones WhatsApp/llamar, modo oscuro y baja de 1 clic.
function construirHtml(tipo: string, c: Contenido) {
  const a = ACENTO[tipo] ?? ACENTO.informacion
  const saludo = (c.nombre || '').trim() ? `Hola ${(c.nombre || '').trim().split(' ')[0]},` : 'Hola,'
  const parrafos = (c.mensaje || '')
    .split(/\n{2,}/)
    .map((p) => `<p class="dk-text" style="margin:0 0 18px;font-size:15.5px;line-height:1.78;color:#42504a">${escaparHtml(p).replace(/\n/g, '<br/>')}</p>`)
    .join('')

  const img = urlSegura(c.imagenUrl)
  const vid = urlSegura(c.videoUrl)
  const hero = img
    ? (vid
      ? `<tr><td style="line-height:0"><a href="${vid}" style="display:block;text-decoration:none;position:relative"><img src="${img}" alt="" width="600" style="width:100%;max-width:600px;display:block;border:0" /><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="position:absolute;top:0;left:0;height:100%"><tr><td align="center" style="vertical-align:middle"><div style="width:72px;height:72px;border-radius:50%;background:rgba(255,255,255,0.94);box-shadow:0 10px 30px rgba(0,0,0,0.3)"><div style="width:0;height:0;border-style:solid;border-width:12px 0 12px 20px;border-color:transparent transparent transparent ${a.color};margin:24px auto 0"></div></div></td></tr></table></a></td></tr>`
      : `<tr><td style="line-height:0"><img src="${img}" alt="" width="600" style="width:100%;max-width:600px;display:block;border:0" /></td></tr>`)
    : ''

  const btnUrl = urlSegura(c.botonUrl)
  const btnTxt = (c.botonTexto || '').trim()
  const boton = btnTxt && btnUrl
    ? `<tr><td align="center" style="padding:16px 38px 28px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td align="center" style="border-radius:999px;background:${a.color};background-image:${a.grad};box-shadow:0 14px 28px -10px ${a.color}bf">
         <a href="${btnUrl}" style="display:inline-block;color:#ffffff;font-size:16px;font-weight:800;text-decoration:none;padding:17px 46px;border-radius:999px">${escaparHtml(btnTxt)}</a>
       </td></tr></table></td></tr>`
    : ''

  const telDigits = CONTACTO.replace(/\D/g, '')
  const avatar = FOTO_ASESOR
    ? `<img src="${FOTO_ASESOR}" alt="" width="46" height="46" style="width:46px;height:46px;border-radius:50%;display:block;object-fit:cover;border:0" />`
    : `<div style="width:46px;height:46px;border-radius:50%;background:${a.color};background-image:${a.grad};color:#ffffff;font-weight:800;font-size:15px;text-align:center;line-height:46px">DK</div>`
  const direccionLinea = DIRECCION ? `<br/>${escaparHtml(DIRECCION)}` : ''

  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><meta name="x-apple-disable-message-reformatting">
  <style>
    @media (prefers-color-scheme: dark) {
      .dk-bg { background:#0d1411 !important; }
      .dk-card { background:#151d1a !important; }
      .dk-title { color:#eef4f1 !important; }
      .dk-text { color:#c4cfca !important; }
      .dk-foot { background:#111815 !important; }
      .dk-sign { background:#182420 !important; border-color:#2a3833 !important; }
    }
  </style></head>
  <body class="dk-bg" style="margin:0;padding:0;background:#e7ede9;-webkit-font-smoothing:antialiased">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${escaparHtml(c.titulo)} — DKV Seguros · Agente exclusivo</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="dk-bg" style="background:#e7ede9">
    <tr><td align="center" style="padding:32px 12px;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" class="dk-card" style="max-width:600px;width:100%;background:#ffffff;border-radius:28px;overflow:hidden;box-shadow:0 34px 80px -34px rgba(8,40,33,0.55)">

        <!-- Cabecera con logo real DKV -->
        <tr><td style="background:#0a2f27;background-image:linear-gradient(140deg,#0a2f27 0%,#0d5a49 62%,#12a07f 135%);padding:28px 34px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
            <td style="vertical-align:middle"><span style="display:inline-block;background:#ffffff;border-radius:12px;padding:11px 16px 8px"><img src="${LOGO_DKV}" alt="DKV" height="24" style="display:block;height:24px;border:0" /></span></td>
            <td align="right" style="vertical-align:middle;padding-left:20px"><span style="display:inline-block;white-space:nowrap;color:#cfe7de;font-size:10px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;border:1px solid rgba(255,255,255,0.26);border-radius:999px;padding:8px 15px">Agente exclusivo</span></td>
          </tr></table>
        </td></tr>

        <!-- Línea animada (GIF de marca) -->
        <tr><td style="line-height:0;background:#0a2f27"><img src="${SHIMMER}" width="600" alt="" style="width:100%;max-width:600px;display:block;height:5px;border:0" /></td></tr>

        ${hero}

        <!-- Franja de cifras (confianza de marca) -->
        <tr><td style="background-image:linear-gradient(90deg,#0d5a49,#12a07f);padding:16px 20px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
            <td align="center" style="color:#ffffff"><div style="font-size:19px;font-weight:800">1,75M</div><div style="font-size:10px;color:#c9ede3">asegurados</div></td>
            <td align="center" style="color:#ffffff;border-left:1px solid rgba(255,255,255,0.22);border-right:1px solid rgba(255,255,255,0.22)"><div style="font-size:19px;font-weight:800">+90</div><div style="font-size:10px;color:#c9ede3">años de experiencia</div></td>
            <td align="center" style="color:#ffffff"><div style="font-size:19px;font-weight:800">93/100</div><div style="font-size:10px;color:#c9ede3">mejores hospitales</div></td>
          </tr></table>
        </td></tr>

        <!-- Cuerpo -->
        <tr><td style="padding:34px 38px 6px">
          <span style="display:inline-block;font-size:11px;font-weight:800;color:${a.color};background:${a.soft};text-transform:uppercase;letter-spacing:0.09em;padding:7px 14px;border-radius:999px">${escaparHtml(a.label)}</span>
          <h1 class="dk-title" style="font-size:27px;font-weight:800;color:#0e201b;margin:16px 0 16px;line-height:1.22;letter-spacing:-0.018em">${escaparHtml(c.titulo)}</h1>
          <p class="dk-text" style="margin:0 0 16px;font-size:16px;line-height:1.7;color:#3a453f">${escaparHtml(saludo)}</p>
          ${parrafos}
        </td></tr>

        ${boton}

        <!-- Ventajas (iconos reales de línea) -->
        <tr><td style="padding:8px 30px 20px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
            <td width="33%" align="center" valign="top" style="padding:0 6px"><img src="${B_MED}" width="34" height="34" alt="" style="display:block;margin:0 auto 8px" /><div class="dk-text" style="font-size:12px;font-weight:700;color:#42504a;line-height:1.35">Cuadro médico<br/>amplio</div></td>
            <td width="33%" align="center" valign="top" style="padding:0 6px"><img src="${B_VIDEO}" width="34" height="34" alt="" style="display:block;margin:0 auto 8px" /><div class="dk-text" style="font-size:12px;font-weight:700;color:#42504a;line-height:1.35">Videoconsulta<br/>24/7</div></td>
            <td width="33%" align="center" valign="top" style="padding:0 6px"><img src="${B_SHIELD}" width="34" height="34" alt="" style="display:block;margin:0 auto 8px" /><div class="dk-text" style="font-size:12px;font-weight:700;color:#42504a;line-height:1.35">Cobertura<br/>de confianza</div></td>
          </tr></table>
        </td></tr>

        <!-- Firma del asesor + contacto -->
        <tr><td style="padding:8px 38px 26px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="dk-sign" style="background:#f6faf8;border:1px solid #e6efeb;border-radius:18px"><tr>
            <td style="padding:16px 18px;vertical-align:middle;width:56px">${avatar}</td>
            <td style="padding:16px 8px 16px 4px;vertical-align:middle"><div class="dk-title" style="font-size:14.5px;font-weight:700;color:#122a24">Tu asesor DKV</div><div style="font-size:12px;color:#6b7a76;margin-top:2px">Agente exclusivo · Atención personal</div></td>
          </tr></table>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:10px"><tr>
            <td width="50%" style="padding-right:5px"><a href="https://wa.me/${WHATSAPP}" style="display:block;text-align:center;background:#25D366;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;padding:13px 10px;border-radius:12px"><img src="${ICON_WA}" width="16" height="16" alt="" style="vertical-align:middle;margin-right:7px" />WhatsApp</a></td>
            <td width="50%" style="padding-left:5px"><a href="tel:${telDigits}" style="display:block;text-align:center;background:#ffffff;color:${a.color};font-size:14px;font-weight:700;text-decoration:none;padding:13px 10px;border-radius:12px;border:1.5px solid #cfe4dd"><img src="${ICON_TEL}" width="16" height="16" alt="" style="vertical-align:middle;margin-right:7px" />Llamar</a></td>
          </tr></table>
        </td></tr>

        <!-- Pie legal + baja de 1 clic -->
        <tr><td class="dk-foot" style="padding:20px 38px 30px;background:#fbfdfc;border-top:1px solid #eef2f0">
          <p style="margin:0 0 6px;font-size:12px;color:#7a8a84;line-height:1.6">
            <strong style="color:#4d5c56">${NEGOCIO}</strong> · Tel. ${CONTACTO}${direccionLinea}
          </p>
          <p style="margin:8px 0 0;font-size:11px;color:#a7b3ae;line-height:1.6">
            Recibes este correo porque solicitaste información o eres cliente de nuestros servicios.
            Si no deseas recibir más comunicaciones, <a href="${bajaUrl(c.email || '')}" style="color:#7a8a84;text-decoration:underline">date de baja aquí</a> o responde con la palabra <strong>BAJA</strong>.
          </p>
        </td></tr>

      </table>
      <div style="max-width:600px;margin:16px auto 0;font-size:11px;color:#93a49e;text-align:center;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">© 2026 ${NEGOCIO}</div>
    </td></tr>
  </table>
  </body></html>`
}

function escaparHtml(s: string) {
  return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function trocear<T>(arr: T[], n: number): T[][] {
  const out: T[][] = []
  for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n))
  return out
}

export async function POST(req: NextRequest) {
  // 1) Autenticación: el token del asesor viaja en Authorization (sesión en localStorage).
  const token = req.headers.get('Authorization')?.replace('Bearer ', '')
  if (!token) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  const authClient = createClient(URL, ANON, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false },
  })
  const { data: { user: caller } } = await authClient.auth.getUser(token)
  if (!caller) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  // 2) Configuración de Resend.
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return NextResponse.json({ error: 'Falta configurar el correo (RESEND_API_KEY).' }, { status: 503 })
  const from = process.env.NOTIFY_FROM || 'DKV Seguros <onboarding@resend.dev>'

  // 3) Datos de la campaña.
  const body = await req.json().catch(() => ({}))
  const { tipo, asunto, titulo, mensaje, destinatarios, test, testEmail, imagenUrl, videoUrl, botonTexto, botonUrl, cc, bcc } = body as {
    tipo?: string; asunto?: string; titulo?: string; mensaje?: string
    destinatarios?: Destinatario[]; test?: boolean; testEmail?: string
    imagenUrl?: string; videoUrl?: string; botonTexto?: string; botonUrl?: string
    cc?: string; bcc?: string
  }

  const ccList = listaCorreos(cc)
  const bccList = listaCorreos(bcc)

  if (!asunto?.trim()) return NextResponse.json({ error: 'Falta el asunto del correo.' }, { status: 400 })
  if (!mensaje?.trim()) return NextResponse.json({ error: 'Falta el mensaje del correo.' }, { status: 400 })
  const tipoOk = tipo && ACENTO[tipo] ? tipo : 'informacion'
  const contBase = { titulo: titulo || asunto, mensaje, imagenUrl, videoUrl, botonTexto, botonUrl }

  // 4) Modo prueba: envía un único correo al propio asesor.
  if (test) {
    const to = (testEmail || process.env.NOTIFY_EMAIL || caller.email || '').trim()
    if (!esEmail(to)) return NextResponse.json({ error: 'No hay un correo de prueba válido.' }, { status: 400 })
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject: `[PRUEBA] ${asunto}`, ...(ccList.length ? { cc: ccList } : {}), ...(bccList.length ? { bcc: bccList } : {}), html: construirHtml(tipoOk, { ...contBase, nombre: 'Prueba', email: to }) }),
    })
    if (!res.ok) return NextResponse.json({ error: mensajeResend(await res.text()) }, { status: 502 })
    return NextResponse.json({ ok: true, modoPrueba: true, enviados: 1, para: to })
  }

  // 5) Lista de bajas (respetamos a quien se dio de baja). Si la tabla no existe, seguimos.
  const bajasSet = new Set<string>()
  try {
    const { data: bajas } = await authClient.from('bajas').select('email')
    for (const b of bajas || []) bajasSet.add(((b as { email: string }).email || '').trim().toLowerCase())
  } catch { /* tabla de bajas opcional */ }

  // 6) Envío masivo. Deduplica, valida correos y excluye bajas.
  const vistos = new Set<string>()
  const lista = (destinatarios || [])
    .filter((d) => d && esEmail(d.email))
    .filter((d) => { const k = d.email.trim().toLowerCase(); if (vistos.has(k) || bajasSet.has(k)) return false; vistos.add(k); return true })

  if (lista.length === 0) return NextResponse.json({ error: 'No hay destinatarios con correo válido.' }, { status: 400 })

  let enviados = 0
  let fallidos = 0
  let primerError = ''
  const lotes = trocear(lista, 100) // Resend permite hasta 100 por lote.
  const campaniaId = String(Date.now()) // agrupa todos los correos de este envío

  for (let i = 0; i < lotes.length; i++) {
    const payload = lotes[i].map((d, j) => {
      const primero = i === 0 && j === 0
      const to = d.email.trim()
      return {
        from,
        to: [to],
        subject: asunto,
        ...(primero && ccList.length ? { cc: ccList } : {}),
        ...(primero && bccList.length ? { bcc: bccList } : {}),
        // Baja de 1 clic (Gmail/Yahoo lo exigen para no marcar como spam).
        headers: {
          'List-Unsubscribe': `<${bajaUrl(to)}>`,
          'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
        },
        html: construirHtml(tipoOk, { ...contBase, nombre: d.nombre, email: to }),
      }
    })
    try {
      const res = await fetch(RESEND_BATCH, {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        enviados += payload.length
        {
          const json = await res.json().catch(() => null)
          const ids: Array<{ id?: string }> = json?.data ?? []
          const filas = lotes[i].map((d, j) => ({
            resend_id: ids[j]?.id ?? null,
            campania_id: campaniaId,
            campania: asunto,
            tipo: tipoOk,
            email: d.email.trim(),
            nombre: d.nombre ?? null,
          }))
          const { error: insErr } = await authClient.from('email_envios').insert(filas)
          if (insErr) console.error('[send-campaign] no se pudo guardar rastreo:', insErr.message)
        }
      } else { fallidos += payload.length; const t = await res.text(); if (!primerError) primerError = t; console.error('[send-campaign] lote falló:', t) }
    } catch (e) {
      fallidos += payload.length
      console.error('[send-campaign] excepción en lote:', e)
    }
    if (i < lotes.length - 1) await new Promise((r) => setTimeout(r, 600))
  }

  if (enviados === 0 && fallidos > 0) {
    return NextResponse.json({ error: mensajeResend(primerError), total: lista.length, enviados, fallidos }, { status: 502 })
  }
  return NextResponse.json({ ok: true, total: lista.length, enviados, fallidos, campaniaId, seguimiento: true })
}

// Traduce el error de Resend a un mensaje claro en español (detecta el modo prueba/sandbox).
function mensajeResend(txt: string): string {
  const t = (txt || '').toLowerCase()
  if (/testing|verify a domain|own email|not verified|resend\.dev|only send/i.test(t)) {
    return 'Tu correo está en MODO PRUEBA (Resend): solo puede enviarse a tu propia dirección. Para enviar a tus clientes hay que verificar un dominio en Resend y configurar el remitente. Avísame y te guío.'
  }
  if (/rate|too many|429/i.test(t)) return 'Resend está limitando el ritmo de envío. Espera un momento y vuelve a intentarlo.'
  return 'No se pudo enviar (Resend). Detalle: ' + (txt || '').slice(0, 160)
}
