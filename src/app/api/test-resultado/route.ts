import { NextRequest, NextResponse } from 'next/server'
import { parseResultado } from '@/lib/test-resultado'
import { enviarResultadoConTope, pasValido, emailOk } from '@/lib/enviar-resultado'

// ============================================================
// Envía por email el resultado de un test de salud a alguien que YA se
// registró (su primer test pasó por /api/lead, que le dio un "pase").
// POST { nombre, email, pase, resultado: { test, datos, consentimiento } }
// Sin un pase válido para ese email no se envía nada: así la web no sirve
// para mandar correos a direcciones ajenas. No guarda nada en la BD.
// ============================================================

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido' }, { status: 400 })
  }
  const nombre = typeof body.nombre === 'string' ? body.nombre.trim().slice(0, 60) : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  if (!nombre || !emailOk(email)) return NextResponse.json({ ok: false, error: 'Datos incompletos' }, { status: 400 })
  if (!pasValido(email, body.pase)) return NextResponse.json({ ok: false, error: 'No autorizado' }, { status: 403 })
  const r = parseResultado(body.resultado)
  if (!r) return NextResponse.json({ ok: false, error: 'Resultado no válido' }, { status: 400 })
  await enviarResultadoConTope(nombre, email, r)
  return NextResponse.json({ ok: true })
}
