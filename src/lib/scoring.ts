import { Lead, fuenteOrigen } from '@/lib/supabase'
import { limpiarInteres } from '@/lib/interes'
import { geoDeLead } from '@/lib/provincia'

// Puntuación de calidad de un lead (0-100). Sirve para que el asesor
// ataque primero al lead con más probabilidad de cerrar y para detectar
// leads que llevan demasiado tiempo sin contactar.
//
// Se calcula solo con datos que ya tenemos: NO requiere columnas nuevas.

export type Nivel = 'cliente' | 'alta' | 'media' | 'baja'

export interface Score {
  score: number          // 0-100
  nivel: Nivel
  motivos: string[]      // por qué tiene esa puntuación (para el asesor)
  diasSinContacto: number
  contactado: boolean    // ¿se ha trabajado ya? (tiene notas)
  seguimiento: null | { tipo: 'nuevo' | 'atrasado'; dias: number; texto: string }
}

const DIA_MS = 1000 * 60 * 60 * 24

function diasDesde(iso: string): number {
  const t = new Date(iso).getTime()
  if (isNaN(t)) return 0
  return Math.floor((Date.now() - t) / DIA_MS)
}

/** Fecha del último contacto real con el lead: la nota más reciente, si la hay. */
function ultimoContacto(lead: Lead): string | null {
  if (lead.notas && lead.notas.length > 0) {
    // notas se guardan con la más reciente primero, pero no lo damos por hecho
    const ordenadas = [...lead.notas].sort((a, b) => new Date(b.when).getTime() - new Date(a.when).getTime())
    return ordenadas[0]?.when ?? null
  }
  return null
}

export function scoreLead(lead: Lead): Score {
  const contactado = !!(lead.notas && lead.notas.length > 0)
  const ref = ultimoContacto(lead) ?? lead.created_at
  const diasSinContacto = diasDesde(ref)
  const diasDesdeAlta = diasDesde(lead.created_at)
  const motivos: string[] = []

  // --- Cliente: ya convertido, no se puntúa como oportunidad abierta ---
  if (lead.tag === 'cliente') {
    return {
      score: 100,
      nivel: 'cliente',
      motivos: ['Ya es cliente'],
      diasSinContacto,
      contactado,
      seguimiento: null,
    }
  }

  let score = 0

  // 1) Temperatura (lo que más pesa)
  if (lead.tag === 'caliente') { score += 45; motivos.push('Lead caliente') }
  else if (lead.tag === 'tibio') { score += 28; motivos.push('Lead tibio') }
  else { score += 12 } // frío

  // 2) Contactabilidad
  if (lead.telefono) { score += 15; motivos.push('Tiene teléfono') }
  if (lead.email) score += 6

  // 3) Intención según el canal de origen
  const origen = fuenteOrigen(lead.fuente)
  if (origen === 'web-dkv' || origen === 'formulario') { score += 12; motivos.push('Rellenó el formulario web') }
  else if (origen === 'chatbot') { score += 9; motivos.push('Conversó con el chatbot') }
  else if (origen === 'tests') { score += 7; motivos.push('Hizo un test de salud') }
  else if (origen === 'instagram' || origen === 'meta') { score += 5 }
  else score += 2

  // 4) Información conocida (más datos = más fácil de cerrar y segmentar)
  if (limpiarInteres(lead.interes)) { score += 8; motivos.push('Interés identificado') }
  if (geoDeLead(lead).provincia) score += 6

  // 5) Frescura del lead
  if (diasDesdeAlta <= 1) { score += 10; motivos.push('Recién llegado') }
  else if (diasDesdeAlta <= 7) score += 5

  // 6) Trabajo previo
  if (contactado) { score += 5; motivos.push('Ya contactado') }
  if (lead.recordatorio) { score += 3; motivos.push('Con recordatorio activo') }

  // 7) Penalización por enfriamiento: sin contactar y pasando el tiempo
  if (!contactado && diasSinContacto >= 7) { score -= 12; motivos.push('Enfriándose: sin contactar +7 días') }
  else if (!contactado && diasSinContacto >= 3) { score -= 6 }

  score = Math.max(0, Math.min(100, Math.round(score)))

  const nivel: Nivel = score >= 70 ? 'alta' : score >= 45 ? 'media' : 'baja'

  // --- Señal de seguimiento accionable ---
  let seguimiento: Score['seguimiento'] = null
  if (!contactado && diasDesdeAlta <= 1) {
    seguimiento = { tipo: 'nuevo', dias: diasDesdeAlta, texto: 'Nuevo · sin contactar' }
  } else if (!contactado && diasSinContacto >= 2) {
    seguimiento = { tipo: 'atrasado', dias: diasSinContacto, texto: `Sin contactar hace ${diasSinContacto} días` }
  } else if (contactado && lead.tag !== 'frio' && diasSinContacto >= 5) {
    seguimiento = { tipo: 'atrasado', dias: diasSinContacto, texto: `Sin seguimiento hace ${diasSinContacto} días` }
  }

  return { score, nivel, motivos, diasSinContacto, contactado, seguimiento }
}

export const NIVEL_STYLE: Record<Nivel, { color: string; bg: string; label: string }> = {
  cliente: { color: '#0F7A63', bg: '#e3f1ec', label: 'Cliente' },
  alta:    { color: '#c23a22', bg: '#fef0ed', label: 'Prioridad alta' },
  media:   { color: '#a8741a', bg: '#f8efd9', label: 'Prioridad media' },
  baja:    { color: '#2b6fb0', bg: '#eaf3ff', label: 'Prioridad baja' },
}
