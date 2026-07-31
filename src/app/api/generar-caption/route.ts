import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

// Genera el texto (caption) de una publicación con IA (Gemini). Requiere sesión de asesor.

const RED_ESTILO: Record<string, string> = {
  'ig-feed': 'Instagram (post de feed): cercano y visual, con emojis y 3-6 hashtags relevantes al final.',
  'ig-story': 'Instagram Story: muy corto y directo, 1-2 emojis y una llamada a la acción clara.',
  facebook: 'Facebook: cercano y algo más explicativo, con emojis y 2-4 hashtags.',
  tiktok: 'TikTok: juvenil y con gancho al inicio, emojis y 3-5 hashtags de tendencia.',
  linkedin: 'LinkedIn: profesional y de confianza, sin exceso de emojis, con 2-3 hashtags.',
}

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
      generationConfig: { temperature: 0.9, maxOutputTokens: 400 },
    }),
  })
  if (!res.ok) throw new Error(`La IA respondió ${res.status}`)
  const data = await res.json()
  return (data?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim().replace(/^["'`]|["'`]$/g, '')
}

export async function POST(req: NextRequest) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  const authClient = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false }, global: { headers: { Authorization: `Bearer ${token}` } },
  })
  const { data: userData } = await authClient.auth.getUser()
  if (!userData.user) return NextResponse.json({ error: 'Sesión no válida' }, { status: 401 })

  const { tema, red, tono, mejorar } = await req.json().catch(() => ({}))
  const estilo = RED_ESTILO[red] || RED_ESTILO['ig-feed']
  const system = `Eres el redactor de redes sociales de "DKV Espacio de Salud" en España (seguros de salud y bienestar, también salud dental). Escribes copys en español, cercanos, que generan confianza y animan a pedir cita o información. NUNCA inventes precios, ofertas concretas ni promesas médicas. Devuelve SOLO el texto de la publicación, sin comillas ni explicaciones.`
  const prompt = mejorar && (tema || '').trim()
    ? `Mejora y reescribe este texto de una publicación para que sea más atractivo, con mejor gancho al inicio y una llamada a la acción clara, manteniendo el mismo mensaje. Devuelve solo el texto mejorado.
Texto original: "${String(tema).trim()}"
Red y estilo: ${estilo}
Tono: ${tono || 'cercano y profesional'}. Máximo unas 4 líneas.`
    : `Escribe el texto para una publicación sobre: "${(tema || '').trim() || 'salud dental, cuidar la sonrisa y pedir una revisión'}".
Red y estilo: ${estilo}
Tono: ${tono || 'cercano y profesional'}.
Incluye una llamada a la acción para pedir cita o información. Máximo unas 4 líneas.`

  try {
    const caption = await gemini(system, prompt)
    if (!caption) return NextResponse.json({ error: 'La IA no devolvió texto. Inténtalo de nuevo.' }, { status: 502 })
    return NextResponse.json({ caption })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Error al generar el texto' }, { status: 502 })
  }
}
