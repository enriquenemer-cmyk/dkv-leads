'use client'
import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export type WebConfig = {
  telefono: string
  whatsapp_texto: string
  email: string
  hero_titulo: string | null
  hero_subtitulo: string | null
  color_primario: string | null   // verde principal de la web
  color_acento: string | null     // verde lima / acento
  promo_activa: boolean           // mostrar el banner de promoción
  promo_texto: string | null      // texto del banner de promoción
  precios: Record<string, string> | null // precios de los seguros (nombre → "39€/mes")
  seguros: Record<string, SeguroOverride> | null // info editable por seguro (clave = slug)
  hero_imagen: string | null      // foto de fondo de la portada
  titulares: Record<string, string> | null // titulares de las secciones (clave → texto)
}

// Titulares de las secciones de la portada (con su texto original por defecto).
export const TITULARES_DEFAULT: { key: string; texto: string }[] = [
  { key: 'porque',   texto: '¿Por qué elegir un seguro médico con DKV?' },
  { key: 'cuanto',   texto: '¿Cuánto te costaría a ti?' },
  { key: 'calcula',  texto: 'Calcula el precio de tu seguro médico' },
  { key: 'cuadro',   texto: 'Consulta el cuadro médico de tu zona' },
  { key: 'pensados', texto: 'Seguros médicos pensados para ti' },
  { key: 'copago',   texto: '¿Con copago o sin copago?' },
  { key: 'otros',    texto: 'Otros seguros para cuidar lo que importa' },
  { key: 'persona',  texto: 'Detrás de esta web hay una persona' },
  { key: 'yatienes', texto: '¿Ya tienes un seguro de salud?' },
  { key: 'medicos',  texto: 'Médicos, centros y espacios de salud propios' },
  { key: 'cifras',   texto: 'DKV en cifras' },
  { key: 'contigo',  texto: 'Tu seguro siempre contigo' },
  { key: 'aprende',  texto: 'Aprende a cuidarte mejor' },
  { key: 'dudas',    texto: 'Resolvemos tus dudas' },
  { key: 'ayuda',    texto: '¿Necesitas ayuda?' },
]

// Campos editables de un seguro (los que no se ponen conservan lo de la web).
export type SeguroOverride = {
  title?: string
  tagline?: string
  desc?: string
  coverage?: string[]
  idealFor?: string
  promo?: string
  img?: string
}

// Precios por defecto de la web (los que el usuario puede sobrescribir).
export const PRECIOS_DEFAULT: Record<string, string> = {
  'Seguros sin copago': '39€/mes',
  'Seguros con copago': '24€/mes',
  'Seguros de cuadro médico': '29€/mes',
  'Seguros con reembolso': '55€/mes',
  'Seguro DKV Salud': '42€/mes',
  'DKV Famedic': '25,50€/mes',
  'Seguros dentales': '9€/mes',
  'Seguros de decesos': '12€/mes',
  'Seguros de vida': '8€/mes',
  'Seguros de hogar': '14€/mes',
  'Salud para autónomos': '34€/mes',
  'Seguro de baja laboral': '19€/mes',
  'Seguro de accidentes': '11€/mes',
  'Salud para colectivos': '28€/mes',
}

// Valores por defecto = lo que había escrito en la web (fallback si aún no hay fila).
export const WEB_DEFAULT: WebConfig = {
  telefono: '699 66 96 03',
  whatsapp_texto: 'Hola, quiero información sobre un seguro DKV',
  email: '',
  hero_titulo: null,
  hero_subtitulo: null,
  color_primario: null,
  color_acento: null,
  promo_activa: false,
  promo_texto: null,
  precios: null,
  seguros: null,
  hero_imagen: null,
  titulares: null,
}

// Colores originales de la web (por si el usuario no personaliza).
export const COLOR_DEFAULT = { primario: '#095751', acento: '#98A92A' }

/** Devuelve el CSS `:root{…}` con los colores de marca, solo si se han personalizado. */
export function cssColores(cfg: WebConfig): string {
  if (!cfg.color_primario && !cfg.color_acento) return ''
  const p = cfg.color_primario || COLOR_DEFAULT.primario
  const a = cfg.color_acento || COLOR_DEFAULT.acento
  return `:root{`
    + `--c-teal:${p};`
    + `--c-tealdeep:color-mix(in srgb, ${p} 74%, #000);`
    + `--c-tealsoft:color-mix(in srgb, ${p} 86%, #fff);`
    + `--c-lime:${a};`
    + `--c-limedark:color-mix(in srgb, ${a} 78%, #000);`
    + `}`
}

/** Teléfono en formato enlace: "tel:699669603" */
export const telLink = (t: string) => 'tel:' + (t || '').replace(/\D/g, '')

/** Enlace de WhatsApp con el número (prefijo 34) y el texto configurable. */
export const waHref = (t: string, texto: string) =>
  `https://wa.me/34${(t || '').replace(/\D/g, '')}?text=${encodeURIComponent(texto || '')}`

/** Hook que lee la configuración de la web (con valores por defecto mientras carga). */
export function useWebConfig(): WebConfig {
  const [cfg, setCfg] = useState<WebConfig>(WEB_DEFAULT)
  useEffect(() => {
    supabase.from('web_config').select('*').eq('id', 1).single().then(({ data }) => {
      if (data) setCfg({ ...WEB_DEFAULT, ...(data as Partial<WebConfig>) })
    })
  }, [])
  return cfg
}
