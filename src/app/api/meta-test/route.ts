import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'
import { testMetaConnection } from '@/lib/meta-publish'

// Prueba de conexión con Meta SIN publicar en el perfil. Requiere sesión de asesor.
// Recibe { imageUrl } (una imagen pública, p.ej. del bucket contenido-social).

export async function POST(req: NextRequest) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  const authClient = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false }, global: { headers: { Authorization: `Bearer ${token}` } },
  })
  const { data: userData } = await authClient.auth.getUser()
  if (!userData.user) return NextResponse.json({ error: 'Sesión no válida' }, { status: 401 })

  const { imageUrl } = await req.json().catch(() => ({}))
  if (!imageUrl) return NextResponse.json({ error: 'Falta la imagen de prueba' }, { status: 400 })

  try {
    const result = await testMetaConnection(imageUrl)
    return NextResponse.json(result)
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Error en la prueba' }, { status: 502 })
  }
}
