// ============================================================
//  THEME — FUENTE CANÓNICA DE TOKENS DE DISEÑO
//  Este archivo es la ÚNICA fuente de verdad para colores, cifras
//  de marca y datos de contacto usados en toda la web.
//
//  Regla: cualquier color/cifra/contacto que se repita en la UI debe
//  salir de aquí (no hardcodear en componentes). De momento SOLO se
//  define; la migración de otros archivos para importarlo se hará
//  en un paso posterior.
// ============================================================

// --- Paleta de marca ---
export const COLORS = {
  primary: '#0F7A63',
  primaryDeep: '#0a5b49',
  primaryDark: '#095751',
  lime: '#98A92A',
  danger: '#DD3636',
  ink: '#16201d',
  muted: '#6b7a76',
  line: '#e6eae8',
  bg: '#f0f4f1',
} as const

// ============================================================
//  PANEL INTERNO — tokens de la interfaz de asesores
// ============================================================

/** Grises y superficies del panel. Nombres por función, no por color. */
export const UI = {
  brand: '#0F7A63',        // verde DKV, acción principal
  ink: '#16201d',          // texto principal
  inkSoft: '#48574f',      // texto secundario
  muted: '#6b7a76',        // etiquetas
  faint: '#9aaba5',        // texto de apoyo
  ghost: '#c8d4ce',        // texto deshabilitado / vacíos
  line: '#e2e8e4',         // bordes de controles
  lineSoft: '#edf1ef',     // bordes de tarjetas
  surface: '#fff',         // fondo de tarjeta
  surfaceAlt: '#f8fbf9',   // fondo de campos y cabeceras
  surfaceSunken: '#f0f4f1',// fondo hundido / iconos
} as const

/** Pares (texto, fondo) para estados. Úsalos en insignias y avisos. */
export const TONOS = {
  exito:   { color: '#0F7A63', bg: '#e3f1ec' },
  aviso:   { color: '#a8741a', bg: '#f8efd9' },
  peligro: { color: '#c23a22', bg: '#fef0ed' },
  info:    { color: '#2b6fb0', bg: '#eaf3ff' },
} as const

/**
 * Tarjeta estándar del panel. Se repetía copiada en 8 páginas.
 * Para variar algo:  style={{ ...card, padding: 22 }}
 */
export const card = {
  background: UI.surface,
  borderRadius: 18,
  border: `1px solid ${UI.lineSoft}`,
  padding: '24px',
  boxShadow: '0 1px 2px rgba(16,32,29,0.04), 0 10px 30px -20px rgba(16,32,29,0.18)',
  animation: 'dkCardIn .44s cubic-bezier(.22,.61,.36,1) both',
} as const

// --- Cifras de confianza / prueba social ---
export const CIFRAS = {
  asegurados: '+2 millones de asegurados en España',
  especialistas: '+51.000 especialistas',
  experiencia: '50 años de experiencia',
  google: '4,8 / 5 en Google',
  respuesta: 'respuesta en menos de 24 h',
} as const

// --- Datos de contacto ---
export const CONTACTO = {
  telefono: '699 66 96 03',
  telefonoLink: '+34699669603',
  whatsapp: '34699669603',
} as const
