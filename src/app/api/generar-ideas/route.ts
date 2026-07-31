import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

// Genera varias IDEAS de contenido (para el banco de ideas) con IA (Gemini). Requiere sesión de asesor.

async function gemini(system: string, prompt: string): Promise<string> {
  const key = process.env.GEMINI_API_KEY
  if (!key) throw new Error('Falta GEMINI_API_KEY en el servidor.')
  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash'
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 1, maxOutputTokens: 900, responseMimeType: 'application/json' },
    }),
  })
  if (!res.ok) throw new Error(`La IA respondió ${res.status}`)
  const data = await res.json()
  return (data?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim()
}

const REDES_OK = ['instagram', 'tiktok', 'linkedin']
const FORMATOS_OK: Record<string, string[]> = {
  instagram: ['foto', 'carrusel', 'historia', 'reel'],
  tiktok: ['carrusel', 'video', 'historia'],
  linkedin: ['foto', 'video'],
}
const CATS_OK = ['promocion', 'consejo', 'testimonial', 'antes-despues', 'novedad', 'evento', 'otro']

export async function POST(req: NextRequest) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  const authClient = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false }, global: { headers: { Authorization: `Bearer ${token}` } },
  })
  const { data: userData } = await authClient.auth.getUser()
  if (!userData.user) return NextResponse.json({ error: 'Sesión no válida' }, { status: 401 })

  const { objetivo, cantidad } = await req.json().catch(() => ({}))
  const n = Math.min(8, Math.max(3, Number(cantidad) || 5))

  const system = `Eres el estratega de redes sociales de "DKV Espacio de Salud" en España (seguros de salud y bienestar; también salud dental). Propones ideas de contenido en español, cercanas y que generan confianza, para animar a pedir información o cita. NUNCA inventes precios, ofertas concretas ni promesas médicas. Devuelve EXCLUSIVAMENTE un JSON válido.`
  const prompt = `Genera ${n} ideas de publicaciones para redes sociales${objetivo ? ` con este objetivo: "${String(objetivo).trim()}"` : ''}.
Devuelve un JSON con esta forma exacta:
{"ideas":[{"titulo":"...","nota":"texto de la publicación con 2-4 hashtags al final","red":"instagram|tiktok|linkedin","formato":"foto|carrusel|historia|reel|video","categoria":"promocion|consejo|testimonial|antes-despues|novedad|evento|otro"}]}
Reglas: instagram->foto/carrusel/historia/reel; tiktok->carrusel/video/historia; linkedin->foto/video. Varía las redes y formatos. El "titulo" corto (máx 8 palabras). La "nota" máximo 4 líneas.`

  try {
    const raw = await gemini(system, prompt)
    let parsed: { ideas?: unknown[] }
    try { parsed = JSON.parse(raw) } catch {
      const m = raw.match(/\{[\s\S]*\}/)
      parsed = m ? JSON.parse(m[0]) : { ideas: [] }
    }
    const ideas = (Array.isArray(parsed.ideas) ? parsed.ideas : [])
      .map((x) => x as Record<string, string>)
      .filter((x) => x && (x.titulo || x.nota))
      .map((x) => {
        const red = REDES_OK.includes(x.red) ? x.red : 'instagram'
        const formato = (FORMATOS_OK[red] || []).includes(x.formato) ? x.formato : FORMATOS_OK[red][0]
        const categoria = CATS_OK.includes(x.categoria) ? x.categoria : 'consejo'
        return { titulo: String(x.titulo || '').slice(0, 120), nota: String(x.nota || '').slice(0, 600), red, formato, categoria }
      })
      .slice(0, n)
    if (!ideas.length) return NextResponse.json({ error: 'La IA no devolvió ideas. Inténtalo de nuevo.' }, { status: 502 })
    return NextResponse.json({ ideas })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Error al generar ideas' }, { status: 502 })
  }
}
