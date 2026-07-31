import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

// ============================================================
// Baja de correos (unsubscribe). Se enlaza desde el pie del correo y desde
// la cabecera List-Unsubscribe (Gmail/Yahoo lo exigen para envíos masivos).
// - GET  ?e=<email>  -> registra la baja y muestra una página de confirmación.
// - POST (List-Unsubscribe-Post) -> registra la baja en 1 clic (sin página).
// ============================================================

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL!
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

function emailValido(e: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((e || '').trim())
}

async function registrarBaja(email: string) {
  if (!emailValido(email)) return false
  try {
    const sb = createClient(URL, ANON, { auth: { persistSession: false } })
    await sb.from('bajas').upsert({ email: email.trim().toLowerCase() }, { onConflict: 'email' })
    return true
  } catch {
    return false
  }
}

function pagina(ok: boolean, email: string) {
  const msg = ok
    ? `Hemos dado de baja <strong>${email}</strong>. No recibirás más correos comerciales nuestros.`
    : 'No hemos podido procesar la baja. Puedes responder a nuestro correo con la palabra <strong>BAJA</strong> y te daremos de baja manualmente.'
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Baja de correos</title></head>
  <body style="margin:0;background:#e7ede9;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:48px 16px">
      <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="max-width:480px;width:100%;background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 30px 70px -34px rgba(8,40,33,0.5)">
        <tr><td style="background:#0a2f27;background-image:linear-gradient(140deg,#0a2f27,#12a07f);padding:26px 30px">
          <span style="display:inline-block;background:#fff;border-radius:11px;padding:9px 14px 6px"><img src="/dkv-logo-wordmark.png" alt="DKV" height="22" style="display:block;height:22px;border:0"/></span>
        </td></tr>
        <tr><td style="padding:34px 32px">
          <h1 style="font-size:22px;font-weight:800;color:#10201b;margin:0 0 12px">${ok ? 'Baja realizada' : 'No se pudo dar de baja'}</h1>
          <p style="font-size:15px;line-height:1.7;color:#42504a;margin:0">${msg}</p>
        </td></tr>
        <tr><td style="padding:0 32px 30px;font-size:12px;color:#9aaba5">DKV Seguros · Agente exclusivo</td></tr>
      </table>
    </td></tr></table>
  </body></html>`
}

export async function GET(req: NextRequest) {
  const email = (req.nextUrl.searchParams.get('e') || '').trim()
  const ok = await registrarBaja(email)
  return new NextResponse(pagina(ok, email), { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}

export async function POST(req: NextRequest) {
  // One-Click (List-Unsubscribe-Post): el email va en el parámetro de la URL.
  const email = (req.nextUrl.searchParams.get('e') || '').trim()
  await registrarBaja(email)
  return NextResponse.json({ ok: true })
}
