import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'
import { publishToMeta } from '@/lib/meta-publish'

// Publica AL INSTANTE una publicación del ESTUDIO en Instagram (foto → feed, historia → story).
// Requiere sesión de editor. Usa el token del usuario (RLS), no la service-role key.
// Enchufable: en cuanto existan META_PAGE_ACCESS_TOKEN + META_IG_USER_ID en Vercel, funciona.

const EDITORES = ['enriquenemer@gmail.com', 'marketing@kdentalx.es']

// Traduce el modelo del Estudio (red + formato) al del motor (platform).
function platformFor(red: string | null, formato: string | null): string | null {
  if (red !== 'instagram') return null // TikTok/LinkedIn: manuales por ahora
  if (formato === 'historia') return 'ig-story'
  if (formato === 'foto') return 'ig-feed'
  return null // carrusel/reel (varias imágenes o vídeo): aún no automatizable
}

export async function POST(req: NextRequest) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false }, global: { headers: { Authorization: `Bearer ${token}` } },
  })
  const { data: userData } = await db.auth.getUser()
  const email = userData.user?.email?.toLowerCase()
  if (!email) return NextResponse.json({ error: 'Sesión no válida' }, { status: 401 })
  if (!EDITORES.map((e) => e.toLowerCase()).includes(email)) {
    return NextResponse.json({ error: 'Solo un editor puede publicar.' }, { status: 403 })
  }

  const { id } = await req.json().catch(() => ({}))
  if (!id) return NextResponse.json({ error: 'Falta el id de la publicación' }, { status: 400 })

  const { data: row, error } = await db.from('repositorio_contenido').select('*').eq('id', id).single()
  if (error || !row) return NextResponse.json({ error: 'Publicación no encontrada' }, { status: 404 })

  const platform = platformFor(row.red, row.formato)
  if (!platform) return NextResponse.json({ error: 'Esta red/formato aún no se publica automáticamente. Por ahora: foto e historia de Instagram.' }, { status: 400 })

  const imageUrl: string = row.img_url || (Array.isArray(row.images) && row.images[0]?.url) || ''
  if (!imageUrl) return NextResponse.json({ error: 'La publicación no tiene imagen para publicar.' }, { status: 400 })

  const caption: string = (row.nota || row.titulo || '').trim()

  try {
    const result = await publishToMeta({ platform, imageUrl, caption })
    const hist = [...(Array.isArray(row.historial) ? row.historial : []), { autor: email, accion: 'Publicado en Instagram', fecha: new Date().toISOString() }]
    await db.from('repositorio_contenido').update({ estado: 'publicado', historial: hist }).eq('id', id)
    return NextResponse.json(result)
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Error al publicar' }, { status: 502 })
  }
}
