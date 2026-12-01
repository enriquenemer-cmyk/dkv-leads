// Tarea programada de Netlify: sustituye al cron de vercel.json.
// Cada día a las 8:00 (UTC) llama a /api/cron-publish, que publica las piezas
// de contenido programadas cuya fecha ya pasó. Si CRON_SECRET está definido,
// se envía como en Vercel (Authorization: Bearer <CRON_SECRET>).
export default async () => {
  const base = process.env.URL || process.env.NEXT_PUBLIC_SITE_URL || 'https://ergopymes.com'
  const headers = process.env.CRON_SECRET ? { Authorization: `Bearer ${process.env.CRON_SECRET}` } : {}
  try {
    const res = await fetch(`${base}/api/cron-publish`, { headers })
    console.log('[cron-publish]', res.status, (await res.text()).slice(0, 500))
  } catch (e) {
    console.error('[cron-publish] error', e)
  }
}

export const config = { schedule: '0 8 * * *' }
