import { supabase } from '@/lib/supabase'

// ============================================================
// guardarLead — captación de leads a prueba de fallos.
//
// Los formularios de pacientes NO deben perder ni un solo envío.
// Estrategia en cascada:
//   1) POST a /api/lead (servidor, service_role, con reintentos).
//   2) Si el endpoint no responde (p.ej. sin conexión al servidor),
//      inserta directo en Supabase desde el navegador (como antes).
// Solo devuelve error si fallan TODAS las vías.
// ============================================================

export type LeadInput = {
  nombre: string
  telefono?: string | null
  email?: string | null
  interes?: string | null
  fuente: string
  tag?: 'caliente' | 'tibio' | 'frio' | 'cliente'
}

export type GuardarLeadResult = { ok: true; id: string | null } | { ok: false; error: string }

async function postApi(lead: LeadInput): Promise<GuardarLeadResult | null> {
  // Reintenta el endpoint ante cortes de red del cliente.
  for (let intento = 1; intento <= 2; intento++) {
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
        // no queremos que el navegador cancele el envío al cambiar de página
        keepalive: true,
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data?.ok) return { ok: true, id: data.id ?? null }
      // Error 4xx (validación): no tiene sentido reintentar ni caer al fallback.
      if (res.status >= 400 && res.status < 500) {
        return { ok: false, error: data?.error || 'Datos inválidos' }
      }
      // 5xx: reintentamos una vez más y, si no, caemos al fallback directo.
    } catch {
      // red caída hacia el endpoint: probamos de nuevo y luego el fallback
    }
    if (intento < 2) await new Promise((r) => setTimeout(r, 300))
  }
  return null // señal de "usa el fallback directo"
}

async function insertDirecto(lead: LeadInput): Promise<GuardarLeadResult> {
  const { data, error } = await supabase
    .from('leads')
    .insert({
      nombre: lead.nombre.trim(),
      telefono: (lead.telefono ?? '').trim() || null,
      email: (lead.email ?? '').trim() || null,
      interes: (lead.interes ?? '').trim() || null,
      fuente: lead.fuente,
      tag: lead.tag ?? 'frio',
    })
    .select('id')
    .single()
  if (error) return { ok: false, error: error.message }
  return { ok: true, id: data?.id ?? null }
}

export async function guardarLead(lead: LeadInput): Promise<GuardarLeadResult> {
  const viaApi = await postApi(lead)
  if (viaApi) return viaApi // éxito o error de validación definitivo
  // El endpoint no respondió: usamos la inserción directa como respaldo.
  return insertDirecto(lead)
}
