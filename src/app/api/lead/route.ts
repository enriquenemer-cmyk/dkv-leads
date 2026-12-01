import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse, after } from 'next/server'
import { parseResultado } from '@/lib/test-resultado'
import { enviarResultado, firmarEmail, emailOk } from '@/lib/enviar-resultado'

// ============================================================
// Endpoint de captación de leads (formularios públicos de pacientes)
// - POST: recibe { nombre, telefono, email, interes, fuente, tag }
//         y lo inserta en `leads` con la service_role (salta RLS).
//
// ¿Por qué existe? Los formularios de la web escribían directo en
// Supabase desde el navegador. Un corte de red del móvil del paciente
// o un fallo puntual de la política RLS hacía que el lead se perdiera.
// Este endpoint es el camino fiable: servidor→BD, con service_role,
// para que NINGÚN lead relleno se quede sin guardar.
// ============================================================

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Cliente de Supabase con service_role (salta RLS, solo servidor).
// Si no hay service_role configurada, cae a la anónima (que también
// tiene permiso de INSERT en `leads`), así nunca deja de funcionar.
function supabaseAdmin() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, {
    auth: { persistSession: false },
  })
}

const TAGS = ['caliente', 'tibio', 'frio', 'cliente'] as const
type Tag = (typeof TAGS)[number]

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : ''
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido' }, { status: 400 })
  }

  const nombre = str(body.nombre)
  const telefono = str(body.telefono) || null
  const email = str(body.email) || null
  const interes = str(body.interes) || null
  const fuente = str(body.fuente) || 'formulario'
  const tag: Tag = TAGS.includes(body.tag as Tag) ? (body.tag as Tag) : 'frio'

  // Validación mínima: nombre + al menos un medio de contacto.
  if (!nombre) {
    return NextResponse.json({ ok: false, error: 'Falta el nombre' }, { status: 400 })
  }
  if (!telefono && !email) {
    return NextResponse.json({ ok: false, error: 'Falta teléfono o email' }, { status: 400 })
  }

  const row = { nombre, telefono, email, interes, fuente, tag }

  // Reintentos ante fallos transitorios de red/BD antes de rendirse.
  let lastError = ''
  for (let intento = 1; intento <= 3; intento++) {
    const { data, error } = await supabaseAdmin()
      .from('leads')
      .insert(row)
      .select('id')
      .single()
    if (!error) {
      // Tests de salud (/test/...): si la persona dio su email y aceptó recibir sus resultados,
      // se le envía este primero (después de responder, sin hacerla esperar) y se le da un
      // "pase" para que los tests siguientes también le lleguen. El resultado no se guarda.
      const resultado = parseResultado(body.resultado)
      if (resultado && email && emailOk(email)) {
        after(() => enviarResultado(nombre, email, resultado))
        return NextResponse.json({ ok: true, id: data?.id ?? null, pase: firmarEmail(email) })
      }
      return NextResponse.json({ ok: true, id: data?.id ?? null })
    }
    lastError = error.message
    console.error(`[api/lead] intento ${intento} falló:`, error.message)
    // pequeña espera creciente antes de reintentar
    if (intento < 3) await new Promise((r) => setTimeout(r, 250 * intento))
  }

  console.error('[api/lead] no se pudo guardar el lead tras 3 intentos:', nombre, telefono || email)
  return NextResponse.json({ ok: false, error: lastError || 'Error al guardar' }, { status: 502 })
}
