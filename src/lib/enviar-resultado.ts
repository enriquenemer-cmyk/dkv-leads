import { createHmac, timingSafeEqual } from 'crypto'
import { TITULAR } from '@/app/dkv/legal-data'
import { resultadoAsunto, resultadoHtml, type Resultado } from '@/lib/test-resultado'

// ============================================================
// Envío por email del resultado de los tests de salud (/test/...).
//
// - El primer resultado se envía desde /api/lead, al registrarse.
// - Los siguientes, desde /api/test-resultado, que solo acepta emails que
//   pasaron por el registro: /api/lead devuelve un "pase" (firma HMAC del
//   email) y sin él no se envía nada. Así nadie puede usar la web para mandar
//   correos a direcciones ajenas.
// ============================================================

function secreto(): string | null {
  return process.env.TESTS_EMAIL_SECRET || process.env.NOTIFY_SECRET || null
}

/** Firma del email (null si no hay secreto configurado: entonces solo se envía el primer resultado). */
export function firmarEmail(email: string): string | null {
  const s = secreto()
  if (!s) return null
  return createHmac('sha256', s).update('tests:' + email.trim().toLowerCase()).digest('base64url')
}

export function pasValido(email: string, pase: unknown): boolean {
  const esperado = firmarEmail(email)
  if (!esperado || typeof pase !== 'string' || pase.length !== esperado.length) return false
  return timingSafeEqual(Buffer.from(pase), Buffer.from(esperado))
}

export const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)

/**
 * Igual que enviarResultado, pero sin esperar más de `ms`: el registro del lead nunca
 * se queda colgado por el correo. Se espera dentro de la propia petición (en vez de
 * after()) para que funcione igual en cualquier alojamiento (Netlify, Vercel…).
 */
export async function enviarResultadoConTope(nombre: string, email: string, r: Resultado, ms = 5000): Promise<void> {
  await Promise.race([enviarResultado(nombre, email, r), new Promise((res) => setTimeout(res, ms))])
}

/** Envía el correo con Resend. Si falla, solo lo registra en el log. */
export async function enviarResultado(nombre: string, email: string, r: Resultado): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn('[tests] resultado no enviado: falta RESEND_API_KEY')
    return false
  }
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ergopymes.com'
  const from = process.env.NOTIFY_FROM || 'DKV Leads <onboarding@resend.dev>'
  const replyTo = process.env.NOTIFY_EMAIL
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [email],
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject: resultadoAsunto(nombre, r),
        html: resultadoHtml({ nombre, r, email, siteUrl, titular: TITULAR.nombre }),
        headers: { 'List-Unsubscribe': `<${siteUrl}/api/baja?e=${encodeURIComponent(email)}>` },
      }),
    })
    if (!res.ok) console.error('[tests] fallo enviando resultado:', res.status, await res.text())
    return res.ok
  } catch (e) {
    console.error('[tests] fallo enviando resultado:', e)
    return false
  }
}
