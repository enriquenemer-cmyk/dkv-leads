'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { IgIcon } from '@/components/IgIcon'
import {
  Upload, Plus, Loader2, AlertTriangle, Check, Copy, ExternalLink, Trash2,
  Download, X, CalendarDays, Send, CheckCircle2, Search, LayoutGrid,
  ChevronLeft, ChevronRight, CalendarPlus, Sparkles, Eye, Pencil, MessageSquare,
  ListChecks, Clock, Wallet, List, Printer, Wand2, BarChart3,
  Image as ImageIcon, GalleryHorizontalEnd, History, Clapperboard, Video,
  Lightbulb, PencilLine, Rocket, ThumbsUp, ThumbsDown, Tag, Star, ArrowLeftRight,
  Megaphone, FileText, Euro, CalendarClock,
  Heart, MessageCircle, Bookmark, MoreHorizontal, Play, TrendingUp, Activity,
  Hash, RotateCcw, Music, Moon, Sun, Bell, Target, PartyPopper,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SETUP_SQL } from './setup-sql'
import { esEditor } from './permisos'

// ============================ Redes ============================
type RedKey = 'instagram' | 'tiktok' | 'linkedin'

const IG_GRADIENT = 'linear-gradient(135deg, #833AB4 0%, #C13584 40%, #E1306C 65%, #FD1D1D 85%, #F77737 100%)'

function TikTokIcon({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden>
      <path d="M16.5 3c.3 2 1.5 3.6 3.5 4v2.6c-1.3 0-2.5-.3-3.6-.9v5.6a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v2.7a3 3 0 1 0 2.1 2.9V3h2.8z" />
    </svg>
  )
}
function LinkedInIcon({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden>
      <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5zM3 9h4v12H3V9zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.76-2.05C20.5 8.65 21 11 21 14.1V21h-4v-6.1c0-1.45-.03-3.3-2-3.3-2 0-2.3 1.57-2.3 3.2V21H9V9z" />
    </svg>
  )
}

interface RedCfg {
  key: RedKey; label: string; color: string; bg: string; ink: string
  Icon: (p: { size?: number; color?: string }) => React.ReactElement
  gradient: string
}
const REDES: Record<RedKey, RedCfg> = {
  instagram: { key: 'instagram', label: 'Instagram', color: '#C13584', bg: '#fdeef6', ink: '#a01e63', Icon: IgIcon, gradient: IG_GRADIENT },
  tiktok:    { key: 'tiktok',    label: 'TikTok',    color: '#111',    bg: '#eef0f2', ink: '#111',    Icon: TikTokIcon, gradient: 'linear-gradient(135deg,#010101,#69C9D0)' },
  linkedin:  { key: 'linkedin',  label: 'LinkedIn',  color: '#0a66c2', bg: '#e8f1fb', ink: '#065093', Icon: LinkedInIcon, gradient: 'linear-gradient(135deg,#0a66c2,#004182)' },
}
const RED_ORDER: RedKey[] = ['instagram', 'tiktok', 'linkedin']

// ============================ Formatos por red ============================
interface FmtCfg { key: string; label: string; Icon: LucideIcon }
const FORMATOS: Record<string, FmtCfg> = {
  foto:     { key: 'foto',     label: 'Foto',     Icon: ImageIcon },
  carrusel: { key: 'carrusel', label: 'Carrusel', Icon: GalleryHorizontalEnd },
  historia: { key: 'historia', label: 'Historia', Icon: History },
  reel:     { key: 'reel',     label: 'Reel',     Icon: Clapperboard },
  video:    { key: 'video',    label: 'Video',    Icon: Video },
}
const FORMATOS_POR_RED: Record<RedKey, string[]> = {
  instagram: ['foto', 'carrusel', 'historia', 'reel'],
  tiktok:    ['carrusel', 'video', 'historia'],
  linkedin:  ['foto', 'video'],
}
const fmtCfg = (k: string | null) => (k ? FORMATOS[k] || null : null)

// ============================ Estados de progreso ============================
interface EstCfg { key: string; label: string; Icon: LucideIcon; color: string; bg: string }
const ESTADOS: EstCfg[] = [
  { key: 'idea',       label: 'Idea',       Icon: Lightbulb,     color: '#8b5cf6', bg: '#f1ebff' },
  { key: 'haciendose', label: 'Haciéndose', Icon: PencilLine,    color: '#d97706', bg: '#fff4e0' },
  { key: 'listo',      label: 'Listo',      Icon: CheckCircle2,  color: '#0a7c4a', bg: '#e4f6ec' },
  { key: 'publicado',  label: 'Publicado',  Icon: Rocket,        color: '#2563eb', bg: '#e8f0fe' },
]
const estCfg = (k: string | null) => ESTADOS.find((e) => e.key === k) || ESTADOS[0]

// ============================ Aprobación del jefe ============================
type Reac = 'like' | 'cambios' | 'dislike'
interface AprCfg { key: Reac; label: string; Icon: LucideIcon; color: string; bg: string }
const APROB: AprCfg[] = [
  { key: 'like',    label: 'Aprobada',     Icon: ThumbsUp,   color: '#0a7c4a', bg: '#e4f6ec' },
  { key: 'cambios', label: 'Pide cambios', Icon: PencilLine, color: '#d97706', bg: '#fff4e0' },
  { key: 'dislike', label: 'Rechazada',    Icon: ThumbsDown, color: '#c0392b', bg: '#fdeaea' },
]
const aprCfg = (k: string | null) => APROB.find((a) => a.key === k) || null

// ============================ Categorías ============================
interface CatCfg { key: string; label: string; Icon: LucideIcon; color: string; bg: string }
const CATEGORIAS: CatCfg[] = [
  { key: 'promocion',     label: 'Promoción',     Icon: Tag,           color: '#c2410c', bg: '#fff1e8' },
  { key: 'consejo',       label: 'Consejo',       Icon: Lightbulb,     color: '#0a7c66', bg: '#e6f6f1' },
  { key: 'testimonial',   label: 'Testimonial',   Icon: Star,          color: '#a16207', bg: '#fff7e0' },
  { key: 'antes-despues', label: 'Antes/Después', Icon: ArrowLeftRight, color: '#7c3aed', bg: '#f1ebff' },
  { key: 'novedad',       label: 'Novedad',       Icon: Megaphone,     color: '#2563eb', bg: '#e8f0fe' },
  { key: 'evento',        label: 'Evento',        Icon: CalendarDays,  color: '#be185d', bg: '#fce8f1' },
  { key: 'otro',          label: 'Otro',          Icon: FileText,      color: '#6d6980', bg: '#f0eef6' },
]
const catCfg = (k: string | null) => CATEGORIAS.find((c) => c.key === k) || null

// ============================ Días señalados de salud ============================
// Fechas clave para inspirar contenido de una clínica de salud/DKV. md = 'MM-DD'.
interface Efemeride { md: string; label: string; idea: string; cat: string }
const DIAS_SALUD: Efemeride[] = [
  { md: '01-01', label: 'Año nuevo, propósitos de salud', idea: 'Empieza el año cuidándote: revisión y hábitos saludables', cat: 'consejo' },
  { md: '02-04', label: 'Día Mundial contra el Cáncer', idea: 'La prevención salva vidas: la importancia de las revisiones', cat: 'consejo' },
  { md: '02-14', label: 'San Valentín', idea: 'Cuida a quien quieres: un seguro de salud también es querer', cat: 'promocion' },
  { md: '03-08', label: 'Día de la Mujer', idea: 'Salud femenina: revisiones que no deberías posponer', cat: 'consejo' },
  { md: '03-20', label: 'Día Mundial de la Salud Bucodental', idea: 'Tu sonrisa importa: revisión dental y prevención', cat: 'consejo' },
  { md: '04-06', label: 'Día Mundial de la Actividad Física', idea: 'Moverte es cuidarte: pequeños hábitos, gran diferencia', cat: 'consejo' },
  { md: '04-07', label: 'Día Mundial de la Salud', idea: 'Tu salud es lo primero: por qué anticiparse importa', cat: 'consejo' },
  { md: '05-04', label: 'Día de la Madre', idea: 'Regálale tranquilidad: cuida la salud de quien te cuidó', cat: 'promocion' },
  { md: '05-31', label: 'Día Mundial sin Tabaco', idea: 'Dejar de fumar es el mejor regalo para tu salud', cat: 'consejo' },
  { md: '06-14', label: 'Día del Donante de Sangre', idea: 'Donar sangre salva vidas: por qué deberías hacerlo', cat: 'consejo' },
  { md: '06-21', label: 'Empieza el verano', idea: 'Protege tu salud en vacaciones: consejos para el verano', cat: 'consejo' },
  { md: '09-01', label: 'Vuelta al cole', idea: 'Vuelta a la rutina: chequeo de salud para toda la familia', cat: 'promocion' },
  { md: '09-29', label: 'Día Mundial del Corazón', idea: 'Cuida tu corazón: hábitos y revisiones que lo protegen', cat: 'consejo' },
  { md: '10-01', label: 'Día de las Personas Mayores', idea: 'Cuidar a los nuestros: salud y tranquilidad a cualquier edad', cat: 'consejo' },
  { md: '10-10', label: 'Día de la Salud Mental', idea: 'Tu bienestar emocional también es salud', cat: 'consejo' },
  { md: '10-19', label: 'Día contra el Cáncer de Mama', idea: 'Prevención y autoexploración: la detección precoz importa', cat: 'consejo' },
  { md: '11-14', label: 'Día Mundial de la Diabetes', idea: 'Diabetes: prevención, control y hábitos saludables', cat: 'consejo' },
  { md: '11-19', label: 'Día del Hombre', idea: 'Salud masculina: las revisiones que ellos suelen dejar pasar', cat: 'consejo' },
  { md: '12-01', label: 'Comienza diciembre', idea: 'Cierra el año cuidándote: revisa tu cobertura para el próximo', cat: 'promocion' },
  { md: '12-20', label: 'Fiestas navideñas', idea: 'Disfruta las fiestas sin descuidar tu salud: consejos', cat: 'consejo' },
]
// Mejores horas para publicar por red (recomendación general de engagement).
const HORAS_SUGERIDAS: Record<string, string[]> = {
  instagram: ['11:00', '14:00', '19:00'],
  tiktok: ['12:00', '18:00', '21:00'],
  linkedin: ['08:00', '12:00', '17:00'],
}
// Próximas efemérides desde hoy (dentro de los próximos `dias` días).
function proximosDiasSalud(hoyKey: string, dias = 75): { e: Efemeride; fechaKey: string }[] {
  if (!hoyKey) return []
  const hoy = new Date(hoyKey + 'T12:00'); const y = hoy.getFullYear()
  const out: { e: Efemeride; fechaKey: string; d: Date }[] = []
  for (const e of DIAS_SALUD) {
    const [mm, dd] = e.md.split('-').map(Number)
    let f = new Date(y, mm - 1, dd, 12)
    if (f < hoy) f = new Date(y + 1, mm - 1, dd, 12) // el del año que viene si ya pasó
    out.push({ e, fechaKey: dayKey(f), d: f })
  }
  const limite = new Date(hoy); limite.setDate(limite.getDate() + dias)
  return out.filter((x) => x.d <= limite).sort((a, b) => a.d.getTime() - b.d.getTime()).map(({ e, fechaKey }) => ({ e, fechaKey }))
}

// ============================ Métricas reales (a mano) ============================
const METRICAS: { key: string; label: string; Icon: LucideIcon }[] = [
  { key: 'alcance',         label: 'Alcance',         Icon: TrendingUp },
  { key: 'visualizaciones', label: 'Visualizaciones', Icon: Play },
  { key: 'likes',           label: 'Me gusta',        Icon: Heart },
  { key: 'comentarios',     label: 'Comentarios',     Icon: MessageCircle },
  { key: 'guardados',       label: 'Guardados',       Icon: Bookmark },
  { key: 'compartidos',     label: 'Compartidos',     Icon: Send },
]
const fmtNum = (n: number) => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.0', '') + 'k' : String(n)

// ============================ Tipos ============================
interface Pending { id: string; src: string; blob: Blob }
interface Comentario { autor: string; texto: string; fecha: string; img?: number | null }
interface ChkItem { id: string; texto: string; hecho: boolean }
interface ImgItem { url: string; path: string | null; thumb: string | null }
interface Row {
  id: string; created_at: string; autor: string | null
  titulo: string | null; nota: string | null; categoria: string | null; campania: string | null; tema: string | null; guion: string[]
  red: RedKey | null; formato: string | null
  reaccion: Reac | null; presupuesto: number | null; dias: number | null
  estado: string; comentarios: Comentario[]; checklist: ChkItem[]; enlaces: string | null
  images: ImgItem[]; metricas: Record<string, number>; responsable: string | null; pagada: boolean
  historial: HistItem[]
  fecha: string | null; img_url: string | null; img_path: string | null; thumb: string | null
  borrado_at?: string | null
}
interface HistItem { autor: string; accion: string; fecha: string }
interface BibItem { id: string; tipo: string; nombre: string; contenido: Record<string, unknown>; autor: string | null }

// ============================ Utilidades fecha ============================
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
const p2 = (n: number) => String(n).padStart(2, '0')
function dayKey(d: Date): string { return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}` }
function isoDayKey(iso: string): string { return dayKey(new Date(iso)) }
function isoMes(iso: string): string { const d = new Date(iso); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}` }
function nowLocal(): string { const d = new Date(); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}` }
function dayNoon(k: string): string { return `${k}T12:00` }
function isoToLocal(iso: string): string { const d = new Date(iso); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}` }
const localToIso = (v: string): string => (v ? new Date(v).toISOString() : new Date().toISOString())
function fmtFechaLarga(iso: string): string {
  return new Date(iso).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}
function fmtHora(iso: string): string { return new Date(iso).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) }
function rangoFechas(iso: string, dias: number): string {
  const a = new Date(iso); const b = new Date(a.getFullYear(), a.getMonth(), a.getDate() + Math.max(1, dias) - 1)
  const fa = a.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
  const fb = b.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
  return `${fa} → ${fb}`
}
function fmtFechaCorta(iso: string): string { return new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }) }
function fmtRel(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime(); const min = Math.floor(diff / 60000)
  if (min < 1) return 'ahora'; if (min < 60) return `hace ${min} min`
  const h = Math.floor(min / 60); if (h < 24) return `hace ${h} h`
  return new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
}
function mesEtiqueta(y: number, m: number): string {
  const s = new Date(y, m, 1).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })
  return s.charAt(0).toUpperCase() + s.slice(1)
}
const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
function weekDays(refKey: string): Date[] {
  const [Y, M, D] = refKey.split('-').map(Number)
  const base = new Date(Y, M - 1, D)
  const dow = (base.getDay() + 6) % 7
  const mon = new Date(Y, M - 1, D - dow)
  return Array.from({ length: 7 }, (_, i) => new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i))
}
function rangoSemana(refKey: string): string {
  if (!refKey) return ''
  const ds = weekDays(refKey); const a = ds[0], b = ds[6]
  const fa = a.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
  const fb = b.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
  return `${fa} – ${fb}`
}
function buildWeeks(y: number, m: number): Date[][] {
  const first = new Date(y, m, 1)
  const startDow = (first.getDay() + 6) % 7
  const weeks: Date[][] = []
  const cur = new Date(y, m, 1 - startDow)
  for (let w = 0; w < 6; w++) {
    const days: Date[] = []
    for (let d = 0; d < 7; d++) { days.push(new Date(cur)); cur.setDate(cur.getDate() + 1) }
    weeks.push(days)
  }
  return weeks
}

function makeThumb(blob: Blob, max = 320): Promise<string> {
  return new Promise((res) => {
    const img = new Image()
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height))
      const w = Math.round(img.width * scale), h = Math.round(img.height * scale)
      const c = document.createElement('canvas'); c.width = w; c.height = h
      c.getContext('2d')!.drawImage(img, 0, 0, w, h)
      res(c.toDataURL('image/jpeg', 0.72)); URL.revokeObjectURL(img.src)
    }
    img.onerror = () => res(''); img.src = URL.createObjectURL(blob)
  })
}
async function descargar(url: string, nombre: string) {
  try {
    const blob = await (await fetch(url)).blob()
    const u = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = u; a.download = nombre; a.click()
    setTimeout(() => URL.revokeObjectURL(u), 1500)
  } catch { /* noop */ }
}
const cortarMail = (e: string) => e.split('@')[0]

// Esqueletos de carga (placeholders animados en vez de un spinner)
function SkeletonGrid() {
  return <div className="repo-grid">{Array.from({ length: 8 }).map((_, i) => (
    <div key={i} className="sk-card"><div className="sk sk-img" /><div className="sk-pad"><div className="sk sk-line" /><div className="sk sk-line sm" /></div></div>
  ))}</div>
}
function SkeletonList() {
  return <div className="sk-list">{Array.from({ length: 5 }).map((_, i) => (
    <div key={i} className="sk-row"><div className="sk sk-av" /><div className="sk-rowtx"><div className="sk sk-line" /><div className="sk sk-line sm" /></div></div>
  ))}</div>
}

// ============================ Vista previa (mockup realista) ============================
const PV_USER = 'dkvespaciodesalud'
// Foto de perfil real (DKV Espacio de salud) usada en todos los mockups y en la parrilla.
const PV_AVATAR = '/logo-cuadrado.png'
const avatarStyle: React.CSSProperties = { backgroundImage: `url("${PV_AVATAR}")`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundColor: '#f0eee6' }
// Caras para los "me gusta" (rostros reales del banco de imágenes).
const PV_FACES = ['/images/avatar-mujer-1.jpg', '/images/avatar-hombre-1.jpg', '/images/avatar-mujer-2.jpg']
// Insignia de verificado (círculo azul con check), reutilizada en todos los mockups.
const VerifBadge = ({ size = 14 }: { size?: number }) => (
  <span className="pv-verif" style={{ width: size, height: size }}><Check size={Math.round(size * 0.62)} color="#fff" strokeWidth={4} /></span>
)
function PvAcciones({ dark = false }: { dark?: boolean }) {
  const c = dark ? '#fff' : '#262626'
  return (
    <div className="pv-actions">
      <span className="pv-acts"><Heart size={20} color={c} /><MessageCircle size={20} color={c} /><Send size={19} color={c} /></span>
      <Bookmark size={20} color={c} />
    </div>
  )
}
// Icono de WhatsApp (glifo simple de marca).
const WaIcon = ({ size = 15, color = 'currentColor' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true"><path d="M17.5 14.4c-.3-.15-1.7-.84-2-.94-.26-.1-.46-.15-.65.15-.19.29-.74.94-.9 1.13-.17.19-.33.22-.62.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.65-1.57-.9-2.15-.24-.57-.48-.49-.65-.5-.17-.01-.36-.01-.55-.01-.19 0-.51.07-.77.36-.26.29-1.01.99-1.01 2.42s1.04 2.8 1.18 3c.15.19 2.05 3.13 4.96 4.39.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.12.56-.08 1.7-.7 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.34zM12.05 21.5h-.01a9.4 9.4 0 01-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 01-1.44-5c0-5.18 4.22-9.4 9.41-9.4 2.51 0 4.87.98 6.65 2.76a9.34 9.34 0 012.75 6.65c0 5.19-4.22 9.41-9.4 9.41zm8-17.4A11.32 11.32 0 0012.05.75C5.8.75.72 5.83.72 12.08c0 1.99.52 3.94 1.51 5.66L.63 23.25l5.65-1.48a11.3 11.3 0 005.76 1.57h.01c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.32-8.01z"/></svg>
)
// Resalta #hashtags y @menciones en azul, como en las redes reales.
function conTags(text: string): React.ReactNode {
  if (!text) return null
  return text.split(/(\s+)/).map((tok, i) =>
    /^[#@][\p{L}\p{N}_]+/u.test(tok) ? <span key={i} className="pv-tag">{tok}</span> : <span key={i}>{tok}</span>
  )
}
const pvNum = (n: number) => n.toLocaleString('es-ES')
function Preview({ red, formato, titulo, nota, cover, metricas }: { red: RedKey | null; formato: string | null; titulo: string | null; nota: string | null; cover: string | null; metricas?: Record<string, number> }) {
  const rc = red ? REDES[red] : null
  const caption = (nota || titulo || '').trim()
  const vertical = red === 'tiktok' || formato === 'historia' || formato === 'reel'
  // Solo números REALES (los que se meten en "Métricas reales"). Sin métricas → no se muestra nada inventado.
  const m = metricas || {}
  const likes = m.likes || 0, coment = m.comentarios || 0, compart = m.compartidos || 0, guardados = m.guardados || 0, vis = m.visualizaciones || 0
  const Cover = ({ tall }: { tall?: boolean }) => cover
    ? <div className={'pv-coverwrap' + (tall ? ' tall' : '')}><div className="pv-cblur" style={{ backgroundImage: `url("${cover}")` }} /><img src={cover} alt="" /></div>
    : <div className={'pv-nocover' + (tall ? ' tall' : '')} style={{ background: rc?.gradient || '#6d6980' }}>{(() => { const F = formato ? FORMATOS[formato] : null; return F ? <F.Icon size={tall ? 54 : 40} color="rgba(255,255,255,.9)" /> : null })()}</div>

  if (vertical) {
    const conRail = red === 'tiktok' || formato === 'reel'
    return (
      <div className="pv pv-vert">
        <Cover tall />
        <div className="pv-vgrad top" />
        <div className="pv-vgrad bot" />
        {formato === 'historia' && <div className="pv-storybar"><i style={{ width: '46%' }} /></div>}
        <div className="pv-vtop">
          <span className="pv-av sm ring" style={avatarStyle} />
          <b>{PV_USER}</b>
          <span className="pv-verif"><Check size={9} color="#fff" strokeWidth={4} /></span>
        </div>
        {conRail && (
          <div className="pv-tside">
            <span className="pv-tprofile" style={avatarStyle}><i className="pv-follow"><Plus size={12} color="#fff" strokeWidth={3} /></i></span>
            <span className="pv-tact"><Heart size={30} color="#fff" fill="#fff" />{likes > 0 && <small>{pvNum(likes)}</small>}</span>
            <span className="pv-tact"><MessageCircle size={30} color="#fff" />{coment > 0 && <small>{pvNum(coment)}</small>}</span>
            <span className="pv-tact"><Bookmark size={28} color="#fff" />{guardados > 0 && <small>{pvNum(guardados)}</small>}</span>
            <span className="pv-tact"><Send size={27} color="#fff" /><small>Env.</small></span>
          </div>
        )}
        <div className="pv-vcap" style={conRail ? { right: 78 } : undefined}>
          <b>@{PV_USER}</b>
          {caption && <span>{conTags(caption)}</span>}
          {red === 'tiktok' && <div className="pv-music"><Music size={13} color="#fff" /> <span>Sonido original · {PV_USER}</span></div>}
        </div>
      </div>
    )
  }
  // Feed (Instagram / LinkedIn / foto / carrusel)
  const li = red === 'linkedin'
  return (
    <div className={'pv pv-feed' + (li ? ' li' : '')}>
      <div className="pv-head">
        <span className="pv-av" style={avatarStyle} />
        <div className="pv-hmeta">
          <b className="pv-hname">{li ? 'DKV Espacio de Salud' : PV_USER} <VerifBadge /></b>
          <small>{li ? 'Seguros de salud y bienestar' : 'Publicación'}</small>
        </div>
        {li ? <button className="pv-lifollow"><Plus size={13} strokeWidth={3} /> Seguir</button> : <MoreHorizontal size={18} color="#8a8f96" />}
      </div>
      {li && caption && (
        <div className="pv-litext">
          <div className="pv-litext-body">{conTags(caption)}</div>
          {caption.length > 110 && <span className="pv-vermas">…ver más</span>}
        </div>
      )}
      <Cover />
      {li && (likes > 0 || coment > 0 || compart > 0) && (
        <div className="pv-lireacts">
          {likes > 0 && <><span className="pv-lireax"><i className="rx like"><ThumbsUp size={9} color="#fff" fill="#fff" /></i><i className="rx cel"><PartyPopper size={9} color="#fff" /></i><i className="rx love"><Heart size={9} color="#fff" fill="#fff" /></i></span><span className="pv-lirn">{pvNum(likes)}</span></>}
          <span className="pv-lic">{[coment > 0 ? `${pvNum(coment)} comentarios` : null, compart > 0 ? `${pvNum(compart)} veces compartido` : null].filter(Boolean).join(' · ')}</span>
        </div>
      )}
      {!li ? <PvAcciones /> : (
        <div className="pv-liactions"><span><ThumbsUp size={16} /> Recomendar</span><span><MessageCircle size={16} /> Comentar</span><span><Send size={16} /> Enviar</span></div>
      )}
      {!li && (
        <div className="pv-caption">
          {likes > 0 && (
            <div className="pv-likes">
              <span className="pv-faces">{PV_FACES.map((f) => <span key={f} style={{ backgroundImage: `url("${f}")` }} />)}</span>
              <span><b>{pvNum(likes)} me gusta</b></span>
            </div>
          )}
          <div className="pv-captxt"><b>{PV_USER}</b> {conTags(caption)}</div>
          {caption.length > 80 && <span className="pv-vermas ig">… más</span>}
          {coment > 0 && <div className="pv-cmeta">Ver los {pvNum(coment)} comentarios</div>}
          {vis > 0 && <div className="pv-cmeta ago">{pvNum(vis)} visualizaciones</div>}
        </div>
      )}
    </div>
  )
}

// ============================ Componente ============================
export default function EstudioPage() {
  const [rows, setRows] = useState<Row[]>([])
  const [needsSetup, setNeedsSetup] = useState(false)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<string | null>(null)
  const [sqlCopied, setSqlCopied] = useState(false)
  const [view, setView] = useState<'calendario' | 'galeria' | 'lista' | 'informes' | 'parrilla'>('calendario')
  const [calMode, setCalMode] = useState<'mes' | 'semana'>('mes')
  const [dark, setDark] = useState(false)
  useEffect(() => { const d = localStorage.getItem('estudio-dark') === '1'; setDark(d) }, [])
  useEffect(() => {
    if (typeof document !== 'undefined') { if (dark) document.documentElement.setAttribute('data-estudio-dark', '1'); else document.documentElement.removeAttribute('data-estudio-dark') }
    return () => { if (typeof document !== 'undefined') document.documentElement.removeAttribute('data-estudio-dark') }
  }, [dark])
  const toggleDark = () => setDark((v) => { const n = !v; localStorage.setItem('estudio-dark', n ? '1' : '0'); return n })
  const [dropDay, setDropDay] = useState<string | null>(null)
  const [iaLoading, setIaLoading] = useState(false)
  const dragId = useRef<string | null>(null)
  const [puedeEditar, setPuedeEditar] = useState(false)
  const [miEmail, setMiEmail] = useState<string | null>(null)
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => { const e = data.user?.email ?? null; setMiEmail(e); setPuedeEditar(esEditor(e)) })
  }, [])

  const [cursor, setCursor] = useState<{ y: number; m: number } | null>(null)
  const [weekRef, setWeekRef] = useState<string>('')
  const [today, setToday] = useState<string>('')
  useEffect(() => { const d = new Date(); setCursor({ y: d.getFullYear(), m: d.getMonth() }); setWeekRef(dayKey(d)); setToday(dayKey(d)) }, [])
  const [presupuestos, setPresupuestos] = useState<Record<string, number>>({})
  const [metas, setMetas] = useState<Record<string, number>>({})
  const [presMesInput, setPresMesInput] = useState('')
  const [metaInput, setMetaInput] = useState('')
  const [confirmar, setConfirmar] = useState<null | { texto: string; onSi: () => void }>(null)
  const [papeleraOpen, setPapeleraOpen] = useState(false)
  const [papelera, setPapelera] = useState<Row[]>([])
  const [papCount, setPapCount] = useState(0)
  const [plantillas, setPlantillas] = useState<BibItem[]>([])
  const [hashSets, setHashSets] = useState<BibItem[]>([])
  const [menuHash, setMenuHash] = useState(false)
  const [quePasaOpen, setQuePasaOpen] = useState(false)
  const [presentar, setPresentar] = useState(false)
  const [presIdx, setPresIdx] = useState(0)
  const [masOpen, setMasOpen] = useState(false)
  const [notiOpen, setNotiOpen] = useState(false)
  const [notiSeen, setNotiSeen] = useState<string>('')
  useEffect(() => { setNotiSeen(localStorage.getItem('estudio-noti-seen') || '') }, [])
  const mesCursorKey = cursor ? `${cursor.y}-${p2(cursor.m + 1)}` : ''
  useEffect(() => { setPresMesInput(presupuestos[mesCursorKey] ? String(presupuestos[mesCursorKey]) : '') }, [mesCursorKey, presupuestos])
  useEffect(() => { setMetaInput(metas[mesCursorKey] ? String(metas[mesCursorKey]) : '') }, [mesCursorKey, metas])

  // Composer (crear / editar)
  const [openComposer, setOpenComposer] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [keptImgs, setKeptImgs] = useState<ImgItem[]>([])
  const [red, setRed] = useState<RedKey | null>(null)
  const [formato, setFormato] = useState<string>('')
  const [estado, setEstado] = useState('idea')
  const [fecha, setFecha] = useState(nowLocal())
  const [sinFecha, setSinFecha] = useState(false)
  const [titulo, setTitulo] = useState('')
  const [nota, setNota] = useState('')
  const [categoria, setCategoria] = useState('')
  const [campania, setCampania] = useState('')
  const [tema, setTema] = useState('')
  const [guion, setGuion] = useState<string[]>([])
  const [nuevaEscena, setNuevaEscena] = useState('')
  const [bibOpen, setBibOpen] = useState(false)
  const [enlaces, setEnlaces] = useState('')
  const [responsable, setResponsable] = useState('')
  const [pagada, setPagada] = useState(false)
  const [pagDias, setPagDias] = useState('')
  const [pending, setPending] = useState<Pending[]>([])
  const [saving, setSaving] = useState(false)
  const [fx, setFx] = useState<null | { red: RedKey; formato: string }>(null)

  // Detalle
  const [detail, setDetail] = useState<Row | null>(null)
  const [detImg, setDetImg] = useState(0)
  const [detMode, setDetMode] = useState<'preview' | 'imagen'>('preview')
  const [fbPres, setFbPres] = useState('')
  const [fbDias, setFbDias] = useState('')
  const [nuevoCom, setNuevoCom] = useState('')
  const [comImg, setComImg] = useState<number | null>(null)
  const [nuevoChk, setNuevoChk] = useState('')
  const [fbMet, setFbMet] = useState<Record<string, string>>({})
  useEffect(() => {
    if (detail) {
      setFbPres(detail.presupuesto != null ? String(detail.presupuesto) : '')
      setFbDias(detail.dias != null ? String(detail.dias) : '')
      setFbMet(Object.fromEntries(METRICAS.map((m) => [m.key, detail.metricas?.[m.key] != null ? String(detail.metricas[m.key]) : ''])))
      setNuevoCom(''); setNuevoChk(''); setDetImg(0); setDetMode('preview')
    }
  }, [detail])

  // Filtros galería
  const [filtroRed, setFiltroRed] = useState<'todas' | RedKey>('todas')
  const [filtroEstado, setFiltroEstado] = useState<'todos' | string>('todos')
  const [filtroCamp, setFiltroCamp] = useState('')
  const [soloPend, setSoloPend] = useState(false)
  const [busqueda, setBusqueda] = useState('')

  const toastT = useRef<ReturnType<typeof setTimeout> | null>(null)
  const showToast = useCallback((m: string) => {
    setToast(m); if (toastT.current) clearTimeout(toastT.current)
    toastT.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const supaRef = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace('https://', '').split('.')[0]
  const sqlUrl = supaRef ? `https://supabase.com/dashboard/project/${supaRef}/sql/new` : 'https://supabase.com/dashboard'
  const copiarSql = () => { navigator.clipboard?.writeText(SETUP_SQL); setSqlCopied(true); setTimeout(() => setSqlCopied(false), 2200) }

  // ---- Carga + tiempo real ----
  const fetchRows = useCallback(async () => {
    const { data, error } = await supabase.from('repositorio_contenido').select('*').is('borrado_at', null).order('fecha', { ascending: false })
    if (error) { setNeedsSetup(true); setLoading(false); return }
    setNeedsSetup(false)
    setRows((data || []).map((r: Row) => ({ ...r, comentarios: r.comentarios || [], checklist: r.checklist || [], images: r.images || [], metricas: r.metricas || {}, historial: r.historial || [], guion: r.guion || [], estado: r.estado || 'idea', pagada: !!r.pagada })) as Row[])
    setLoading(false)
  }, [])
  useEffect(() => {
    fetchRows()
    const ch = supabase.channel('repositorio_rt')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'repositorio_contenido' }, fetchRows)
      .subscribe()
    return () => { supabase.removeChannel(ch) }
  }, [fetchRows])

  const fetchPres = useCallback(async () => {
    const { data } = await supabase.from('estudio_presupuestos').select('mes, monto, meta_pub')
    if (data) {
      setPresupuestos(Object.fromEntries(data.map((r: { mes: string; monto: number }) => [r.mes, Number(r.monto)])))
      setMetas(Object.fromEntries((data as { mes: string; meta_pub: number | null }[]).filter((r) => r.meta_pub != null).map((r) => [r.mes, Number(r.meta_pub)])))
    }
  }, [])
  async function setMetaMes(mes: string, valor: string) {
    const meta = Math.max(0, parseInt(valor.replace(/\D/g, ''), 10) || 0)
    setMetas((p) => ({ ...p, [mes]: meta }))
    await supabase.from('estudio_presupuestos').upsert({ mes, meta_pub: meta, updated_at: new Date().toISOString() })
  }
  useEffect(() => {
    fetchPres()
    const ch = supabase.channel('pres_rt').on('postgres_changes', { event: '*', schema: 'public', table: 'estudio_presupuestos' }, fetchPres).subscribe()
    return () => { supabase.removeChannel(ch) }
  }, [fetchPres])
  async function setPresupuestoMes(mes: string, valor: string) {
    const monto = Math.max(0, Number(valor.replace(/[^\d.,]/g, '').replace(',', '.')) || 0)
    setPresupuestos((p) => ({ ...p, [mes]: monto }))
    await supabase.from('estudio_presupuestos').upsert({ mes, monto, updated_at: new Date().toISOString() })
  }
  // Control de gasto: al asignar presupuesto a una publicación, si el mes se pasa, pide confirmación.
  function guardarPresupuesto(row: Row, valor: string) {
    if (valor.trim() !== '' && Number.isNaN(Number(valor.replace(',', '.')))) return
    const v = valor.trim() === '' ? null : Math.max(0, Number(valor.replace(',', '.')))
    const mes = row.fecha ? isoMes(row.fecha) : null
    const budget = mes ? presupuestos[mes] : undefined
    if (v && mes && budget && budget > 0) {
      const otros = rows.filter((r) => r.id !== row.id && r.fecha && isoMes(r.fecha) === mes).reduce((a, r) => a + (r.presupuesto || 0), 0)
      const total = otros + v
      if (total > budget) {
        setConfirmar({
          texto: `Vas a asignar ${v}€ a esta publicación. Con esto el mes llega a ${total}€ de ${budget}€ de presupuesto — te pasas por ${total - budget}€. ¿Seguro que quieres continuar?`,
          onSi: () => { fbUpdate(row, { presupuesto: v }, `Puso presupuesto ${v}€`); setConfirmar(null) },
        })
        return
      }
    }
    fbUpdate(row, { presupuesto: v }, v != null ? `Puso presupuesto ${v}€` : 'Quitó el presupuesto')
  }

  // ---- Composer ----
  function abrirComposer(fechaKey?: string) {
    setEditId(null); setKeptImgs([])
    setRed(null); setFormato(''); setEstado('idea'); setTitulo(''); setNota(''); setCategoria(''); setCampania(''); setTema(''); setGuion([]); setNuevaEscena(''); setEnlaces(''); setResponsable(''); setPagada(false); setPagDias(''); setPending([])
    setSinFecha(false); setFecha(fechaKey ? dayNoon(fechaKey) : nowLocal()); setOpenComposer(true)
  }
  function abrirIdea() {
    abrirComposer(); setSinFecha(true)
  }
  function crearDesdeEfemeride(e: Efemeride, fechaKey: string) {
    abrirComposer(fechaKey)
    setTitulo(e.label); setNota(e.idea); setCategoria(e.cat)
  }
  function abrirEditar(r: Row) {
    setDetail(null); setEditId(r.id)
    setKeptImgs(r.images?.length ? r.images : (r.img_url ? [{ url: r.img_url, path: r.img_path, thumb: r.thumb }] : []))
    setRed(r.red); setFormato(r.formato || ''); setEstado(r.estado || 'idea')
    setTitulo(r.titulo || ''); setNota(r.nota || ''); setCategoria(r.categoria || ''); setCampania(r.campania || ''); setTema(r.tema || ''); setGuion(r.guion || []); setNuevaEscena(''); setEnlaces(r.enlaces || ''); setResponsable(r.responsable || ''); setPagada(!!r.pagada); setPagDias(r.dias ? String(r.dias) : '')
    setPending([]); setSinFecha(!r.fecha); setFecha(r.fecha ? isoToLocal(r.fecha) : nowLocal()); setOpenComposer(true)
  }
  function elegirRed(k: RedKey) {
    setRed(k)
    setFormato((prev) => (prev && FORMATOS_POR_RED[k].includes(prev) ? prev : ''))
  }
  const addFiles = useCallback((list: FileList | null) => {
    if (!list) return
    ;[...list].filter((f) => f.type.startsWith('image/')).forEach((f) => {
      const reader = new FileReader()
      reader.onload = () => setPending((prev) => [...prev, { id: uid(), src: reader.result as string, blob: f }])
      reader.readAsDataURL(f)
    })
  }, [])
  const removePending = (id: string) => setPending((prev) => prev.filter((p) => p.id !== id))

  async function guardar() {
    if (!red) { showToast('Elige una red social.'); return }
    if (!formato) { showToast('Elige el formato (foto, reel, historia…).'); return }
    setSaving(true)
    try {
      const iso = sinFecha ? null : localToIso(fecha)
      // Sube las imágenes nuevas y combina con las conservadas.
      const nuevas: ImgItem[] = []
      for (const p of pending) {
        const path = `${uid()}.jpg`
        const up = await supabase.storage.from('repositorio-contenido').upload(path, p.blob, { contentType: p.blob.type || 'image/jpeg', upsert: false })
        if (up.error) throw up.error
        const url = supabase.storage.from('repositorio-contenido').getPublicUrl(path).data.publicUrl
        nuevas.push({ url, path, thumb: await makeThumb(p.blob) })
      }
      const images = [...keptImgs, ...nuevas]
      const cover = images[0] || null
      const diasCamp = pagada ? (pagDias.trim() === '' ? null : Math.max(1, parseInt(pagDias.replace(/\D/g, ''), 10) || 1)) : null
      const campos = { titulo: titulo.trim() || null, nota: nota.trim() || null, categoria: categoria || null, campania: campania.trim() || null, tema: tema.trim() || null, guion, red, formato, estado, redes: [red], fecha: iso, enlaces: enlaces.trim() || null, responsable: responsable.trim() || null, pagada, dias: diasCamp, images, img_url: cover?.url ?? null, img_path: cover?.path ?? null, thumb: cover?.thumb ?? null }

      const ahora = new Date().toISOString()
      if (editId) {
        const orig = rows.find((r) => r.id === editId)
        const hist = [...(orig?.historial || []), { autor: miEmail || '—', accion: 'Editó la publicación', fecha: ahora }]
        const up = await supabase.from('repositorio_contenido').update({ ...campos, historial: hist }).eq('id', editId)
        if (up.error) throw up.error
        showToast('Publicación actualizada')
      } else {
        const ins = await supabase.from('repositorio_contenido').insert({ autor: miEmail, ...campos, historial: [{ autor: miEmail || '—', accion: 'Creó la publicación', fecha: ahora }] })
        if (ins.error) throw ins.error
        setFx({ red, formato }); setTimeout(() => setFx(null), 1900)
        avisar('nueva', titulo.trim() || FORMATOS[formato]?.label || 'una publicación', `${REDES[red].label} · ${FORMATOS[formato]?.label}${sinFecha ? ' · sin fecha (idea)' : ''}`)
      }
      setOpenComposer(false); fetchRows()
    } catch (e) {
      console.error(e); setNeedsSetup(true); showToast('No se pudo guardar. Revisa la configuración de Supabase.')
    } finally { setSaving(false) }
  }

  // ---- Aviso por correo (silencioso, no bloquea) ----
  async function avisar(tipo: string, titulo: string | null, detalle?: string) {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) return
      fetch('/api/estudio-aviso', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ tipo, titulo: titulo || 'una publicación', detalle: detalle || '' }),
      }).catch(() => {})
    } catch { /* silencioso */ }
  }

  // ---- Actualizaciones (jefe + equipo) ----
  async function fbUpdate(row: Row, patch: Partial<Row>, accion?: string) {
    const full: Partial<Row> = accion ? { ...patch, historial: [...(row.historial || []), { autor: miEmail || '—', accion, fecha: new Date().toISOString() }] } : patch
    setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, ...full } : r)))
    setDetail((d) => (d && d.id === row.id ? { ...d, ...full } : d))
    const { error } = await supabase.from('repositorio_contenido').update(full).eq('id', row.id)
    if (error) showToast('No se pudo guardar el cambio.')
  }
  const setReaccion = (row: Row, val: Reac) => {
    const nueva = row.reaccion === val ? null : val
    fbUpdate(row, { reaccion: nueva }, nueva ? `Valoró: ${aprCfg(nueva)?.label}` : 'Quitó la valoración')
    if (nueva) avisar('valoracion', row.titulo, `Valoración del jefe: ${aprCfg(nueva)?.label}`)
  }
  const setEstadoRow = (row: Row, val: string) => fbUpdate(row, { estado: val }, `Cambió el estado a "${estCfg(val).label}"`)
  function aprobarTodas() {
    const ids = pendientes.map((r) => r.id)
    if (!ids.length) { showToast('No hay publicaciones pendientes.'); return }
    setConfirmar({
      texto: `Vas a aprobar de una vez las ${ids.length} publicaciones pendientes de valorar. ¿Continuar?`,
      onSi: async () => {
        setConfirmar(null)
        setRows((prev) => prev.map((r) => (ids.includes(r.id) ? { ...r, reaccion: 'like' as Reac } : r)))
        try {
          const { error } = await supabase.from('repositorio_contenido').update({ reaccion: 'like' }).in('id', ids)
          if (error) throw error
          showToast(`${ids.length} publicaciones aprobadas`); fetchRows()
        } catch { showToast('No se pudieron aprobar todas.'); fetchRows() }
      },
    })
  }
  const guardarNum = (row: Row, campo: 'presupuesto' | 'dias', valor: string) => {
    if (valor.trim() !== '' && Number.isNaN(Number(valor.replace(',', '.')))) return
    const v = valor.trim() === '' ? null : Math.max(0, Number(valor.replace(',', '.')))
    fbUpdate(row, { [campo]: v } as Partial<Row>, campo === 'dias' ? (v != null ? `Puso ${v} días` : 'Quitó los días') : undefined)
  }
  function guardarMetrica(row: Row, key: string, valor: string) {
    const limpio = valor.replace(/[^\d]/g, '')
    const nm: Record<string, number> = { ...(row.metricas || {}) }
    if (limpio === '') delete nm[key]; else nm[key] = Math.max(0, parseInt(limpio, 10))
    fbUpdate(row, { metricas: nm })
  }
  function addComentario(row: Row) {
    const t = nuevoCom.trim(); if (!t) return
    const nc: Comentario[] = [...(row.comentarios || []), { autor: miEmail || '—', texto: t, fecha: new Date().toISOString(), img: comImg }]
    setNuevoCom(''); setComImg(null); fbUpdate(row, { comentarios: nc }, 'Comentó'); avisar('comentario', row.titulo, t)
  }
  function addChk(row: Row) {
    const t = nuevoChk.trim(); if (!t) return
    const nc: ChkItem[] = [...(row.checklist || []), { id: uid(), texto: t, hecho: false }]
    setNuevoChk(''); fbUpdate(row, { checklist: nc })
  }
  const toggleChk = (row: Row, id: string) => fbUpdate(row, { checklist: (row.checklist || []).map((c) => (c.id === id ? { ...c, hecho: !c.hecho } : c)) })
  const removeChk = (row: Row, id: string) => fbUpdate(row, { checklist: (row.checklist || []).filter((c) => c.id !== id) })

  async function duplicar(row: Row) {
    try {
      const ins = await supabase.from('repositorio_contenido').insert({
        autor: miEmail, titulo: (row.titulo ? row.titulo + ' (copia)' : null), nota: row.nota, categoria: row.categoria, campania: row.campania, tema: row.tema, guion: row.guion || [],
        red: row.red, formato: row.formato, estado: 'idea', redes: row.red ? [row.red] : [], fecha: row.fecha,
        enlaces: row.enlaces, img_url: row.img_url, img_path: null, thumb: row.thumb, comentarios: [], checklist: [],
        images: (row.images || []).map((i) => ({ url: i.url, path: null, thumb: i.thumb })),
      })
      if (ins.error) throw ins.error
      setDetail(null); showToast('Publicación duplicada'); fetchRows()
    } catch { showToast('No se pudo duplicar.') }
  }

  // Publicar de verdad en Instagram (foto → feed, historia → story). Enchufable: funciona cuando existan los tokens de Meta.
  const [publicando, setPublicando] = useState(false)
  const esPublicable = (r: Row) => r.red === 'instagram' && (r.formato === 'foto' || r.formato === 'historia')
  function publicarAhora(row: Row) {
    if (publicando) return
    if (!esPublicable(row)) { showToast('Por ahora solo se publican automáticamente foto e historia de Instagram.'); return }
    setConfirmar({
      texto: `Vas a PUBLICAR de verdad en Instagram ahora mismo: "${row.titulo || 'esta publicación'}". Esta acción no se puede deshacer. ¿Continuar?`,
      onSi: async () => {
        setConfirmar(null); setPublicando(true)
        try {
          const { data: { session } } = await supabase.auth.getSession()
          const res = await fetch('/api/estudio-publish', {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.access_token ?? ''}` },
            body: JSON.stringify({ id: row.id }),
          })
          const j = await res.json().catch(() => ({}))
          if (!res.ok || !j.ok) { showToast(j.error || 'No se pudo publicar'); return }
          showToast('¡Publicado en Instagram!'); setDetail(null); fetchRows()
        } catch { showToast('Error de conexión al publicar') } finally { setPublicando(false) }
      },
    })
  }

  // Compartir foto + texto por WhatsApp (para pedir opinión antes de publicar).
  async function compartirWhatsApp(row: Row) {
    const texto = [row.titulo, row.nota].filter(Boolean).map((s) => (s || '').trim()).filter(Boolean).join('\n\n')
    const imgUrl = row.img_url || (row.images && row.images[0]?.url) || ''
    // 1) Compartir nativo con la imagen adjunta (móvil): abre el selector y puedes elegir WhatsApp.
    try {
      if (imgUrl && typeof navigator !== 'undefined' && navigator.canShare) {
        const blob = await (await fetch(imgUrl)).blob()
        const file = new File([blob], 'publicacion.jpg', { type: blob.type || 'image/jpeg' })
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], text: texto || undefined, title: row.titulo || 'Publicación' })
          return
        }
      }
    } catch { /* si falla o se cancela, seguimos al plan B */ }
    // 2) Plan B: abrir WhatsApp con el texto + el enlace a la imagen.
    const msg = [texto, imgUrl].filter(Boolean).join('\n\n')
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank')
  }

  // Duplicar todas las publicaciones del mes al mes siguiente (fechas +1 mes).
  function duplicarMes() {
    setMasOpen(false)
    if (!cursor) return
    const items = mesRows
    if (!items.length) { showToast('Este mes no tiene publicaciones para duplicar.'); return }
    const destino = new Date(cursor.y, cursor.m + 1, 1)
    setConfirmar({
      texto: `Vas a duplicar las ${items.length} publicaciones de ${mesEtiqueta(cursor.y, cursor.m)} a ${mesEtiqueta(destino.getFullYear(), destino.getMonth())} (mismas fechas, un mes después). Se crearán como ideas nuevas. ¿Continuar?`,
      onSi: async () => {
        setConfirmar(null)
        try {
          const filas = items.map((r) => {
            const d = r.fecha ? new Date(r.fecha) : null
            const nueva = d ? new Date(d.getFullYear(), d.getMonth() + 1, d.getDate(), d.getHours(), d.getMinutes()).toISOString() : null
            return {
              autor: miEmail, titulo: r.titulo, nota: r.nota, categoria: r.categoria, campania: r.campania, tema: r.tema, guion: r.guion || [],
              red: r.red, formato: r.formato, estado: 'idea', redes: r.red ? [r.red] : [], fecha: nueva,
              enlaces: r.enlaces, img_url: r.img_url, img_path: null, thumb: r.thumb, comentarios: [], checklist: [], metricas: {},
              images: (r.images || []).map((i) => ({ url: i.url, path: null, thumb: i.thumb })),
              historial: [{ autor: miEmail || '—', accion: `Duplicada de ${mesEtiqueta(cursor.y, cursor.m)}`, fecha: new Date().toISOString() }],
            }
          })
          const ins = await supabase.from('repositorio_contenido').insert(filas)
          if (ins.error) throw ins.error
          showToast(`${filas.length} publicaciones duplicadas al mes siguiente`); fetchRows()
        } catch { showToast('No se pudo duplicar el mes.') }
      },
    })
  }

  async function borrar(row: Row) {
    setRows((prev) => prev.filter((r) => r.id !== row.id))
    if (detail?.id === row.id) setDetail(null)
    await supabase.from('repositorio_contenido').update({ borrado_at: new Date().toISOString() }).eq('id', row.id)
    setPapCount((c) => c + 1); showToast('Movido a la papelera')
  }
  // ---- Papelera (borrado suave + restaurar) ----
  async function abrirPapelera() {
    setPapeleraOpen(true)
    const { data } = await supabase.from('repositorio_contenido').select('*').not('borrado_at', 'is', null).order('borrado_at', { ascending: false })
    if (data) setPapelera((data as Row[]).map((r) => ({ ...r, comentarios: r.comentarios || [], checklist: r.checklist || [], images: r.images || [], metricas: r.metricas || {} })))
  }
  async function restaurar(row: Row) {
    setPapelera((prev) => prev.filter((r) => r.id !== row.id)); setPapCount((c) => Math.max(0, c - 1))
    await supabase.from('repositorio_contenido').update({ borrado_at: null }).eq('id', row.id); fetchRows()
  }
  async function borrarDef(row: Row) {
    setPapelera((prev) => prev.filter((r) => r.id !== row.id)); setPapCount((c) => Math.max(0, c - 1))
    const paths = [row.img_path, ...(row.images || []).map((i) => i.path)].filter(Boolean) as string[]
    if (paths.length) await supabase.storage.from('repositorio-contenido').remove(paths)
    await supabase.from('repositorio_contenido').delete().eq('id', row.id)
  }
  // ---- Plantillas + Hashtags (biblioteca) ----
  const fetchBiblioteca = useCallback(async () => {
    const { data } = await supabase.from('estudio_biblioteca').select('*').order('created_at', { ascending: false })
    if (data) { setPlantillas((data as BibItem[]).filter((r) => r.tipo === 'plantilla')); setHashSets((data as BibItem[]).filter((r) => r.tipo === 'hashtags')) }
  }, [])
  const fetchPapCount = useCallback(async () => {
    const { count } = await supabase.from('repositorio_contenido').select('id', { count: 'exact', head: true }).not('borrado_at', 'is', null)
    setPapCount(count || 0)
  }, [])
  useEffect(() => { fetchBiblioteca(); fetchPapCount() }, [fetchBiblioteca, fetchPapCount])
  async function guardarPlantilla() {
    if (!red || !formato) { showToast('Elige red y formato antes de guardar la plantilla'); return }
    const nombre = window.prompt('Nombre de la plantilla:')?.trim()
    if (!nombre) return
    await supabase.from('estudio_biblioteca').insert({ tipo: 'plantilla', nombre, contenido: { red, formato, estado, titulo, nota, categoria, campania, tema, enlaces, responsable }, autor: miEmail })
    showToast('Plantilla guardada'); fetchBiblioteca()
  }
  function usarPlantilla(p: BibItem) {
    const c = p.contenido as Record<string, string>
    setRed((c.red as RedKey) || null); setFormato(c.formato || ''); setEstado(c.estado || 'idea')
    setTitulo(c.titulo || ''); setNota(c.nota || ''); setCategoria(c.categoria || ''); setCampania(c.campania || ''); setTema(c.tema || ''); setEnlaces(c.enlaces || ''); setResponsable(c.responsable || '')
    showToast('Plantilla aplicada')
  }
  async function borrarPlantilla(p: BibItem) { setPlantillas((prev) => prev.filter((x) => x.id !== p.id)); await supabase.from('estudio_biblioteca').delete().eq('id', p.id) }
  async function guardarHashtags() {
    const tags = (nota.match(/#[\wáéíóúñ]+/gi) || []).join(' ')
    if (!tags) { showToast('Escribe hashtags (#…) en la nota primero'); return }
    const nombre = window.prompt('Nombre para este set de hashtags:')?.trim()
    if (!nombre) return
    await supabase.from('estudio_biblioteca').insert({ tipo: 'hashtags', nombre, contenido: { tags }, autor: miEmail })
    showToast('Hashtags guardados'); fetchBiblioteca()
  }
  function insertarHashtags(h: BibItem) {
    const tags = (h.contenido as Record<string, string>).tags || ''
    setNota((n) => (n.trim() ? n.trim() + '\n\n' + tags : tags)); setMenuHash(false)
  }
  async function borrarHashSet(h: BibItem) { setHashSets((prev) => prev.filter((x) => x.id !== h.id)); await supabase.from('estudio_biblioteca').delete().eq('id', h.id) }

  // ---- Arrastrar y soltar: reprogramar a otro día (misma hora) ----
  function onDropDay(k: string) {
    const id = dragId.current; dragId.current = null; setDropDay(null)
    if (!id) return
    const row = rows.find((r) => r.id === id); if (!row) return
    if (row.fecha && isoDayKey(row.fecha) === k) return
    const old = row.fecha ? new Date(row.fecha) : null
    const [Y, M, D] = k.split('-').map(Number)
    const nd = new Date(Y, M - 1, D, old ? old.getHours() : 12, old ? old.getMinutes() : 0)
    fbUpdate(row, { fecha: nd.toISOString() }, `${old ? 'Reprogramó' : 'Programó'} para el ${nd.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}`); showToast(old ? 'Reprogramado' : 'Programado')
  }

  // ---- Generar el texto con IA (reutiliza /api/generar-caption) ----
  async function generarIA() {
    if (iaLoading) return
    setIaLoading(true)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const tema = titulo.trim() || nota.trim() || (formato ? FORMATOS[formato].label : 'contenido de la clínica')
      const res = await fetch('/api/generar-caption', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.access_token ?? ''}` },
        body: JSON.stringify({ tema, red: red || 'instagram', tono: 'cercano y profesional' }),
      })
      const j = await res.json().catch(() => ({}))
      if (!res.ok || !j.caption) { showToast(j.error || 'No se pudo generar el texto'); return }
      setNota(j.caption); showToast('Texto generado con IA')
    } catch { showToast('Error de conexión con la IA') } finally { setIaLoading(false) }
  }
  async function mejorarIA() {
    if (iaLoading || !nota.trim()) return
    setIaLoading(true)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const res = await fetch('/api/generar-caption', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.access_token ?? ''}` },
        body: JSON.stringify({ tema: nota, red: red || 'instagram', tono: 'cercano y profesional', mejorar: true }),
      })
      const j = await res.json().catch(() => ({}))
      if (!res.ok || !j.caption) { showToast(j.error || 'No se pudo mejorar el texto'); return }
      setNota(j.caption); showToast('Texto mejorado con IA')
    } catch { showToast('Error de conexión con la IA') } finally { setIaLoading(false) }
  }

  // ---- Generar varias IDEAS con IA y guardarlas en el banco de ideas ----
  const [ideasLoading, setIdeasLoading] = useState(false)
  async function generarIdeasIA() {
    if (ideasLoading) return
    const objetivo = window.prompt('¿Con qué objetivo o tema quieres las ideas? (opcional)\nEj.: captar leads, consejos de salud dental, promoción de verano…', '')
    if (objetivo === null) return // canceló
    setIdeasLoading(true)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const res = await fetch('/api/generar-ideas', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.access_token ?? ''}` },
        body: JSON.stringify({ objetivo, cantidad: 5 }),
      })
      const j = await res.json().catch(() => ({}))
      if (!res.ok || !Array.isArray(j.ideas) || !j.ideas.length) { showToast(j.error || 'No se pudieron generar ideas'); return }
      const filas = j.ideas.map((it: { titulo: string; nota: string; red: string; formato: string; categoria: string }) => ({
        autor: miEmail, titulo: it.titulo || null, nota: it.nota || null, categoria: it.categoria || null,
        red: it.red, formato: it.formato, estado: 'idea', redes: it.red ? [it.red] : [], fecha: null,
        historial: [{ autor: miEmail || '—', accion: 'Idea generada con IA', fecha: new Date().toISOString() }],
      }))
      const ins = await supabase.from('repositorio_contenido').insert(filas)
      if (ins.error) throw ins.error
      showToast(`${filas.length} ideas añadidas al banco`); fetchRows()
    } catch { showToast('Error al generar ideas con IA') } finally { setIdeasLoading(false) }
  }

  // ---- Exportar / imprimir el plan del mes (informe PDF) ----
  function exportarMes() {
    if (!cursor) return
    const esc = (s: string) => (s || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    const items = [...mesRows].sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''))
    const mesLbl = mesEtiqueta(cursor.y, cursor.m)
    // Resumen por red
    const porRed = RED_ORDER.map((k) => ({ r: REDES[k], n: items.filter((x) => x.red === k).length })).filter((x) => x.n > 0)
    // Resumen por campaña (del mes)
    const camps = [...new Set(items.map((r) => (r.campania || '').trim()).filter(Boolean))].map((c) => {
      const rs = items.filter((r) => (r.campania || '').trim() === c)
      return { c, n: rs.length, presu: rs.reduce((a, r) => a + (r.presupuesto || 0), 0) }
    })
    const pagadas = items.filter((r) => r.pagada).length
    const filas = items.map((r) => {
      const rc = r.red ? REDES[r.red] : null; const fc = fmtCfg(r.formato); const st = estCfg(r.estado)
      const cover = r.thumb || r.img_url
      const thumb = cover ? `<img class="th" src="${cover}" />` : `<span class="th noimg"></span>`
      return `<tr>
        <td class="c-th">${thumb}</td>
        <td class="c-date"><b>${fmtFechaCorta(r.fecha!)}</b><br><span>${fmtHora(r.fecha!)}</span></td>
        <td><span class="pill" style="background:${rc?.bg || '#eee'};color:${rc?.ink || '#333'}">${rc?.label || '—'}</span><br><span class="fmt">${fc?.label || ''}</span></td>
        <td><span class="dot" style="background:${st.color}"></span>${st.label}</td>
        <td class="c-tit"><b>${esc(r.titulo || '')}</b>${r.campania ? `<br><span class="camp">▣ ${esc(r.campania)}</span>` : ''}${r.pagada ? '<br><span class="paid">◔ Anuncio' + (r.dias ? ' · ' + r.dias + ' días' : '') + '</span>' : ''}</td>
        <td class="c-eu">${r.presupuesto != null ? r.presupuesto + '€' : '—'}</td>
      </tr>`
    }).join('')
    const chip = (label: string, val: string) => `<div class="kpi"><div class="kn">${val}</div><div class="kl">${label}</div></div>`
    const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Plan de contenido — ${mesLbl}</title>
      <style>
      *{box-sizing:border-box} body{font-family:-apple-system,Segoe UI,Roboto,Helvetica,sans-serif;color:#191527;margin:0;padding:0;background:#fff}
      .page{max-width:920px;margin:0 auto;padding:36px 40px 48px}
      .hero{background:linear-gradient(120deg,#2a1e4d,#7c5cff);color:#fff;border-radius:18px;padding:26px 30px;margin-bottom:22px}
      .hero .tag{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.8}
      .hero h1{font-size:26px;margin:6px 0 4px;font-weight:800} .hero p{margin:0;opacity:.85;font-size:13px}
      .kpis{display:flex;gap:12px;margin-bottom:22px;flex-wrap:wrap}
      .kpi{flex:1;min-width:120px;border:1px solid #eae6f3;border-radius:14px;padding:14px 16px;background:#faf9fe}
      .kn{font-size:24px;font-weight:800;color:#5a37d6} .kl{font-size:11px;color:#777;text-transform:uppercase;letter-spacing:.04em;margin-top:2px}
      h2{font-size:14px;text-transform:uppercase;letter-spacing:.05em;color:#7c5cff;margin:22px 0 10px}
      .bd{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}
      .bd .b{border:1px solid #eae6f3;border-radius:999px;padding:6px 13px;font-size:12.5px;font-weight:600}
      table{width:100%;border-collapse:collapse;font-size:12.5px;margin-top:6px}
      th{text-align:left;padding:8px 9px;background:#f6f4fb;font-size:10px;text-transform:uppercase;letter-spacing:.04em;color:#7c5cff;border-bottom:2px solid #ece7fa}
      td{padding:8px 9px;border-bottom:1px solid #f0eef7;vertical-align:middle}
      tr{page-break-inside:avoid}
      .th{width:42px;height:42px;object-fit:cover;border-radius:8px;display:block;background:#f0eef6}
      .th.noimg{width:42px;height:42px;border-radius:8px;background:#eee;display:inline-block}
      .c-th{width:52px} .c-date span{color:#999;font-size:11px} .c-eu{font-weight:700;text-align:right;white-space:nowrap}
      .pill{padding:2px 9px;border-radius:999px;font-size:11px;font-weight:700} .fmt{font-size:10.5px;color:#999}
      .dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;vertical-align:1px}
      .camp{font-size:10.5px;color:#8a6320;font-weight:700} .paid{font-size:10.5px;color:#b8863b;font-weight:700}
      .foot{margin-top:26px;padding-top:14px;border-top:1px solid #eee;font-size:11px;color:#aaa;text-align:center}
      @media print{.page{padding:0 8px} .hero{-webkit-print-color-adjust:exact;print-color-adjust:exact} th,.pill,.kn{-webkit-print-color-adjust:exact;print-color-adjust:exact} @page{margin:14mm}}
      </style></head>
      <body><div class="page">
      <div class="hero"><div class="tag">Plan de contenido</div><h1>${mesLbl}</h1><p>DKV Espacio de Salud</p></div>
      <div class="kpis">${chip('Publicaciones', String(items.length))}${chip('Presupuesto', totalPres + '€')}${chip('Anuncios pagados', String(pagadas))}${chip('Redes', String(porRed.length))}</div>
      ${porRed.length ? `<h2>Por red social</h2><div class="bd">${porRed.map(({ r, n }) => `<span class="b" style="color:${r.ink};background:${r.bg}">${r.label}: ${n}</span>`).join('')}</div>` : ''}
      ${camps.length ? `<h2>Campañas</h2><div class="bd">${camps.map((c) => `<span class="b">▣ ${esc(c.c)} · ${c.n} pub.${c.presu ? ' · ' + c.presu + '€' : ''}</span>`).join('')}</div>` : ''}
      <h2>Calendario del mes</h2>
      <table><thead><tr><th></th><th>Fecha</th><th>Red / formato</th><th>Estado</th><th>Título / campaña</th><th style="text-align:right">Presup.</th></tr></thead>
      <tbody>${filas || '<tr><td colspan="6" style="padding:20px;text-align:center;color:#999">Sin publicaciones este mes.</td></tr>'}</tbody></table>
      <div class="foot">Generado desde el Estudio · Total del mes: ${totalPres}€ · Nada de esto se publica automáticamente, es solo la planificación.</div>
      </div></body></html>`
    const w = window.open('', '_blank'); if (!w) { showToast('Permite las ventanas emergentes para exportar.'); return }
    w.document.write(html); w.document.close(); setTimeout(() => w.print(), 450)
  }

  // ---- Descargar la parrilla de Instagram como imagen PNG (canvas nativo) ----
  const [descImg, setDescImg] = useState(false)
  async function descargarParrilla() {
    const posts = parrillaIG
    if (!posts.length) { showToast('No hay publicaciones de Instagram todavía'); return }
    setDescImg(true)
    const load = (src: string) => new Promise<HTMLImageElement | null>((res) => {
      if (!src) return res(null)
      const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => res(im); im.onerror = () => res(null); im.src = src
    })
    try {
      const cols = 3, cell = 340, gap = 6, pad = 28, headH = 120
      const rowsN = Math.ceil(posts.length / cols)
      const W = pad * 2 + cols * cell + (cols - 1) * gap
      const H = pad + headH + rowsN * cell + (rowsN - 1) * gap + pad
      const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H
      const ctx = canvas.getContext('2d'); if (!ctx) throw new Error('canvas')
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H)
      // Cabecera de perfil
      const avatar = await load(PV_AVATAR)
      const asz = 78, ax = pad, ay = pad + 6
      if (avatar) { ctx.save(); ctx.beginPath(); ctx.arc(ax + asz / 2, ay + asz / 2, asz / 2, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(avatar, ax, ay, asz, asz); ctx.restore() }
      ctx.textBaseline = 'top'
      ctx.fillStyle = '#191527'; ctx.font = '700 32px -apple-system,Segoe UI,Roboto,sans-serif'
      ctx.fillText(PV_USER, ax + asz + 20, ay + 8)
      ctx.fillStyle = '#6d6980'; ctx.font = '500 18px -apple-system,Segoe UI,Roboto,sans-serif'
      ctx.fillText(`${posts.length} publicaciones · DKV Espacio de Salud`, ax + asz + 20, ay + 50)
      ctx.strokeStyle = '#ececf2'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pad, pad + headH - 12); ctx.lineTo(W - pad, pad + headH - 12); ctx.stroke()
      // Celdas 3xN (recorte cuadrado como el feed real)
      const covers = await Promise.all(posts.map((p) => load(p.thumb || p.img_url || '')))
      posts.forEach((p, i) => {
        const c = i % cols, rr = Math.floor(i / cols)
        const dx = pad + c * (cell + gap), dy = pad + headH + rr * (cell + gap)
        const im = covers[i]
        if (im && im.width && im.height) {
          const s = Math.min(im.width, im.height)
          ctx.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, dx, dy, cell, cell)
        } else {
          const g = ctx.createLinearGradient(dx, dy, dx + cell, dy + cell)
          g.addColorStop(0, '#833AB4'); g.addColorStop(1, '#F77737'); ctx.fillStyle = g; ctx.fillRect(dx, dy, cell, cell)
        }
      })
      const url = canvas.toDataURL('image/png')
      const a = document.createElement('a'); a.href = url; a.download = 'parrilla-instagram-dkv.png'; a.click()
      showToast('Imagen de la parrilla descargada')
    } catch { showToast('No se pudo generar la imagen. Inténtalo de nuevo.') } finally { setDescImg(false) }
  }

  // ---- Derivados ----
  const ideas = rows.filter((r) => !r.fecha)
  const porDia: Record<string, Row[]> = {}
  for (const r of rows) { if (!r.fecha) continue; const k = isoDayKey(r.fecha); (porDia[k] ||= []).push(r) }
  // Anuncios pagados: aparecen también en los días siguientes que dura la campaña.
  const contDias: Record<string, Row[]> = {}
  for (const r of rows) {
    if (!r.pagada || !r.fecha || !r.dias || r.dias <= 1) continue
    const s = new Date(r.fecha)
    for (let i = 1; i < r.dias; i++) { const d = new Date(s.getFullYear(), s.getMonth(), s.getDate() + i); (contDias[dayKey(d)] ||= []).push(r) }
  }
  for (const k in porDia) porDia[k].sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''))

  const galeria = rows
    .filter((r) => filtroRed === 'todas' || r.red === filtroRed)
    .filter((r) => filtroEstado === 'todos' || r.estado === filtroEstado)
    .filter((r) => !filtroCamp || (r.campania || '').trim() === filtroCamp)
    .filter((r) => {
      if (!busqueda.trim()) return true
      const q = busqueda.toLowerCase()
      return (r.titulo ?? '').toLowerCase().includes(q) || (r.nota ?? '').toLowerCase().includes(q)
        || (catCfg(r.categoria)?.label ?? '').toLowerCase().includes(q) || (fmtCfg(r.formato)?.label ?? '').toLowerCase().includes(q)
        || (r.campania ?? '').toLowerCase().includes(q) || (r.tema ?? '').toLowerCase().includes(q)
    })
  const grupos: { clave: string; label: string; items: Row[] }[] = []
  for (const r of galeria) {
    let clave: string, label: string
    if (!r.fecha) { clave = 'zzz-sin-fecha'; label = 'Banco de ideas (sin fecha)' }
    else { const d = new Date(r.fecha); clave = `${d.getFullYear()}-${p2(d.getMonth() + 1)}`; label = mesEtiqueta(d.getFullYear(), d.getMonth()) }
    let g = grupos.find((x) => x.clave === clave)
    if (!g) { g = { clave, label, items: [] }; grupos.push(g) }
    g.items.push(r)
  }

  const pendientes = rows.filter((r) => !r.reaccion)
  // Novedades para la campanita: actividad de OTROS (comentarios, valoraciones, cambios) desde el historial.
  const novedades = rows.flatMap((r) => (r.historial || []).map((h) => ({ row: r, autor: h.autor, accion: h.accion, fecha: h.fecha })))
    .filter((n) => n.autor && n.autor !== miEmail && n.autor !== '—')
    .sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''))
    .slice(0, 25)
  const noLeidas = novedades.filter((n) => n.fecha > notiSeen).length
  function abrirNoti() {
    setNotiOpen((v) => {
      const nv = !v
      if (nv && novedades.length) { const t = new Date().toISOString(); setNotiSeen(t); localStorage.setItem('estudio-noti-seen', t) }
      return nv
    })
  }
  const campaniasExistentes = [...new Set(rows.map((r) => (r.campania || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b))
  const temasExistentes = [...new Set(rows.map((r) => (r.tema || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b))
  // Biblioteca de medios: imágenes ya usadas en otras publicaciones (para reutilizarlas sin volver a subir).
  const mediosBiblioteca = (() => {
    const vistos = new Set<string>(); const out: { url: string; thumb: string | null }[] = []
    for (const r of rows) for (const im of (r.images?.length ? r.images : (r.img_url ? [{ url: r.img_url, thumb: r.thumb }] : []))) {
      if (im?.url && !vistos.has(im.url)) { vistos.add(im.url); out.push({ url: im.url, thumb: im.thumb || im.url }) }
    }
    return out.slice(0, 40)
  })()
  // Parrilla de Instagram: como se verá el perfil. Más recientes arriba-izquierda; sin fecha al final.
  const parrillaIG = rows.filter((r) => r.red === 'instagram').sort((a, b) => {
    if (!a.fecha && !b.fecha) return 0
    if (!a.fecha) return 1
    if (!b.fecha) return -1
    return (b.fecha || '').localeCompare(a.fecha || '')
  })
  // "Qué toca": hoy, próximos 7 días y atrasadas (fecha pasada sin publicar)
  const finSemanaKey = today ? dayKey(new Date(new Date(today + 'T12:00').getFullYear(), new Date(today + 'T12:00').getMonth(), new Date(today + 'T12:00').getDate() + 6)) : ''
  const conFechaOrd = rows.filter((r) => r.fecha).sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''))
  const atrasadas = today ? conFechaOrd.filter((r) => isoDayKey(r.fecha!) < today && r.estado !== 'publicado') : []
  const deHoy = today ? conFechaOrd.filter((r) => isoDayKey(r.fecha!) === today) : []
  const estaSemana = today ? conFechaOrd.filter((r) => { const k = isoDayKey(r.fecha!); return k > today && k <= finSemanaKey }) : []
  const quePasaN = deHoy.length + estaSemana.length + atrasadas.length
  // Agenda cronológica agrupada por día (para la vista Lista)
  const agendaGrupos: { k: string; label: string; pasado: boolean; items: Row[] }[] = []
  for (const r of [...rows].filter((r) => r.fecha && (!soloPend || !r.reaccion)).sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''))) {
    const k = isoDayKey(r.fecha!)
    let g = agendaGrupos.find((x) => x.k === k)
    if (!g) {
      const et = new Date(r.fecha!).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
      g = { k, label: et.charAt(0).toUpperCase() + et.slice(1), pasado: today ? k < today : false, items: [] }
      agendaGrupos.push(g)
    }
    g.items.push(r)
  }

  const weeks = cursor ? buildWeeks(cursor.y, cursor.m) : []
  const semana = weekRef ? [weekDays(weekRef)] : []
  const filas = calMode === 'semana' ? semana : weeks
  const irMes = (delta: number) => setCursor((c) => c ? (() => { const d = new Date(c.y, c.m + delta, 1); return { y: d.getFullYear(), m: d.getMonth() } })() : c)
  const irSemana = (delta: number) => setWeekRef((w) => { if (!w) return w; const [Y, M, D] = w.split('-').map(Number); return dayKey(new Date(Y, M - 1, D + delta * 7)) })
  const irNav = (delta: number) => (calMode === 'semana' ? irSemana(delta) : irMes(delta))
  const irHoy = () => { const d = new Date(); setCursor({ y: d.getFullYear(), m: d.getMonth() }); setWeekRef(dayKey(d)) }

  const formatosDisponibles = red ? FORMATOS_POR_RED[red] : []
  const mesRows = cursor ? rows.filter((r) => { if (!r.fecha) return false; const d = new Date(r.fecha); return d.getFullYear() === cursor.y && d.getMonth() === cursor.m }) : []
  const totalPres = mesRows.reduce((a, r) => a + (r.presupuesto || 0), 0)
  // Publicaciones para el modo presentación: las del mes en curso; si no hay, todas las que tienen fecha.
  const presItems = ([...mesRows].sort((a, b) => (a.fecha || '').localeCompare(b.fecha || '')))
  const presLista = presItems.length ? presItems : conFechaOrd
  const presPub = presLista[Math.min(presIdx, Math.max(0, presLista.length - 1))] || null
  const mesClaveCursor = cursor ? `${cursor.y}-${p2(cursor.m + 1)}` : ''
  const metaMes = metas[mesClaveCursor] || 0
  const pctMeta = metaMes > 0 ? Math.min(100, Math.round((mesRows.length / metaMes) * 100)) : 0
  const metaCumplida = metaMes > 0 && mesRows.length >= metaMes
  const budgetMes = presupuestos[mesClaveCursor] || 0
  const restMes = budgetMes - totalPres
  const pctGasto = budgetMes > 0 ? Math.min(100, Math.round((totalPres / budgetMes) * 100)) : 0
  const overMes = budgetMes > 0 && totalPres > budgetMes

  // Informes / analítica global
  const presTotalGlobal = rows.reduce((a, r) => a + (r.presupuesto || 0), 0)
  const cnt = <T extends string>(keys: readonly T[], pick: (r: Row) => string | null) =>
    keys.map((k) => ({ k, n: rows.filter((r) => pick(r) === k).length }))
  const infRedes = cnt(RED_ORDER, (r) => r.red)
  const infEstados = ESTADOS.map((s) => ({ s, n: rows.filter((r) => r.estado === s.key).length }))
  const infFormatos = Object.keys(FORMATOS).map((k) => ({ k, n: rows.filter((r) => r.formato === k).length })).filter((x) => x.n > 0)
  const infAprob = APROB.map((a) => ({ a, n: rows.filter((r) => r.reaccion === a.key).length }))
  const infMeses: { clave: string; label: string; n: number }[] = []
  for (const r of rows) {
    if (!r.fecha) continue
    const d = new Date(r.fecha); const clave = `${d.getFullYear()}-${p2(d.getMonth() + 1)}`
    let g = infMeses.find((x) => x.clave === clave)
    if (!g) { g = { clave, label: new Date(d.getFullYear(), d.getMonth(), 1).toLocaleDateString('es-ES', { month: 'short', year: '2-digit' }), n: 0 }; infMeses.push(g) }
    g.n++
  }
  infMeses.sort((a, b) => a.clave.localeCompare(b.clave))
  const maxMes = Math.max(1, ...infMeses.map((m) => m.n))
  const metTotales = METRICAS.map((m) => ({ ...m, total: rows.reduce((a, r) => a + (r.metricas?.[m.key] || 0), 0) }))
  const hayMetricas = metTotales.some((m) => m.total > 0)
  const valorPub = (r: Row) => r.metricas?.alcance || r.metricas?.likes || r.metricas?.visualizaciones || 0
  const topPubs = [...rows].filter((r) => valorPub(r) > 0).sort((a, b) => valorPub(b) - valorPub(a)).slice(0, 5)
  const infCampanias = campaniasExistentes.map((c) => {
    const rs = rows.filter((r) => (r.campania || '').trim() === c)
    return { c, n: rs.length, presu: rs.reduce((a, r) => a + (r.presupuesto || 0), 0), alcance: rs.reduce((a, r) => a + (r.metricas?.alcance || 0), 0) }
  }).sort((a, b) => b.n - a.n)
  // Comparativa mes a mes: publicaciones, presupuesto, alcance e interacciones + variación vs mes anterior.
  const compMap: Record<string, { clave: string; label: string; n: number; presu: number; alcance: number; interac: number }> = {}
  for (const r of rows) {
    if (!r.fecha) continue
    const d = new Date(r.fecha); const clave = `${d.getFullYear()}-${p2(d.getMonth() + 1)}`
    const g = (compMap[clave] ||= { clave, label: new Date(d.getFullYear(), d.getMonth(), 1).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }), n: 0, presu: 0, alcance: 0, interac: 0 })
    g.n++; g.presu += r.presupuesto || 0; g.alcance += r.metricas?.alcance || 0
    g.interac += (r.metricas?.likes || 0) + (r.metricas?.comentarios || 0) + (r.metricas?.guardados || 0) + (r.metricas?.compartidos || 0)
  }
  const compAsc = Object.values(compMap).sort((a, b) => a.clave.localeCompare(b.clave))
  const infComparativa = compAsc.map((m, i) => {
    const prev = i > 0 ? compAsc[i - 1] : null
    const delta = (cur: number, pr: number | undefined) => (prev && pr ? Math.round(((cur - pr) / pr) * 100) : null)
    return { ...m, dN: delta(m.n, prev?.n), dPresu: delta(m.presu, prev?.presu), dAlc: delta(m.alcance, prev?.alcance), dInt: delta(m.interac, prev?.interac) }
  }).reverse()

  return (
    <div className={'est-wrap' + (dark ? ' dark' : '')}>
      <Estilos />

      {/* Cabecera */}
      <header className="est-hero">
        <div className="est-hero-glow a" />
        <div className="est-hero-glow b" />
        <div className="est-hero-grid" />
        <div className="est-hero-inner">
          <div className="est-hero-lead">
            <span className="est-hero-eyebrow"><Sparkles size={13} /> Plan de contenido</span>
            <h1>Calendario de contenido</h1>
            <p>Planifica cada publicación por red y formato. Todo tu equipo lo ve de un vistazo.</p>
          </div>
          <div className="est-hero-stats">
            <div className="hs main"><span className="hs-ic v"><LayoutGrid size={16} /></span><div className="hs-tx"><div className="hs-n">{rows.length}</div><div className="hs-l">Publicaciones</div></div></div>
            <div className="hs"><span className="hs-ic b"><CalendarDays size={16} /></span><div className="hs-tx"><div className="hs-n">{mesRows.length}</div><div className="hs-l">Este mes</div></div></div>
            <div className="hs"><span className="hs-ic o"><Clock size={16} /></span><div className="hs-tx"><div className="hs-n">{pendientes.length}</div><div className="hs-l">Por aprobar</div></div></div>
            <div className="hs"><span className="hs-ic g"><Euro size={16} /></span><div className="hs-tx"><div className="hs-n">{presTotalGlobal}€</div><div className="hs-l">Presupuesto</div></div></div>
          </div>
        </div>
      </header>

      {needsSetup && (
        <div className="repo-setup">
          <AlertTriangle size={18} />
          <div style={{ flex: 1 }}>
            <b>Activa el calendario — 1 sola vez, 30 segundos.</b> Para poder guardar el plan de contenido:
            <ol className="repo-setup-steps">
              <li>Pulsa <b>Copiar SQL</b>.</li>
              <li>Abre <b>tu SQL Editor de Supabase</b> y pega (Cmd/Ctrl + V).</li>
              <li>Pulsa <b>Run</b> ▶ y recarga esta página.</li>
            </ol>
            <div className="repo-setup-btns">
              <button className="repo-btn dark sm" onClick={copiarSql}>{sqlCopied ? <Check size={14} /> : <Copy size={14} />} {sqlCopied ? 'SQL copiado' : 'Copiar SQL'}</button>
              <a className="repo-btn ghost sm" href={sqlUrl} target="_blank" rel="noreferrer"><ExternalLink size={14} /> Abrir SQL Editor</a>
            </div>
          </div>
        </div>
      )}

      {/* Barra de herramientas */}
      <div className="est-toolbar">
        <div className="est-viewseg">
          <button className={view === 'calendario' ? 'on' : ''} onClick={() => setView('calendario')}><CalendarDays size={15} /> Calendario</button>
          <button className={view === 'lista' ? 'on' : ''} onClick={() => setView('lista')}><List size={15} /> Agenda</button>
          <button className={view === 'galeria' ? 'on' : ''} onClick={() => setView('galeria')}><LayoutGrid size={15} /> Galería</button>
          <button className={view === 'parrilla' ? 'on' : ''} onClick={() => setView('parrilla')}><IgIcon size={15} /> Parrilla IG</button>
          <button className={view === 'informes' ? 'on' : ''} onClick={() => setView('informes')}><BarChart3 size={15} /> Informes</button>
        </div>
        <div className="est-tools-right">
          <button className="est-tool ico" onClick={toggleDark} title={dark ? 'Modo claro' : 'Modo oscuro'}>{dark ? <Sun size={15} /> : <Moon size={15} />}</button>
          <div className="est-more">
            <button className={'est-tool ico noti' + (notiOpen ? ' on' : '')} onClick={abrirNoti} title="Novedades">
              <Bell size={15} />{noLeidas > 0 && <span className="noti-dot">{noLeidas > 9 ? '9+' : noLeidas}</span>}
            </button>
            {notiOpen && (
              <>
                <div className="est-more-back" onClick={() => setNotiOpen(false)} />
                <div className="noti-menu">
                  <div className="noti-h">Novedades</div>
                  {novedades.length === 0 ? (
                    <div className="noti-empty">Sin novedades del equipo por ahora.</div>
                  ) : novedades.map((n, i) => {
                    const rc = n.row.red ? REDES[n.row.red] : null
                    return (
                      <button key={i} className="noti-item" onClick={() => { setDetail(n.row); setNotiOpen(false) }}>
                        {rc ? <span className="noti-ic" style={{ background: rc.gradient }}><rc.Icon size={12} color="#fff" /></span> : <span className="noti-ic gris"><Bell size={12} /></span>}
                        <span className="noti-tx"><b>{cortarMail(n.autor)}</b> · {n.accion}<span className="noti-sub">{n.row.titulo || fmtCfg(n.row.formato)?.label || 'Publicación'} · {fmtRel(n.fecha)}</span></span>
                      </button>
                    )
                  })}
                </div>
              </>
            )}
          </div>
          <button className={'est-tool qtoca' + (atrasadas.length ? ' urg' : '')} onClick={() => setQuePasaOpen(true)} title="Qué toca esta semana"><Bell size={15} /> <span className="est-tool-tx">Qué toca</span>{quePasaN > 0 && <b>{quePasaN}</b>}</button>
          {pendientes.length > 0 && <button className={'est-tool pend' + (soloPend ? ' on' : '')} onClick={() => { setView('lista'); setSoloPend((v) => !v) }} title="Publicaciones sin valorar por el jefe"><Clock size={15} /> Por aprobar <b>{pendientes.length}</b></button>}
          <div className="est-more">
            <button className={'est-tool' + (masOpen ? ' on' : '')} onClick={() => setMasOpen((v) => !v)} title="Más opciones"><MoreHorizontal size={16} /> <span className="est-tool-tx">Más</span></button>
            {masOpen && (
              <>
                <div className="est-more-back" onClick={() => setMasOpen(false)} />
                <div className="est-more-menu">
                  <button onClick={() => { setPresIdx(0); setPresentar(true); setMasOpen(false) }}><Play size={15} /> Presentar al jefe</button>
                  <button onClick={() => { exportarMes(); setMasOpen(false) }}><Printer size={15} /> Exportar / PDF</button>
                  {puedeEditar && <button onClick={duplicarMes}><Copy size={15} /> Duplicar mes al siguiente</button>}
                  {papCount > 0 && <button onClick={() => { abrirPapelera(); setMasOpen(false) }}><Trash2 size={15} /> Papelera <b>{papCount}</b></button>}
                </div>
              </>
            )}
          </div>
          {puedeEditar
            ? <button className="est-add" onClick={() => abrirComposer()}><CalendarPlus size={16} /> Añadir contenido</button>
            : <span className="est-readonly"><Eye size={14} /> Solo lectura</span>}
        </div>
      </div>

      {/* ==================== CALENDARIO ==================== */}
      {view === 'calendario' && (
        <>
          {/* Banco de ideas (sin fecha) */}
          {(ideas.length > 0 || puedeEditar) && (
            <div className="ideas-panel">
              <div className="ideas-head">
                <span className="ideas-title"><Lightbulb size={15} /> Banco de ideas <b>{ideas.length}</b></span>
                {puedeEditar && (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="ideas-ia" onClick={generarIdeasIA} disabled={ideasLoading} title="Generar 5 ideas con inteligencia artificial">
                      {ideasLoading ? <Loader2 size={14} className="repo-spin" /> : <Sparkles size={14} />} Generar ideas con IA
                    </button>
                    <button className="ideas-add" onClick={abrirIdea}><Plus size={14} /> Nueva idea</button>
                  </div>
                )}
              </div>
              {ideas.length === 0 ? (
                <div className="ideas-empty">Guarda aquí ideas sin fecha y arrástralas a un día del calendario cuando toque publicarlas.</div>
              ) : (
                <div className="ideas-list">
                  {ideas.map((r) => {
                    const rc = r.red ? REDES[r.red] : null; const fc = fmtCfg(r.formato)
                    return (
                      <button key={r.id} className="idea-chip" draggable={puedeEditar}
                        onDragStart={puedeEditar ? () => { dragId.current = r.id } : undefined}
                        onDragEnd={puedeEditar ? () => { dragId.current = null; setDropDay(null) } : undefined}
                        onClick={() => setDetail(r)} style={{ borderLeft: `3px solid ${rc?.color || '#9a95ad'}` }}
                        title={puedeEditar ? 'Arrástrala a un día para programarla' : undefined}>
                        <span className="idea-ic">{fc ? <fc.Icon size={13} /> : <Lightbulb size={13} />}</span> <span className="idea-tx">{r.titulo || fc?.label || rc?.label || 'Idea'}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* Días señalados de salud — ideas de contenido según fechas clave */}
          {puedeEditar && (() => {
            const efem = proximosDiasSalud(today, 75).slice(0, 10)
            if (efem.length === 0) return null
            return (
              <div className="efem-panel">
                <div className="efem-head">
                  <span className="efem-title"><CalendarClock size={15} /> Días señalados de salud <b>{efem.length}</b></span>
                  <span className="efem-sub">Ideas de contenido según fechas clave. Pulsa una para crearla ya con fecha.</span>
                </div>
                <div className="efem-list">
                  {efem.map(({ e, fechaKey }) => {
                    const cc = catCfg(e.cat); const d = new Date(fechaKey + 'T12:00')
                    return (
                      <button key={e.md} className="efem-card" onClick={() => crearDesdeEfemeride(e, fechaKey)} title="Crear publicación con esta fecha e idea">
                        <span className="efem-date">{d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}</span>
                        <span className="efem-label">{e.label}</span>
                        <span className="efem-idea">{e.idea}</span>
                        <span className="efem-foot">
                          {cc && <span className="efem-cat" style={{ color: cc.color, background: cc.bg }}><cc.Icon size={11} /> {cc.label}</span>}
                          <span className="efem-crear"><Plus size={12} /> Crear</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })()}

          {/* Resumen del mes + presupuesto (tarjeta unificada) */}
          <div className={'mes-panel' + (overMes ? ' over' : '')}>
          <div className="cal-summary">
            <div className="sum-tile"><div className="sum-n">{mesRows.length}</div><div className="sum-l">este mes</div></div>
            <div className="sum-tile"><div className="sum-n">{totalPres}€</div><div className="sum-l"><Wallet size={11} /> gastado</div></div>
            <div className="sum-sep" />
            <div className="sum-group">
              {RED_ORDER.map((k) => { const n = mesRows.filter((r) => r.red === k).length; const r = REDES[k]
                return <span key={k} className="sum-chip" title={r.label}><r.Icon size={12} color={r.color} /> {n}</span> })}
            </div>
            <div className="sum-sep" />
            <div className="sum-group">
              {ESTADOS.map((s) => { const n = mesRows.filter((r) => r.estado === s.key).length
                return <span key={s.key} className="sum-chip" style={{ color: s.color }} title={s.label}><span className="sum-dot" style={{ background: s.color }} /> {n}</span> })}
            </div>
          </div>

          {/* Objetivo del mes */}
          {cursor && (
            <div className="obj-bar">
              <div className="obj-head">
                <span className="obj-t"><Target size={15} /> Objetivo del mes</span>
                <div className="obj-set">
                  <input className="pres-input" type="text" inputMode="numeric" placeholder="Sin fijar" value={metaInput} disabled={!puedeEditar}
                    onChange={(e) => setMetaInput(e.target.value)} onBlur={() => mesClaveCursor && setMetaMes(mesClaveCursor, metaInput)} />
                  <span className="obj-eur">publicaciones</span>
                </div>
              </div>
              {metaMes > 0 && (
                <>
                  <div className="pres-track"><div className="pres-fill" style={{ width: pctMeta + '%', background: metaCumplida ? '#0f9d58' : 'var(--v)' }} /></div>
                  <div className="pres-nums">
                    <span><b>{mesRows.length}</b> de {metaMes} publicaciones</span>
                    <span className={metaCumplida ? 'obj-ok' : ''}>{metaCumplida ? <><Check size={13} /> ¡Objetivo conseguido!</> : `Faltan ${metaMes - mesRows.length}`}</span>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Control de presupuesto mensual */}
          {cursor && (
            <div className={'pres-bar' + (overMes ? ' over' : '')}>
              <div className="pres-head">
                <span className="pres-t"><Wallet size={15} /> Presupuesto de {mesEtiqueta(cursor.y, cursor.m)}</span>
                <div className="pres-set">
                  <input className="pres-input" type="text" inputMode="numeric" placeholder="Sin fijar" value={presMesInput} disabled={!puedeEditar}
                    onChange={(e) => setPresMesInput(e.target.value)} onBlur={() => mesClaveCursor && setPresupuestoMes(mesClaveCursor, presMesInput)} />
                  <span className="pres-eur">€</span>
                </div>
              </div>
              {budgetMes > 0 && (
                <>
                  <div className="pres-track"><div className="pres-fill" style={{ width: pctGasto + '%', background: overMes ? '#c0392b' : (pctGasto >= 85 ? '#d97706' : 'var(--v)') }} /></div>
                  <div className="pres-nums">
                    <span>Gastado <b>{totalPres}€</b> de {budgetMes}€</span>
                    <span className={overMes ? 'over' : ''}>{restMes >= 0 ? <>Te quedan <b>{restMes}€</b></> : <><AlertTriangle size={13} /> Te pasas por <b>{-restMes}€</b></>}</span>
                  </div>
                </>
              )}
            </div>
          )}
          </div>

          <div className="cal">
            <div className="cal-head">
              <div className="cal-nav">
                <button onClick={() => irNav(-1)} aria-label="Anterior"><ChevronLeft size={18} /></button>
                <button onClick={() => irNav(1)} aria-label="Siguiente"><ChevronRight size={18} /></button>
              </div>
              <div className="cal-title">
                <h2>{calMode === 'semana' ? rangoSemana(weekRef) : (cursor ? mesEtiqueta(cursor.y, cursor.m) : '')}</h2>
                <span>{calMode === 'semana' ? 'Vista de semana' : `${mesRows.length} ${mesRows.length === 1 ? 'publicación' : 'publicaciones'}`}</span>
              </div>
              <div className="cal-modeseg">
                <button className={calMode === 'mes' ? 'on' : ''} onClick={() => setCalMode('mes')}>Mes</button>
                <button className={calMode === 'semana' ? 'on' : ''} onClick={() => setCalMode('semana')}>Semana</button>
              </div>
              <button className="cal-today" onClick={irHoy}>Hoy</button>
            </div>

            <div className="cal-weekdays">{WEEKDAYS.map((w) => <div key={w}>{w}</div>)}</div>

            <div className={'cal-grid' + (calMode === 'semana' ? ' sem' : '')}>
              {filas.map((week, wi) => (
                <div className="cal-week" key={wi}>
                  {week.map((d, di) => {
                    const k = dayKey(d)
                    const inMonth = calMode === 'semana' ? true : (cursor ? d.getMonth() === cursor.m : true)
                    const items = porDia[k] || []
                    const maxEv = calMode === 'semana' ? 30 : 4
                    const cls = 'cal-day' + (inMonth ? '' : ' out') + (k === today ? ' today' : '') + (di >= 5 ? ' weekend' : '') + (puedeEditar ? '' : ' ro') + (dropDay === k ? ' drop' : '')
                    return (
                      <div key={k} className={cls} onClick={() => puedeEditar && abrirComposer(k)}
                        onDragOver={puedeEditar ? (e) => { e.preventDefault(); if (dropDay !== k) setDropDay(k) } : undefined}
                        onDragLeave={puedeEditar ? () => setDropDay((d) => (d === k ? null : d)) : undefined}
                        onDrop={puedeEditar ? (e) => { e.preventDefault(); onDropDay(k) } : undefined}>
                        <div className="cal-daynum"><span>{d.getDate()}</span></div>
                        <div className="cal-events">
                          {items.slice(0, maxEv).map((r) => {
                            const rc = REDES[r.red as RedKey]; const fc = fmtCfg(r.formato); const st = estCfg(r.estado)
                            return (
                              <button key={r.id} className={'cal-ev' + (r.pagada ? ' paid' : '')} draggable={puedeEditar}
                                onDragStart={puedeEditar ? (e) => { e.stopPropagation(); dragId.current = r.id } : undefined}
                                onDragEnd={puedeEditar ? () => { dragId.current = null; setDropDay(null) } : undefined}
                                style={{ background: rc?.bg || '#eef0f6', color: rc?.ink || '#4a4560', borderLeft: `3px solid ${rc?.color || '#9a95ad'}` }}
                                title={`${r.pagada ? 'ANUNCIO · ' : ''}${st.label} · ${rc?.label || ''} · ${fc?.label || ''}${r.titulo ? ' — ' + r.titulo : ''}`}
                                onClick={(e) => { e.stopPropagation(); setDetail(r) }}>
                                {rc && <span className="cal-ev-red" style={{ background: rc.gradient }} title={rc.label}><rc.Icon size={9} color="#fff" /></span>}
                                {r.pagada && <span className="cal-ev-paid"><Megaphone size={10} /></span>}
                                <span className="cal-ev-st" style={{ background: st.color }} />
                                {fc && <span className="cal-ev-em"><fc.Icon size={12} /></span>}
                                {rc && <span className="cal-ev-name" style={{ color: rc.ink }}>{rc.label}</span>}
                                <span className="cal-ev-tx">{r.titulo || fc?.label || rc?.label}</span>
                                {(() => { const A = aprCfg(r.reaccion); return A ? <span className="cal-ev-re"><A.Icon size={12} color={A.color} /></span> : null })()}
                              </button>
                            )
                          })}
                          {items.length > maxEv && <div className="cal-more">+{items.length - maxEv} más</div>}
                          {(contDias[k] || []).slice(0, 3).map((r) => { const rc = r.red ? REDES[r.red] : null
                            return <button key={'c' + r.id} className="cal-cont" style={{ background: rc?.bg || '#fff4e0', color: rc?.ink || '#9a6a12', borderLeft: `3px solid ${rc?.color || '#d97706'}` }} title={`Anuncio en curso: ${r.titulo || ''}`} onClick={(e) => { e.stopPropagation(); setDetail(r) }}><Megaphone size={10} /> <span className="cal-ev-tx">campaña</span></button>
                          })}
                        </div>
                        {puedeEditar && items.length === 0 && <span className="cal-add"><Plus size={14} /></span>}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
            <div className="cal-hint">
              {puedeEditar
                ? <><Plus size={13} /> Haz clic en cualquier día para añadir una publicación</>
                : <><Eye size={13} /> Solo lectura · abre una publicación para valorarla, comentar y fijar presupuesto</>}
            </div>
          </div>
        </>
      )}

      {/* ==================== AGENDA (LISTA) ==================== */}
      {view === 'lista' && (
        <div className="agenda">
          {soloPend && <div className="ag-pendbar"><span><Clock size={14} /> Mostrando solo <b>pendientes de aprobar</b> ({pendientes.length})</span><span className="ag-pendbar-btns">{pendientes.length > 0 && <button className="ag-aprobar" onClick={aprobarTodas}><ThumbsUp size={13} /> Aprobar todas</button>}<button onClick={() => setSoloPend(false)}>Ver todo</button></span></div>}
          {loading ? (
            <SkeletonList />
          ) : agendaGrupos.length === 0 ? (
            <div className="repo-empty">
              <div className="repo-empty-ic"><List size={26} /></div>
              <p>Aún no hay nada planificado.</p>
              {puedeEditar && <button className="est-add" onClick={() => abrirComposer()}><CalendarPlus size={16} /> Añadir la primera</button>}
            </div>
          ) : agendaGrupos.map((g) => (
            <div key={g.k} className={'ag-day' + (g.pasado ? ' pasado' : '') + (g.k === today ? ' hoy' : '')}>
              <div className="ag-date">
                <div className="ag-date-l">{g.label}{g.k === today && <span className="ag-hoy">HOY</span>}</div>
                <span>{g.items.length} {g.items.length === 1 ? 'publicación' : 'publicaciones'}</span>
              </div>
              <div className="ag-items">
                {g.items.map((r) => {
                  const rc = r.red ? REDES[r.red] : null; const fc = fmtCfg(r.formato); const st = estCfg(r.estado)
                  return (
                    <div key={r.id} className="ag-item" onClick={() => setDetail(r)}>
                      <span className="ag-hora">{fmtHora(r.fecha!)}</span>
                      {rc && <span className="ag-red" style={{ background: rc.gradient }}><rc.Icon size={13} color="#fff" /></span>}
                      <span className="ag-main">
                        <span className="ag-title">{r.titulo || (fc ? fc.label : rc?.label)}</span>
                        <span className="ag-sub">{fc?.label}{rc ? ' · ' + rc.label : ''}{r.responsable ? ' · ' + r.responsable : ''}</span>
                      </span>
                      <span className="ag-tags">
                        {r.pagada && <span className="ag-paid" title={`Anuncio pagado${r.dias ? ' · ' + r.dias + ' días' : ''}`}><Megaphone size={13} /></span>}
                        <span className="ag-estado" style={{ color: st.color, background: st.bg }}><st.Icon size={12} /> {st.label}</span>
                        <span className="ag-quick" onClick={(e) => e.stopPropagation()}>
                          {APROB.map((a) => (
                            <button key={a.key} className={'agq' + (r.reaccion === a.key ? ' on' : '')} title={a.label}
                              onClick={() => setReaccion(r, a.key)} style={r.reaccion === a.key ? { color: a.color, background: a.bg, borderColor: a.color } : undefined}><a.Icon size={14} /></button>
                          ))}
                        </span>
                        {r.presupuesto != null && <span className="ag-pre">{r.presupuesto}€</span>}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ==================== GALERÍA ==================== */}
      {view === 'galeria' && (
        <>
          <div className="repo-gallery-bar">
            <div className="repo-chips">
              <button className={'repo-chip' + (filtroRed === 'todas' ? ' active' : '')} onClick={() => setFiltroRed('todas')}>Todas <span className="repo-chip-n">{rows.length}</span></button>
              {RED_ORDER.map((k) => {
                const r = REDES[k], active = filtroRed === k
                return (
                  <button key={k} className={'repo-chip' + (active ? ' active' : '')} onClick={() => setFiltroRed(k)}
                    style={active ? { background: r.color, borderColor: r.color, color: '#fff' } : undefined}>
                    <r.Icon size={13} color={active ? '#fff' : r.color} /> {r.label} <span className="repo-chip-n">{rows.filter((x) => x.red === k).length}</span>
                  </button>
                )
              })}
            </div>
            <div className="repo-search">
              <Search size={15} />
              <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscar…" />
            </div>
          </div>
          {filtroCamp && (
            <div className="camp-filter">
              <Megaphone size={14} /> Campaña: <b>{filtroCamp}</b>
              <button onClick={() => setFiltroCamp('')} title="Quitar filtro"><X size={14} /></button>
            </div>
          )}
          <div className="repo-chips" style={{ marginBottom: 20 }}>
            <button className={'repo-chip sm' + (filtroEstado === 'todos' ? ' active' : '')} onClick={() => setFiltroEstado('todos')}>Todos los estados</button>
            {ESTADOS.map((s) => {
              const active = filtroEstado === s.key
              return <button key={s.key} className={'repo-chip sm' + (active ? ' active' : '')} onClick={() => setFiltroEstado(s.key)}
                style={active ? { background: s.color, borderColor: s.color, color: '#fff' } : { color: s.color }}><s.Icon size={13} /> {s.label} <span className="repo-chip-n">{rows.filter((x) => x.estado === s.key).length}</span></button>
            })}
          </div>

          {loading ? (
            <SkeletonGrid />
          ) : galeria.length === 0 ? (
            <div className="repo-empty">
              <div className="repo-empty-ic"><LayoutGrid size={26} /></div>
              <p>{rows.length === 0 ? 'Aún no hay contenido planificado.' : 'Nada coincide con este filtro.'}</p>
              {rows.length === 0 && puedeEditar && <button className="est-add" onClick={() => abrirComposer()}><CalendarPlus size={16} /> Añadir la primera</button>}
            </div>
          ) : (
            grupos.map((g) => (
              <div key={g.clave} className="repo-group">
                <div className="repo-group-head"><h3>{g.label}</h3><span>{g.items.length}</span></div>
                <div className="repo-grid">
                  {g.items.map((row) => {
                    const rc = REDES[row.red as RedKey]; const fc = fmtCfg(row.formato); const st = estCfg(row.estado)
                    const chkDone = (row.checklist || []).filter((c) => c.hecho).length
                    return (
                      <article key={row.id} className="repo-item" onClick={() => setDetail(row)}>
                        <div className="repo-item-img">
                          {row.thumb || row.img_url
                            ? <><div className="img-blur" style={{ backgroundImage: `url("${row.thumb || row.img_url}")` }} /><img src={row.thumb || row.img_url!} alt={row.titulo || ''} loading="lazy" /></>
                            : <div className="repo-item-ph" style={{ background: rc?.gradient || '#6d6980' }}>{fc ? <fc.Icon size={46} color="rgba(255,255,255,.92)" /> : null}</div>}
                          <div className="repo-badges">
                            {rc && <span className="repo-badge" title={rc.label} style={{ background: rc.gradient }}><rc.Icon size={12} color="#fff" /></span>}
                            {(row.images?.length || 0) > 1 && <span className="repo-multi"><ImageIcon size={11} /> {row.images.length}</span>}
                          </div>
                          <span className="repo-item-estado" style={{ background: st.color }}><st.Icon size={11} /> {st.label}</span>
                          <span className="repo-item-date">{row.fecha ? fmtFechaCorta(row.fecha) : 'Sin fecha'}</span>
                        </div>
                        <div className="repo-item-body">
                          <div className="repo-item-tags">
                            {fc && <span className="repo-fmt-pill"><fc.Icon size={12} /> {fc.label}</span>}
                            {(() => { const C = catCfg(row.categoria); return C ? <span className="repo-cat-pill" style={{ color: C.color, background: C.bg }}><C.Icon size={12} /> {C.label}</span> : null })()}
                          </div>
                          {row.titulo && <div className="repo-item-title">{row.titulo}</div>}
                          {row.nota && <p className="repo-item-note">{row.nota}</p>}
                          <div className="repo-fb-row">
                            {row.pagada && <span className="repo-fb paid"><Megaphone size={11} /> Anuncio{row.dias ? ` · ${row.dias}d` : ''}</span>}
                            {(() => { const A = aprCfg(row.reaccion); return A ? <span className="repo-fb" style={{ background: A.bg, color: A.color }}><A.Icon size={11} /> {A.label}</span> : null })()}
                            {row.presupuesto != null && <span className="repo-fb"><Euro size={11} /> {row.presupuesto}€</span>}
                            {row.dias != null && <span className="repo-fb"><CalendarClock size={11} /> {row.dias}d</span>}
                            {(row.comentarios || []).length > 0 && <span className="repo-fb"><MessageSquare size={11} /> {row.comentarios.length}</span>}
                            {(row.checklist || []).length > 0 && <span className="repo-fb"><ListChecks size={11} /> {chkDone}/{row.checklist.length}</span>}
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </>
      )}

      {/* ==================== PARRILLA IG ==================== */}
      {view === 'parrilla' && (
        <div className="par-wrap">
          {parrillaIG.length > 0 && (
            <button className="par-dl" onClick={descargarParrilla} disabled={descImg} title="Descargar la parrilla como imagen para enviarla">
              {descImg ? <Loader2 size={15} className="repo-spin" /> : <Download size={15} />} Descargar como imagen
            </button>
          )}
          <div className="par-phone">
            <div className="par-profile">
              <span className="par-avatar" style={avatarStyle} />
              <div className="par-pmeta">
                <b>{PV_USER}</b>
                <div className="par-stats">
                  <span><b>{parrillaIG.length}</b> {parrillaIG.length === 1 ? 'publicación' : 'publicaciones'} planificadas</span>
                </div>
              </div>
            </div>
            <div className="par-bio">DKV Espacio de Salud · Cuidamos de tu salud<br /><span>Así se verá tu feed con lo planificado</span></div>
            <div className="par-tabs"><span className="on"><LayoutGrid size={16} /></span></div>
            {parrillaIG.length === 0 ? (
              <div className="par-empty"><IgIcon size={30} /><p>Aún no hay publicaciones de Instagram.</p></div>
            ) : (
              <div className="par-grid">
                {parrillaIG.map((r) => {
                  const cover = r.thumb || r.img_url
                  const fc = fmtCfg(r.formato)
                  return (
                    <button key={r.id} className="par-cell" onClick={() => setDetail(r)} title={r.titulo || fc?.label || ''}>
                      {cover ? <img src={cover} alt={r.titulo || ''} loading="lazy" /> : <div className="par-ph" style={{ background: REDES.instagram.gradient }}>{fc ? <fc.Icon size={22} color="rgba(255,255,255,.9)" /> : null}</div>}
                      {(r.images?.length || 0) > 1 && <span className="par-multi"><GalleryHorizontalEnd size={13} color="#fff" /></span>}
                      {r.formato === 'reel' && <span className="par-multi"><Video size={13} color="#fff" /></span>}
                      {r.estado !== 'publicado' && <span className="par-plan">Planificado</span>}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
          <p className="par-foot">Vista de cómo quedará tu perfil de Instagram. Las publicaciones más recientes aparecen arriba. Toca cualquiera para ver el detalle.</p>
        </div>
      )}

      {/* ==================== INFORMES ==================== */}
      {view === 'informes' && (
        <div className="inf">
          <div className="inf-kpis">
            <div className="inf-kpi"><div className="k-n">{rows.length}</div><div className="k-l">publicaciones</div></div>
            <div className="inf-kpi"><div className="k-n">{ideas.length}</div><div className="k-l">ideas sin fecha</div></div>
            <div className="inf-kpi"><div className="k-n">{presTotalGlobal}€</div><div className="k-l">presupuesto total</div></div>
            <div className="inf-kpi"><div className="k-n">{rows.filter((r) => r.estado === 'publicado').length}</div><div className="k-l">publicadas</div></div>
          </div>

          <div className="inf-grid">
            <div className="inf-card wide">
              <h3><Activity size={13} style={{ verticalAlign: '-2px' }} /> Rendimiento real (métricas a mano)</h3>
              {!hayMetricas ? <span className="inf-note">Aún no has metido métricas. Ábrelas en cada publicación, apartado “Métricas reales”.</span> : (
                <div className="met-tiles">
                  {metTotales.map((m) => (
                    <div key={m.key} className="met-tile"><m.Icon size={16} color="var(--v)" /><div className="mt-n">{fmtNum(m.total)}</div><div className="mt-l">{m.label}</div></div>
                  ))}
                </div>
              )}
            </div>
            <div className="inf-card wide">
              <h3><Star size={13} style={{ verticalAlign: '-2px' }} /> Mejores publicaciones</h3>
              {topPubs.length === 0 ? <span className="inf-note">Mete métricas en tus publicaciones para ver el ranking.</span> : (
                <div className="top-list">
                  {topPubs.map((r, i) => { const rc = r.red ? REDES[r.red] : null; const v = valorPub(r)
                    return (
                      <button key={r.id} className="top-row" onClick={() => setDetail(r)}>
                        <span className="top-n">{i + 1}</span>
                        {rc && <span className="top-red" style={{ background: rc.gradient }}><rc.Icon size={12} color="#fff" /></span>}
                        <span className="top-tit">{r.titulo || fmtCfg(r.formato)?.label || rc?.label}</span>
                        <span className="top-val">{fmtNum(v)} <small>{r.metricas?.alcance ? 'alcance' : r.metricas?.likes ? 'me gusta' : 'vistas'}</small></span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
            <div className="inf-card">
              <h3>Por red social</h3>
              {infRedes.map(({ k, n }) => { const r = REDES[k]; const pct = rows.length ? Math.round((n / rows.length) * 100) : 0
                return (
                  <div key={k} className="inf-row">
                    <span className="inf-lbl"><r.Icon size={14} color={r.color} /> {r.label}</span>
                    <div className="inf-bar"><div style={{ width: pct + '%', background: r.gradient }} /></div>
                    <span className="inf-val">{n}</span>
                  </div>
                )
              })}
            </div>

            <div className="inf-card">
              <h3>Por estado</h3>
              {infEstados.map(({ s, n }) => { const pct = rows.length ? Math.round((n / rows.length) * 100) : 0
                return (
                  <div key={s.key} className="inf-row">
                    <span className="inf-lbl"><s.Icon size={14} color={s.color} /> {s.label}</span>
                    <div className="inf-bar"><div style={{ width: pct + '%', background: s.color }} /></div>
                    <span className="inf-val">{n}</span>
                  </div>
                )
              })}
            </div>

            <div className="inf-card">
              <h3>Valoración del jefe</h3>
              {infAprob.map(({ a, n }) => { const base = rows.filter((r) => r.reaccion).length; const pct = base ? Math.round((n / base) * 100) : 0
                return (
                  <div key={a.key} className="inf-row">
                    <span className="inf-lbl"><a.Icon size={14} color={a.color} /> {a.label}</span>
                    <div className="inf-bar"><div style={{ width: pct + '%', background: a.color }} /></div>
                    <span className="inf-val">{n}</span>
                  </div>
                )
              })}
              <div className="inf-note">Sin valorar: {rows.filter((r) => !r.reaccion).length}</div>
            </div>

            <div className="inf-card">
              <h3>Por formato</h3>
              <div className="inf-chips">
                {infFormatos.length === 0 ? <span className="inf-note">Sin datos.</span>
                  : infFormatos.map(({ k, n }) => { const F = FORMATOS[k]; return <span key={k} className="inf-chip"><F.Icon size={13} /> {F.label} <b>{n}</b></span> })}
              </div>
            </div>

            <div className="inf-card wide">
              <h3><Megaphone size={13} style={{ verticalAlign: '-2px' }} /> Por campaña</h3>
              {infCampanias.length === 0 ? <span className="inf-note">Asigna una campaña a tus publicaciones (en el formulario) para verlas agrupadas aquí.</span> : (
                <div className="camp-list">
                  {infCampanias.map(({ c, n, presu, alcance }) => (
                    <button key={c} className={'camp-row' + (filtroCamp === c ? ' on' : '')} onClick={() => { setFiltroCamp(filtroCamp === c ? '' : c); setView('galeria') }} title="Ver estas publicaciones en la galería">
                      <span className="camp-name"><Megaphone size={13} /> {c}</span>
                      <span className="camp-mets">
                        <span>{n} {n === 1 ? 'publicación' : 'publicaciones'}</span>
                        {presu > 0 && <span className="camp-eu">{fmtNum(presu)}€</span>}
                        {alcance > 0 && <span className="camp-al">{fmtNum(alcance)} alcance</span>}
                        {presu > 0 && alcance > 0 && <span className="camp-cpm" title="Coste por cada 1.000 personas alcanzadas">{(presu / alcance * 1000).toFixed(2)}€ / 1.000</span>}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="inf-card wide">
              <h3><ArrowLeftRight size={13} style={{ verticalAlign: '-2px' }} /> Comparativa mes a mes</h3>
              {infComparativa.length === 0 ? <span className="inf-note">Aún no hay publicaciones con fecha para comparar.</span> : (
                <div className="cmp-table">
                  <div className="cmp-row cmp-head">
                    <span>Mes</span><span>Publicaciones</span><span>Presupuesto</span><span>Alcance</span><span>Interacciones</span>
                  </div>
                  {infComparativa.map((m) => {
                    const Delta = ({ d }: { d: number | null }) => d == null ? <i className="cmp-d none">—</i>
                      : d > 0 ? <i className="cmp-d up"><TrendingUp size={11} /> {d}%</i>
                      : d < 0 ? <i className="cmp-d down"><TrendingUp size={11} style={{ transform: 'scaleY(-1)' }} /> {d}%</i>
                      : <i className="cmp-d none">0%</i>
                    return (
                      <div key={m.clave} className="cmp-row">
                        <span className="cmp-mes">{m.label}</span>
                        <span><b>{m.n}</b> <Delta d={m.dN} /></span>
                        <span><b>{fmtNum(m.presu)}€</b> <Delta d={m.dPresu} /></span>
                        <span><b>{m.alcance ? fmtNum(m.alcance) : '—'}</b> {m.alcance ? <Delta d={m.dAlc} /> : null}</span>
                        <span><b>{m.interac ? fmtNum(m.interac) : '—'}</b> {m.interac ? <Delta d={m.dInt} /> : null}</span>
                      </div>
                    )
                  })}
                  <div className="inf-note" style={{ marginTop: 10 }}>La variación (↑/↓ %) compara cada mes con el mes anterior. Alcance e interacciones salen de las métricas que metes a mano en cada publicación.</div>
                </div>
              )}
            </div>

            <div className="inf-card wide">
              <h3>Publicaciones por mes</h3>
              {infMeses.length === 0 ? <span className="inf-note">Aún no hay publicaciones con fecha.</span> : (
                <div className="inf-months">
                  {infMeses.map((m) => (
                    <div key={m.clave} className="inf-month">
                      <div className="inf-mbar"><div style={{ height: Math.round((m.n / maxMes) * 100) + '%' }}><span>{m.n}</span></div></div>
                      <div className="inf-mlbl">{m.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== COMPOSER (crear / editar) ==================== */}
      {openComposer && (
        <div className="est-modal" onClick={() => !saving && setOpenComposer(false)}>
          <div className="est-modal-card wide" onClick={(e) => e.stopPropagation()}>
            <div className="est-modal-head">
              <div><h3>{editId ? 'Editar publicación' : 'Planificar publicación'}</h3><small>Elige red y formato, ponle fecha y guárdala en el calendario.</small></div>
              <button onClick={() => setOpenComposer(false)}><X size={18} /></button>
            </div>
            <div className="est-modal-split">
            <div className="est-modal-body">
              {!editId && (
                <div className="plant-bar">
                  <span className="plant-lbl">Plantillas</span>
                  {plantillas.length === 0 ? <span className="plant-empty">Guarda una para reutilizarla</span>
                    : plantillas.map((p) => (
                      <span key={p.id} className="plant-chip">
                        <button onClick={() => usarPlantilla(p)}>{p.nombre}</button>
                        <button className="plant-x" onClick={() => borrarPlantilla(p)} title="Borrar plantilla"><X size={11} /></button>
                      </span>
                    ))}
                  <button className="plant-save" onClick={guardarPlantilla}><Plus size={13} /> Guardar como plantilla</button>
                </div>
              )}
              <div className="repo-field">
                <label>Red social</label>
                <div className="repo-redes">
                  {RED_ORDER.map((k) => {
                    const r = REDES[k], on = red === k
                    return (
                      <button key={k} type="button" className={'repo-red' + (on ? ' on' : '')} onClick={() => elegirRed(k)}
                        style={on ? { borderColor: r.color, background: r.bg, color: r.color } : undefined}>
                        <r.Icon size={17} color={on ? r.color : '#8a9793'} /> <span>{r.label}</span>{on && <Check size={14} />}
                      </button>
                    )
                  })}
                </div>
              </div>

              {red && (
                <div className="repo-field" style={{ marginTop: 18 }}>
                  <label>Formato</label>
                  <div className="repo-cats">
                    {formatosDisponibles.map((fk) => {
                      const f = FORMATOS[fk], on = formato === fk
                      return (
                        <button key={fk} type="button" className={'repo-cat' + (on ? ' on' : '')} onClick={() => setFormato(fk)}
                          style={on ? { borderColor: REDES[red].color, background: REDES[red].bg, color: REDES[red].color } : undefined}>
                          <f.Icon size={15} /> {f.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              <div className="repo-field" style={{ marginTop: 18 }}>
                <label>Estado</label>
                <div className="repo-cats">
                  {ESTADOS.map((s) => {
                    const on = estado === s.key
                    return <button key={s.key} type="button" className={'repo-cat' + (on ? ' on' : '')} onClick={() => setEstado(s.key)}
                      style={on ? { borderColor: s.color, background: s.bg, color: s.color } : undefined}><s.Icon size={15} /> {s.label}</button>
                  })}
                </div>
              </div>

              <div className="repo-fields" style={{ marginTop: 18 }}>
                <div className="repo-field">
                  <label><Clock size={13} /> Fecha y hora</label>
                  <input type="datetime-local" className="repo-input" value={fecha} disabled={sinFecha} onChange={(e) => setFecha(e.target.value)} style={sinFecha ? { opacity: 0.45 } : undefined} />
                  {red && !sinFecha && HORAS_SUGERIDAS[red] && (
                    <div className="hora-sug">
                      <span><Clock size={11} /> Mejor hora en {REDES[red].label}:</span>
                      {HORAS_SUGERIDAS[red].map((h) => (
                        <button key={h} type="button" className={'hora-chip' + (fecha.slice(11, 16) === h ? ' on' : '')} onClick={() => setFecha(fecha.slice(0, 10) + 'T' + h)}>{h}</button>
                      ))}
                    </div>
                  )}
                  <label className="sinfecha-chk"><input type="checkbox" checked={sinFecha} onChange={(e) => setSinFecha(e.target.checked)} /> Sin fecha — guardar en el banco de ideas</label>
                </div>
                <div className="repo-field grow">
                  <label>Título / idea (opcional)</label>
                  <input className="repo-input" placeholder="Ej. Antes y después blanqueamiento" value={titulo} maxLength={80} onChange={(e) => setTitulo(e.target.value)} />
                </div>
              </div>

              <div className="repo-field" style={{ marginTop: 18 }}>
                <label>Categoría (opcional)</label>
                <div className="repo-cats">
                  {CATEGORIAS.map((c) => {
                    const on = categoria === c.key
                    return (
                      <button key={c.key} type="button" className={'repo-cat' + (on ? ' on' : '')} onClick={() => setCategoria(on ? '' : c.key)}
                        style={on ? { borderColor: c.color, background: c.bg, color: c.color } : undefined}><c.Icon size={15} /> {c.label}</button>
                    )
                  })}
                </div>
              </div>

              <div className="repo-field" style={{ marginTop: 18 }}>
                <label>Campaña (opcional)</label>
                <input className="repo-input" list="est-campanias" placeholder="Ej.: Verano 2026, FAMEDIC, Autónomos…" value={campania} onChange={(e) => setCampania(e.target.value)} />
                <datalist id="est-campanias">{campaniasExistentes.map((c) => <option key={c} value={c} />)}</datalist>
                <small className="repo-hint">Agrupa publicaciones bajo una misma campaña para ver su presupuesto y resultados juntos.</small>
              </div>

              <div className="repo-field" style={{ marginTop: 18 }}>
                <label>Etiqueta / tema (opcional)</label>
                <input className="repo-input" list="est-temas" placeholder="Ej.: Dental, Familiar, Autónomos, Prevención…" value={tema} onChange={(e) => setTema(e.target.value)} />
                <datalist id="est-temas">{temasExistentes.map((t) => <option key={t} value={t} />)}</datalist>
                <small className="repo-hint">Clasifica por asunto para encontrarlas fácil en la galería.</small>
              </div>

              {(formato === 'reel' || formato === 'video' || formato === 'historia') && (
                <div className="repo-field" style={{ marginTop: 18 }}>
                  <label><Clapperboard size={13} /> Guion por escenas (opcional)</label>
                  {guion.length > 0 && (
                    <div className="guion-list">
                      {guion.map((esc, i) => (
                        <div key={i} className="guion-item">
                          <span className="guion-n">{i + 1}</span>
                          <span className="guion-tx">{esc}</span>
                          <button type="button" className="guion-del" onClick={() => setGuion((g) => g.filter((_, j) => j !== i))} title="Quitar escena"><X size={13} /></button>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="chk-add" style={{ marginTop: guion.length ? 8 : 0 }}>
                    <input className="repo-input" placeholder={`Escena ${guion.length + 1}: qué se ve / qué se dice…`} value={nuevaEscena}
                      onChange={(e) => setNuevaEscena(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter' && nuevaEscena.trim()) { e.preventDefault(); setGuion((g) => [...g, nuevaEscena.trim()]); setNuevaEscena('') } }} />
                    <button type="button" onClick={() => { if (nuevaEscena.trim()) { setGuion((g) => [...g, nuevaEscena.trim()]); setNuevaEscena('') } }}><Plus size={14} /></button>
                  </div>
                  <small className="repo-hint">Divide el vídeo en escenas para tenerlo claro al grabar.</small>
                </div>
              )}

              <div className="repo-field" style={{ marginTop: 18 }}>
                <label>Anuncio pagado</label>
                <label className={'pago-toggle' + (pagada ? ' on' : '')}>
                  <input type="checkbox" checked={pagada} onChange={(e) => setPagada(e.target.checked)} />
                  <Megaphone size={15} /> Es una publicación pagada (anuncio)
                </label>
                {pagada && (
                  <div className="pago-dias">
                    <span>Durará</span>
                    <input className="repo-input" type="text" inputMode="numeric" placeholder="7" value={pagDias} onChange={(e) => setPagDias(e.target.value)} style={{ width: 62, textAlign: 'center' }} />
                    <span>días</span>
                    {[3, 7, 14, 30].map((d) => <button key={d} type="button" className={'pago-quick' + (pagDias === String(d) ? ' on' : '')} onClick={() => setPagDias(String(d))}>{d}</button>)}
                  </div>
                )}
              </div>

              <div className="repo-field" style={{ marginTop: 18 }}>
                <div className="repo-label-row">
                  <label>Nota / pie de foto (opcional)</label>
                  <div style={{ position: 'relative', display: 'flex', gap: 7 }}>
                    <button type="button" className="ia-btn hash" onClick={() => setMenuHash((v) => !v)} title="Hashtags guardados"><Hash size={13} /> Hashtags</button>
                    {nota.trim() && (
                      <button type="button" className="ia-btn mejora" onClick={mejorarIA} disabled={iaLoading} title="Mejorar el texto actual con IA">
                        {iaLoading ? <Loader2 size={13} className="repo-spin" /> : <Sparkles size={13} />} Mejorar
                      </button>
                    )}
                    <button type="button" className="ia-btn" onClick={generarIA} disabled={iaLoading} title="Generar el texto con IA">
                      {iaLoading ? <Loader2 size={13} className="repo-spin" /> : <Wand2 size={13} />} Generar con IA
                    </button>
                    {menuHash && (
                      <div className="hash-menu" onMouseLeave={() => setMenuHash(false)}>
                        <div className="hash-menu-h">Insertar hashtags guardados</div>
                        {hashSets.length === 0 ? <div className="hash-empty">Aún no tienes sets guardados.</div>
                          : hashSets.map((h) => (
                            <div key={h.id} className="hash-item">
                              <button onClick={() => insertarHashtags(h)}>{h.nombre}</button>
                              <button className="hash-del" onClick={() => borrarHashSet(h)}><X size={11} /></button>
                            </div>
                          ))}
                        <button className="hash-save" onClick={guardarHashtags}><Plus size={12} /> Guardar los # de esta nota</button>
                      </div>
                    )}
                  </div>
                </div>
                <textarea className="repo-input" rows={3} placeholder="Texto que acompañará, hashtags, guion del reel…" value={nota} maxLength={600} onChange={(e) => setNota(e.target.value)} />
              </div>

              <div className="repo-fields" style={{ marginTop: 18 }}>
                <div className="repo-field grow">
                  <label>Enlace de referencia (opcional)</label>
                  <input className="repo-input" placeholder="Canva, Drive, Figma…" value={enlaces} onChange={(e) => setEnlaces(e.target.value)} />
                </div>
                <div className="repo-field">
                  <label>Responsable (opcional)</label>
                  <input className="repo-input" placeholder="¿Quién se encarga?" value={responsable} maxLength={40} onChange={(e) => setResponsable(e.target.value)} />
                </div>
              </div>

              <div className="repo-field" style={{ marginTop: 18 }}>
                <label>Imágenes de referencia (opcional · varias = carrusel)</label>
                {keptImgs.length === 0 && pending.length === 0 ? (
                  <label className="repo-drop sm">
                    <input type="file" accept="image/*" multiple hidden onChange={(e) => { addFiles(e.target.files); e.target.value = '' }} />
                    <div className="repo-drop-ic"><Upload size={18} /></div>
                    <b>Sube una o varias imágenes</b>
                    <small>La primera será la portada</small>
                  </label>
                ) : (
                  <div className="repo-pending">
                    {keptImgs.map((im, i) => (
                      <div key={'k' + i} className="repo-pcard">{i === 0 && <span className="pcard-cover">Portada</span>}<img src={im.thumb || im.url} alt="" /><button className="repo-px" onClick={() => setKeptImgs((prev) => prev.filter((_, j) => j !== i))}><X size={13} /></button></div>
                    ))}
                    {pending.map((p, i) => (
                      <div key={p.id} className="repo-pcard">{keptImgs.length === 0 && i === 0 && <span className="pcard-cover">Portada</span>}<img src={p.src} alt="" /><button className="repo-px" onClick={() => removePending(p.id)}><X size={13} /></button></div>
                    ))}
                    <label className="repo-pcard add"><input type="file" accept="image/*" multiple hidden onChange={(e) => { addFiles(e.target.files); e.target.value = '' }} /><Plus size={20} /></label>
                  </div>
                )}
                {mediosBiblioteca.length > 0 && (
                  <>
                    <button type="button" className="bib-toggle" onClick={() => setBibOpen((v) => !v)}><GalleryHorizontalEnd size={13} /> {bibOpen ? 'Ocultar biblioteca' : 'Reutilizar de la biblioteca'} <span className="bib-n">{mediosBiblioteca.length}</span></button>
                    {bibOpen && (
                      <div className="bib-grid">
                        {mediosBiblioteca.map((m) => (
                          <button key={m.url} type="button" className="bib-img" title="Añadir esta imagen" onClick={() => setKeptImgs((prev) => prev.some((k) => k.url === m.url) ? prev : [...prev, { url: m.url, path: null, thumb: m.thumb }])}>
                            <img src={m.thumb || m.url} alt="" loading="lazy" /><span className="bib-plus"><Plus size={13} color="#fff" /></span>
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
            <aside className="est-modal-pv">
              <div className="est-pv-label"><Eye size={12} /> Cómo se verá</div>
              {red && formato
                ? <Preview red={red} formato={formato} titulo={titulo} nota={nota} cover={pending[0]?.src || keptImgs[0]?.thumb || keptImgs[0]?.url || null} />
                : <div className="est-pv-empty">Elige red y formato para ver la vista previa</div>}
            </aside>
            </div>
            <div className="est-modal-foot">
              <button className="repo-btn ghost" onClick={() => setOpenComposer(false)}>Cancelar</button>
              <button className="repo-archive-btn slim" onClick={guardar} disabled={saving || !red || !formato}>
                {saving ? <Loader2 size={16} className="repo-spin" /> : editId ? <Check size={15} /> : <Send size={15} />}
                {saving ? 'Guardando…' : editId ? 'Guardar cambios' : 'Añadir al calendario'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== DETALLE ==================== */}
      {detail && (() => {
        const rc = REDES[detail.red as RedKey]; const fc = fmtCfg(detail.formato); const cc = catCfg(detail.categoria); const st = estCfg(detail.estado)
        const imgs: ImgItem[] = detail.images?.length ? detail.images : (detail.img_url ? [{ url: detail.img_url, path: detail.img_path, thumb: detail.thumb }] : [])
        const mainImg = imgs[Math.min(detImg, imgs.length - 1)]
        return (
          <div className="repo-lb" onClick={() => setDetail(null)}>
            <button className="repo-lb-x" onClick={() => setDetail(null)}><X size={20} /></button>
            <div className="repo-lb-inner" onClick={(e) => e.stopPropagation()}>
              <div className="lb-left">
                <div className="lb-toggle">
                  <button className={detMode === 'preview' ? 'on' : ''} onClick={() => setDetMode('preview')}><Eye size={13} /> Vista previa</button>
                  <button className={detMode === 'imagen' ? 'on' : ''} onClick={() => setDetMode('imagen')}><ImageIcon size={13} /> {imgs.length > 1 ? 'Imágenes' : 'Imagen'}</button>
                </div>
                {detMode === 'preview' ? (
                  <div className="lb-pvwrap">
                    <Preview red={detail.red} formato={detail.formato} titulo={detail.titulo} nota={detail.nota} cover={mainImg?.url || null} metricas={detail.metricas} />
                  </div>
                ) : imgs.length ? (
                  <div className="lb-media">
                    <div className="lb-stage">
                      <div className="lb-stage-blur" style={{ backgroundImage: `url("${mainImg.url}")` }} />
                      <img src={mainImg.url} alt={detail.titulo || ''} />
                      {imgs.length > 1 && (
                        <>
                          <button className="lb-nav prev" onClick={() => setDetImg((i) => (i - 1 + imgs.length) % imgs.length)} aria-label="Anterior"><ChevronLeft size={22} /></button>
                          <button className="lb-nav next" onClick={() => setDetImg((i) => (i + 1) % imgs.length)} aria-label="Siguiente"><ChevronRight size={22} /></button>
                          <div className="lb-count">{detImg + 1} / {imgs.length}</div>
                        </>
                      )}
                    </div>
                    {imgs.length > 1 && (
                      <div className="lb-thumbstrip">
                        <div className="lb-thlabel"><ImageIcon size={13} /> {imgs.length} imágenes · toca para cambiar</div>
                        <div className="lb-thumbs">
                          {imgs.map((im, i) => (
                            <button key={i} className={'lb-th' + (i === detImg ? ' on' : '')} onClick={() => setDetImg(i)}><img src={im.thumb || im.url} alt="" /></button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : <div className="repo-lb-ph" style={{ background: rc?.gradient || '#6d6980' }}>{fc ? <fc.Icon size={92} color="rgba(255,255,255,.92)" /> : null}</div>}
              </div>
              <div className="repo-lb-meta">
                <div className="repo-lb-redes">
                  {rc && <span style={{ background: rc.gradient }}><rc.Icon size={13} color="#fff" /> {rc.label}</span>}
                  {fc && <span style={{ background: '#2a2436' }}><fc.Icon size={13} /> {fc.label}</span>}
                  {cc && <span style={{ background: cc.color }}><cc.Icon size={13} /> {cc.label}</span>}
                </div>
                <div className="repo-lb-fecha-l"><CalendarDays size={14} /> {detail.fecha ? `${fmtFechaLarga(detail.fecha)} · ${fmtHora(detail.fecha)}` : 'Sin fecha · es una idea del banco'}</div>
                {detail.responsable && <div className="repo-lb-resp"><span className="resp-av">{detail.responsable.slice(0, 2).toUpperCase()}</span> Responsable: <b>{detail.responsable}</b></div>}
                {detail.pagada && <div className="paid-badge"><Megaphone size={14} /> Anuncio pagado{detail.dias ? ` · ${detail.dias} ${detail.dias === 1 ? 'día' : 'días'}` : ''}{detail.fecha && detail.dias ? ` · ${rangoFechas(detail.fecha, detail.dias)}` : ''}</div>}
                {detail.titulo && <h4>{detail.titulo}</h4>}
                {detail.nota && <p>{detail.nota}</p>}
                {detail.enlaces && <a className="repo-lb-link" href={detail.enlaces.startsWith('http') ? detail.enlaces : `https://${detail.enlaces}`} target="_blank" rel="noreferrer"><ExternalLink size={13} /> Ver referencia</a>}
                {(detail.campania || detail.tema) && (
                  <div className="repo-lb-tags">
                    {detail.campania && <span className="lb-tag camp"><Megaphone size={12} /> {detail.campania}</span>}
                    {detail.tema && <span className="lb-tag tema"><Tag size={12} /> {detail.tema}</span>}
                  </div>
                )}
                {detail.guion?.length > 0 && (
                  <div className="repo-sec">
                    <div className="repo-sec-t"><Clapperboard size={13} /> Guion por escenas</div>
                    <div className="guion-list">
                      {detail.guion.map((esc, i) => <div key={i} className="guion-item"><span className="guion-n">{i + 1}</span><span className="guion-tx">{esc}</span></div>)}
                    </div>
                  </div>
                )}

                {/* Estado */}
                <div className="repo-sec">
                  <div className="repo-sec-t">Estado</div>
                  <div className="repo-estados">
                    {ESTADOS.map((s) => {
                      const on = detail.estado === s.key
                      return <button key={s.key} className={'est-pill' + (on ? ' on' : '')} disabled={!puedeEditar}
                        onClick={() => setEstadoRow(detail, s.key)} style={on ? { borderColor: s.color, background: s.bg, color: s.color } : undefined}><s.Icon size={14} /> {s.label}</button>
                    })}
                  </div>
                </div>

                {/* Aprobación del jefe */}
                <div className="repo-sec">
                  <div className="repo-sec-t">Valoración del jefe</div>
                  <div className="repo-aprob">
                    {APROB.map((a) => {
                      const on = detail.reaccion === a.key
                      return <button key={a.key} className={'apr-btn' + (on ? ' on' : '')} onClick={() => setReaccion(detail, a.key)}
                        style={on ? { borderColor: a.color, background: a.bg, color: a.color } : undefined}><a.Icon size={15} /> {a.label}</button>
                    })}
                  </div>
                  <div className="repo-fb-fields">
                    <div className="repo-field"><label><Euro size={13} /> Presupuesto (€)</label>
                      <input className="repo-input" type="number" min={0} inputMode="decimal" placeholder="Ej. 50" value={fbPres} onChange={(e) => setFbPres(e.target.value)} onBlur={() => guardarPresupuesto(detail, fbPres)} /></div>
                    <div className="repo-field"><label><CalendarClock size={13} /> Días</label>
                      <input className="repo-input" type="number" min={0} placeholder="Ej. 7" value={fbDias} onChange={(e) => setFbDias(e.target.value)} onBlur={() => guardarNum(detail, 'dias', fbDias)} /></div>
                  </div>
                  <label className={'pago-toggle sm' + (detail.pagada ? ' on' : '')} style={{ marginTop: 4 }}>
                    <input type="checkbox" checked={detail.pagada} disabled={!puedeEditar} onChange={() => fbUpdate(detail, { pagada: !detail.pagada }, !detail.pagada ? 'Marcó como anuncio pagado' : 'Quitó el anuncio pagado')} />
                    <Megaphone size={14} /> Marcar como anuncio pagado
                  </label>
                </div>

                {/* Checklist de producción */}
                <div className="repo-sec">
                  <div className="repo-sec-t"><ListChecks size={13} /> Tareas de producción</div>
                  {(detail.checklist || []).map((c) => (
                    <div key={c.id} className="chk-item">
                      <button className={'chk-box' + (c.hecho ? ' on' : '')} disabled={!puedeEditar} onClick={() => toggleChk(detail, c.id)}>{c.hecho && <Check size={12} />}</button>
                      <span className={c.hecho ? 'done' : ''}>{c.texto}</span>
                      {puedeEditar && <button className="chk-del" onClick={() => removeChk(detail, c.id)}><X size={12} /></button>}
                    </div>
                  ))}
                  {puedeEditar && (
                    <div className="chk-add">
                      <input className="repo-input" placeholder="Añadir tarea (grabar, editar, subir…)" value={nuevoChk}
                        onChange={(e) => setNuevoChk(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') addChk(detail) }} />
                      <button onClick={() => addChk(detail)}><Plus size={15} /></button>
                    </div>
                  )}
                  {!puedeEditar && (detail.checklist || []).length === 0 && <div className="repo-muted">Sin tareas.</div>}
                </div>

                {/* Métricas reales (a mano) */}
                <div className="repo-sec">
                  <div className="repo-sec-t"><Activity size={13} /> Métricas reales</div>
                  <div className="met-grid">
                    {METRICAS.map((m) => (
                      <label key={m.key} className="met-item">
                        <span className="met-lbl"><m.Icon size={13} /> {m.label}</span>
                        <input className="met-input" type="text" inputMode="numeric" placeholder="—" disabled={!puedeEditar}
                          value={fbMet[m.key] ?? ''} onChange={(e) => setFbMet((p) => ({ ...p, [m.key]: e.target.value }))} onBlur={() => guardarMetrica(detail, m.key, fbMet[m.key] ?? '')} />
                      </label>
                    ))}
                  </div>
                  <div className="repo-muted">{puedeEditar ? 'Métrelas a mano (las redes no están conectadas). Se suman en Informes.' : 'Métricas registradas por el equipo.'}</div>
                </div>

                {/* Comentarios */}
                <div className="repo-sec">
                  <div className="repo-sec-t"><MessageSquare size={13} /> Comentarios</div>
                  {(detail.comentarios || []).length === 0 && <div className="repo-muted">Aún no hay comentarios. Escribe el primero.</div>}
                  {(detail.comentarios || []).map((c, i) => (
                    <div key={i} className="com-item">
                      <div className="com-av">{cortarMail(c.autor).slice(0, 2).toUpperCase()}</div>
                      <div className="com-body">
                        <div className="com-head"><b>{cortarMail(c.autor)}</b><span>{fmtRel(c.fecha)}</span></div>
                        {c.img != null && <span className="com-img"><ImageIcon size={10} /> Sobre la imagen {c.img + 1}</span>}
                        <p>{c.texto}</p>
                      </div>
                    </div>
                  ))}
                  {imgs.length > 1 && (
                    <div className="com-sobre">
                      <span>Comentar sobre:</span>
                      <button className={comImg == null ? 'on' : ''} onClick={() => setComImg(null)}>General</button>
                      {imgs.map((_, i) => <button key={i} className={comImg === i ? 'on' : ''} onClick={() => setComImg(i)}>Imagen {i + 1}</button>)}
                    </div>
                  )}
                  <div className="chk-add">
                    <input className="repo-input" placeholder={comImg != null ? `Comentario sobre la imagen ${comImg + 1}…` : 'Escribe un comentario…'} value={nuevoCom}
                      onChange={(e) => setNuevoCom(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') addComentario(detail) }} />
                    <button onClick={() => addComentario(detail)}><Send size={14} /></button>
                  </div>
                </div>

                {/* Historial de cambios */}
                {(detail.historial || []).length > 0 && (
                  <div className="repo-sec">
                    <div className="repo-sec-t"><History size={13} /> Historial de cambios</div>
                    <div className="hist-list">
                      {[...detail.historial].reverse().slice(0, 15).map((h, i) => (
                        <div key={i} className="hist-item">
                          <span className="hist-dot" />
                          <div className="hist-body"><span className="hist-acc">{h.accion}</span><span className="hist-meta">{cortarMail(h.autor)} · {fmtRel(h.fecha)}</span></div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {detail.estado === 'publicado'
                  ? <div className="repo-publicado"><CheckCircle2 size={16} /> Publicado en Instagram</div>
                  : puedeEditar && esPublicable(detail) && (
                    <button className="repo-publicar" onClick={() => publicarAhora(detail)} disabled={publicando} title={detail.reaccion === 'like' ? 'Publicar de verdad en Instagram' : 'Recomendable que el jefe lo apruebe antes'}>
                      {publicando ? <Loader2 size={16} className="repo-spin" /> : <IgIcon size={16} color="#fff" />} Publicar ahora en Instagram
                    </button>
                  )}

                <button className="repo-wa" onClick={() => compartirWhatsApp(detail)} title="Enviar la foto y el texto por WhatsApp para pedir opinión">
                  <WaIcon size={17} color="#fff" /> Compartir por WhatsApp
                </button>

                <div className="repo-lb-actions">
                  {puedeEditar && <button onClick={() => abrirEditar(detail)}><Pencil size={15} /> Editar</button>}
                  {puedeEditar && <button onClick={() => duplicar(detail)}><Copy size={15} /> Duplicar</button>}
                  {detail.img_url && <button onClick={() => descargar(detail.img_url!, `${(detail.titulo || 'contenido').replace(/\s+/g, '-')}.jpg`)}><Download size={15} /> Descargar</button>}
                  {puedeEditar && <button className="del" onClick={() => borrar(detail)}><Trash2 size={15} /> Borrar</button>}
                </div>
              </div>
            </div>
          </div>
        )
      })()}

      {/* ==================== FX ==================== */}
      {fx && (
        <div className="repo-fx">
          <div className="repo-fx-card">
            <div className="repo-fx-ring"><CheckCircle2 size={38} /></div>
            <b>¡Añadido al calendario!</b>
            <div className="repo-fx-redes">
              <span style={{ background: REDES[fx.red].gradient }}>{(() => { const Ic = REDES[fx.red].Icon; return <Ic size={13} color="#fff" /> })()} {REDES[fx.red].label}</span>
              <span style={{ background: '#2a2436' }}>{(() => { const F = FORMATOS[fx.formato]; return F ? <><F.Icon size={13} color="#fff" /> {F.label}</> : null })()}</span>
            </div>
          </div>
        </div>
      )}

      {/* Modo presentación — pasar el plan a pantalla completa */}
      {presentar && (
        <div className="pres" onClick={() => setPresentar(false)}>
          <div className="pres-inner" onClick={(e) => e.stopPropagation()}>
            <div className="pres-top">
              <span className="pres-tag"><Play size={13} /> Presentación del plan · {cursor ? mesEtiqueta(cursor.y, cursor.m) : ''}</span>
              <span className="pres-count">{presLista.length ? `${Math.min(presIdx, presLista.length - 1) + 1} / ${presLista.length}` : '0'}</span>
              <button className="pres-x" onClick={() => setPresentar(false)}><X size={20} /></button>
            </div>
            {!presPub ? (
              <div className="pres-empty"><CalendarClock size={40} /><p>No hay publicaciones con fecha para presentar.</p></div>
            ) : (() => {
              const rc = presPub.red ? REDES[presPub.red] : null; const fc = fmtCfg(presPub.formato); const st = estCfg(presPub.estado)
              const cover = presPub.images?.[0]?.url || presPub.img_url || null
              return (
                <div className="pres-body">
                  <div className="pres-stage"><Preview red={presPub.red} formato={presPub.formato} titulo={presPub.titulo} nota={presPub.nota} cover={cover} metricas={presPub.metricas} /></div>
                  <div className="pres-side">
                    <div className="pres-meta">
                      {rc && <span className="pres-red" style={{ background: rc.gradient }}><rc.Icon size={14} color="#fff" /> {rc.label}</span>}
                      {fc && <span className="pres-fmt"><fc.Icon size={13} /> {fc.label}</span>}
                    </div>
                    <div className="pres-fecha"><CalendarDays size={15} /> {presPub.fecha ? `${fmtFechaLarga(presPub.fecha)} · ${fmtHora(presPub.fecha)}` : 'Sin fecha'}</div>
                    <h2 className="pres-tit">{presPub.titulo || fc?.label || 'Publicación'}</h2>
                    {presPub.nota && <p className="pres-nota">{presPub.nota}</p>}
                    <div className="pres-badges">
                      <span className="pres-est" style={{ color: st.color, background: st.bg }}><st.Icon size={13} /> {st.label}</span>
                      {presPub.campania && <span className="pres-camp"><Megaphone size={12} /> {presPub.campania}</span>}
                      {presPub.presupuesto != null && <span className="pres-eu"><Euro size={12} /> {presPub.presupuesto}€{presPub.dias ? ` · ${presPub.dias} días` : ''}</span>}
                    </div>
                    <div className="pres-apr">
                      <div className="pres-apr-t">Valoración del jefe</div>
                      <div className="pres-apr-btns">
                        {APROB.map((a) => {
                          const on = presPub.reaccion === a.key
                          return <button key={a.key} className={'pres-apr-btn' + (on ? ' on' : '')} onClick={() => setReaccion(presPub, a.key)} style={on ? { color: a.color, background: a.bg, borderColor: a.color } : undefined}><a.Icon size={16} /> {a.label}</button>
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })()}
            <div className="pres-nav">
              <button onClick={() => setPresIdx((i) => Math.max(0, i - 1))} disabled={presIdx <= 0}><ChevronLeft size={20} /> Anterior</button>
              <button onClick={() => setPresIdx((i) => Math.min(presLista.length - 1, i + 1))} disabled={presIdx >= presLista.length - 1}>Siguiente <ChevronRight size={20} /></button>
            </div>
          </div>
        </div>
      )}

      {/* Qué toca esta semana */}
      {quePasaOpen && (
        <div className="est-modal" onClick={() => setQuePasaOpen(false)}>
          <div className="est-modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 560 }}>
            <div className="est-modal-head">
              <div><h3><Bell size={17} style={{ verticalAlign: '-3px', marginRight: 6 }} />Qué toca</h3><small>Lo de hoy, esta semana y lo que se te ha pasado.</small></div>
              <button onClick={() => setQuePasaOpen(false)}><X size={18} /></button>
            </div>
            <div className="est-modal-body">
              {quePasaN === 0 ? (
                <div className="repo-empty" style={{ border: 'none', padding: '34px 20px' }}><div className="repo-empty-ic"><Bell size={24} /></div><p>Nada pendiente esta semana. ¡Todo al día!</p></div>
              ) : ([
                { t: 'Atrasadas', cls: 'urg', items: atrasadas },
                { t: 'Hoy', cls: 'hoy', items: deHoy },
                { t: 'Esta semana', cls: '', items: estaSemana },
              ].filter((s) => s.items.length > 0).map((sec) => (
                <div key={sec.t} className="qp-sec">
                  <div className={'qp-sec-t ' + sec.cls}>{sec.t} <span>{sec.items.length}</span></div>
                  {sec.items.map((r) => { const rc = r.red ? REDES[r.red] : null; const fc = fmtCfg(r.formato); const st = estCfg(r.estado)
                    return (
                      <button key={r.id} className="qp-item" onClick={() => { setQuePasaOpen(false); setDetail(r) }}>
                        {rc && <span className="qp-red" style={{ background: rc.gradient }}><rc.Icon size={13} color="#fff" /></span>}
                        <span className="qp-main">
                          <span className="qp-tit">{r.titulo || fc?.label || rc?.label}{r.pagada && <Megaphone size={12} style={{ color: '#d97706', verticalAlign: '-1px', marginLeft: 5 }} />}</span>
                          <span className="qp-sub">{new Date(r.fecha!).toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })} · {fmtHora(r.fecha!)}{fc ? ' · ' + fc.label : ''}{r.responsable ? ' · ' + r.responsable : ''}</span>
                        </span>
                        <span className="qp-estado" style={{ color: st.color, background: st.bg }}><st.Icon size={11} /> {st.label}</span>
                      </button>
                    )
                  })}
                </div>
              )))}
            </div>
          </div>
        </div>
      )}

      {/* Papelera */}
      {papeleraOpen && (
        <div className="est-modal" onClick={() => setPapeleraOpen(false)}>
          <div className="est-modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 560 }}>
            <div className="est-modal-head">
              <div><h3>Papelera</h3><small>Recupera lo borrado o elimínalo para siempre.</small></div>
              <button onClick={() => setPapeleraOpen(false)}><X size={18} /></button>
            </div>
            <div className="est-modal-body">
              {papelera.length === 0 ? (
                <div className="repo-empty" style={{ padding: '34px 20px', border: 'none' }}><div className="repo-empty-ic"><Trash2 size={24} /></div><p>La papelera está vacía.</p></div>
              ) : (
                <div className="pap-list">
                  {papelera.map((r) => { const rc = r.red ? REDES[r.red] : null; const fc = fmtCfg(r.formato)
                    return (
                      <div key={r.id} className="pap-item">
                        <div className="pap-thumb">{r.thumb || r.img_url ? <img src={r.thumb || r.img_url!} alt="" /> : <div className="pap-ph" style={{ background: rc?.gradient || '#6d6980' }}>{fc ? <fc.Icon size={18} color="#fff" /> : null}</div>}</div>
                        <div className="pap-main"><div className="pap-tit">{r.titulo || fc?.label || 'Sin título'}</div><div className="pap-sub">{rc?.label}{fc ? ' · ' + fc.label : ''}{r.fecha ? ' · ' + fmtFechaCorta(r.fecha) : ''}</div></div>
                        <button className="pap-rest" onClick={() => restaurar(r)}><RotateCcw size={13} /> Restaurar</button>
                        <button className="pap-del" onClick={() => borrarDef(r)} title="Borrar para siempre"><Trash2 size={14} /></button>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Confirmación de gasto por encima del presupuesto */}
      {confirmar && (
        <div className="est-confirm" onClick={() => { setConfirmar(null); if (detail) setFbPres(detail.presupuesto != null ? String(detail.presupuesto) : '') }}>
          <div className="est-confirm-card" onClick={(e) => e.stopPropagation()}>
            <div className="ec-ic"><AlertTriangle size={26} /></div>
            <b>Te pasas del presupuesto</b>
            <p>{confirmar.texto}</p>
            <div className="ec-btns">
              <button className="ec-no" onClick={() => { setConfirmar(null); if (detail) setFbPres(detail.presupuesto != null ? String(detail.presupuesto) : '') }}>No, cancelar</button>
              <button className="ec-si" onClick={confirmar.onSi}>Sí, gastar igualmente</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="repo-toast">{toast}</div>}
    </div>
  )
}

// ============================ Estilos ============================
function Estilos() {
  return (
    <style>{`
      .est-wrap { padding:26px 24px 72px; max-width:1200px; margin:0 auto; --v:#7c5cff; --v2:#9a4dff; --ink:#191527; --ink2:#615c74; --ink3:#9a95ad; --line:#eae6f3; --shadow:0 1px 2px rgba(30,20,50,.04), 0 18px 40px -28px rgba(50,32,92,.28); color:var(--ink); -webkit-font-smoothing:antialiased }
      .est-wrap *{ box-sizing:border-box }
      .repo-spin { animation: repospin 0.9s linear infinite } @keyframes repospin { to { transform: rotate(360deg) } }
      .repo-publicar { display:flex; align-items:center; justify-content:center; gap:8px; width:100%; margin-bottom:10px; padding:13px; border:none; border-radius:13px; background:linear-gradient(135deg,#833AB4,#E1306C,#F77737); color:#fff; font-size:14.5px; font-weight:800; cursor:pointer; font-family:inherit; box-shadow:0 12px 26px -12px rgba(225,48,108,.8); transition:.15s }
      .repo-publicar:hover:not(:disabled) { filter:brightness(1.06); transform:translateY(-1px) } .repo-publicar:disabled { opacity:.6; cursor:default }
      .repo-publicado { display:flex; align-items:center; justify-content:center; gap:8px; margin-bottom:10px; padding:12px; border-radius:13px; background:rgba(15,157,88,.12); color:#0f9d58; font-size:14px; font-weight:800 }
      .repo-wa { display:flex; align-items:center; justify-content:center; gap:9px; width:100%; margin-bottom:10px; padding:12px; border:none; border-radius:13px; background:#25d366; color:#fff; font-size:14px; font-weight:800; cursor:pointer; font-family:inherit; box-shadow:0 10px 24px -12px rgba(37,211,102,.8); transition:.15s }
      .repo-wa:hover { filter:brightness(1.05); transform:translateY(-1px) }
      /* Esqueletos de carga */
      .sk { position:relative; overflow:hidden; background:#ece9f3; border-radius:8px }
      .sk::after { content:''; position:absolute; inset:0; transform:translateX(-100%); background:linear-gradient(90deg,transparent,rgba(255,255,255,.65),transparent); animation:skshine 1.3s infinite }
      @keyframes skshine { 100% { transform:translateX(100%) } }
      .sk-card { border:1px solid var(--line); border-radius:16px; overflow:hidden; background:#fff }
      .sk-img { width:100%; aspect-ratio:4/5; border-radius:0 }
      .sk-pad { padding:12px } .sk-line { height:12px; border-radius:6px; margin-bottom:8px } .sk-line.sm { width:55%; margin-bottom:0 }
      .sk-list { display:flex; flex-direction:column; gap:10px }
      .sk-row { display:flex; gap:12px; align-items:center; background:#fff; border:1px solid var(--line); border-radius:14px; padding:14px 16px }
      .sk-av { width:44px; height:44px; border-radius:12px; flex-shrink:0 }
      .sk-rowtx { flex:1 } .sk-rowtx .sk-line { height:13px }
      .est-wrap.dark .sk { background:#2a2440 } .est-wrap.dark .sk::after { background:linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent) }
      .est-wrap.dark .sk-card, .est-wrap.dark .sk-row { background:#1c1730; border-color:#332c4a }
      @keyframes repofade { from { opacity:0 } }
      @keyframes reposlide { from { opacity:0; transform:translateY(14px) } }
      @keyframes estin { from { opacity:0; transform:translateY(10px) } to { opacity:1; transform:none } }
      .cal, .inf, .par-wrap, .repo-gallery-bar, .mes-panel, .ideas-panel, .efem-panel { animation:estin .3s cubic-bezier(.2,.9,.3,1) both }
      @keyframes repopop { from { transform:scale(.85); opacity:0 } }

      .est-hero { position:relative; overflow:hidden; border-radius:26px; padding:34px 36px; margin-bottom:22px; background:radial-gradient(120% 160% at 100% 0%, #8b6bff 0%, #5b3fd6 42%, #2c2145 100%); box-shadow:0 26px 60px -30px rgba(70,45,140,.75), inset 0 1px 0 rgba(255,255,255,.1) }
      .est-hero-glow { position:absolute; border-radius:50%; pointer-events:none; filter:blur(2px) }
      .est-hero-glow.a { top:-120px; right:-40px; width:340px; height:340px; background:radial-gradient(circle, rgba(190,140,255,.5), transparent 68%) }
      .est-hero-glow.b { bottom:-160px; left:20%; width:320px; height:320px; background:radial-gradient(circle, rgba(120,90,255,.35), transparent 70%) }
      .est-hero-grid { position:absolute; inset:0; background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px); background-size:44px 44px; mask-image:linear-gradient(180deg,#000,transparent 80%); pointer-events:none }
      .est-hero-inner { position:relative; display:flex; align-items:center; justify-content:space-between; gap:22px; flex-wrap:wrap }
      .est-hero-eyebrow { display:inline-flex; align-items:center; gap:6px; font-size:11.5px; font-weight:700; letter-spacing:.03em; text-transform:uppercase; color:#e9ddff; background:rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.2); border-radius:999px; padding:5px 12px; margin-bottom:14px }
      .est-hero h1 { font-size:30px; font-weight:800; color:#fff; margin:0 0 8px; letter-spacing:-.03em; line-height:1.05 }
      .est-hero p { font-size:14.5px; color:rgba(255,255,255,.76); margin:0; max-width:540px; line-height:1.55 }
      .est-hero-stats { display:flex; gap:11px; flex-shrink:0; flex-wrap:wrap }
      .hs { display:flex; align-items:center; gap:11px; min-width:150px; color:#fff; padding:13px 16px; border-radius:16px; background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.18); backdrop-filter:blur(8px); box-shadow:inset 0 1px 0 rgba(255,255,255,.12); transition:.16s }
      .hs:hover { background:rgba(255,255,255,.17); transform:translateY(-2px); box-shadow:0 10px 24px -12px rgba(0,0,0,.5) }
      .hs.main { background:linear-gradient(135deg,rgba(255,255,255,.28),rgba(255,255,255,.14)); border-color:rgba(255,255,255,.4) }
      .hs-ic { width:36px; height:36px; border-radius:11px; display:flex; align-items:center; justify-content:center; flex-shrink:0; color:#fff }
      .hs-ic.v { background:linear-gradient(135deg,#a78bff,#7c5cff) } .hs-ic.b { background:linear-gradient(135deg,#4aa7ff,#2d6cdf) }
      .hs-ic.o { background:linear-gradient(135deg,#ffb057,#f6912b) } .hs-ic.g { background:linear-gradient(135deg,#43d6a0,#17b678) }
      .hs-tx { line-height:1 }
      .hs-n { font-size:23px; font-weight:800; letter-spacing:-.03em }
      .hs.main .hs-n { font-size:26px }
      .hs-l { font-size:10.5px; opacity:.82; font-weight:700; margin-top:5px; text-transform:uppercase; letter-spacing:.03em }
      @media(max-width:820px){ .est-hero-stats{ width:100%; display:grid; grid-template-columns:repeat(2,1fr) } .hs{ min-width:0 } }

      .repo-setup { display:flex; gap:14px; background:linear-gradient(180deg,#fffaf0,#fff6e6); border:1px solid #f3e2b6; border-radius:18px; padding:17px 19px; margin-bottom:20px; color:#7a5b16; box-shadow:var(--shadow) }
      .repo-setup svg { color:#c79213; flex-shrink:0 }
      .repo-setup-steps { margin:8px 0 12px; padding-left:20px; font-size:13.5px; line-height:1.7 }
      .repo-setup-btns { display:flex; gap:10px; flex-wrap:wrap }
      .repo-btn { display:inline-flex; align-items:center; gap:7px; border-radius:12px; font-size:13.5px; font-weight:600; cursor:pointer; font-family:inherit; padding:10px 16px; border:1.5px solid transparent; text-decoration:none; transition:.14s }
      .repo-btn.sm { padding:9px 14px; font-size:13px }
      .repo-btn.dark { background:var(--ink); color:#fff } .repo-btn.dark:hover { background:#2a2140 }
      .repo-btn.ghost { background:#fff; border-color:var(--line); color:var(--ink) } .repo-btn.ghost:hover { border-color:#d6cef0 }

      .est-toolbar { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:18px }
      .est-viewseg { display:inline-flex; background:#efedf7; border:1px solid var(--line); border-radius:14px; padding:4px; gap:3px }
      .est-viewseg button { display:inline-flex; align-items:center; gap:7px; border:none; background:transparent; color:var(--ink2); font-size:13.5px; font-weight:600; padding:8px 16px; border-radius:10px; cursor:pointer; font-family:inherit; transition:.14s }
      .est-viewseg button.on { background:#fff; color:var(--ink); box-shadow:0 2px 6px -1px rgba(30,20,50,.16) }
      .est-add { display:inline-flex; align-items:center; gap:8px; border:none; border-radius:13px; padding:11px 20px; color:#fff; font-size:14px; font-weight:700; cursor:pointer; font-family:inherit; background:linear-gradient(135deg,var(--v),var(--v2)); box-shadow:0 12px 26px -12px rgba(124,92,255,.85); transition:.16s }
      .est-add:hover { transform:translateY(-1px) }
      .est-readonly { display:inline-flex; align-items:center; gap:7px; font-size:13px; font-weight:700; color:var(--ink2); background:#efedf7; border:1px solid var(--line); border-radius:999px; padding:9px 16px }
      .est-tools-right { display:flex; align-items:center; gap:10px; flex-wrap:wrap }
      .est-tool { display:inline-flex; align-items:center; gap:7px; border:1.5px solid var(--line); background:#fff; color:var(--ink2); font-size:13px; font-weight:600; padding:10px 15px; border-radius:12px; cursor:pointer; font-family:inherit; transition:.14s }
      .est-tool:hover { border-color:var(--v); color:var(--v) }
      .est-tool.pend { border-color:#f0c14b; color:#9a6a12; background:#fff8e8 } .est-tool.pend b { color:#9a6a12 }
      .est-tool.pend.on { background:#9a6a12; color:#fff; border-color:#9a6a12 } .est-tool.pend.on b { color:#fff }
      .est-tool.on { border-color:var(--v); color:var(--v); background:#f3eeff }
      .est-more { position:relative }
      .est-tool.noti { position:relative }
      .noti-dot { position:absolute; top:-6px; right:-6px; min-width:18px; height:18px; padding:0 4px; border-radius:999px; background:#e0503a; color:#fff; font-size:10.5px; font-weight:800; display:flex; align-items:center; justify-content:center; box-shadow:0 0 0 2px var(--sf,#f4f3fa) }
      .noti-menu { position:absolute; top:calc(100% + 8px); left:0; z-index:30; width:320px; max-width:86vw; max-height:60vh; overflow:auto; background:#fff; border:1px solid var(--line); border-radius:16px; padding:6px; box-shadow:0 20px 50px -16px rgba(40,25,80,.4); animation:moremenu .16s cubic-bezier(.2,.9,.3,1) }
      @media(max-width:520px){ .noti-menu { left:auto; right:auto } }
      .noti-h { font-size:11px; text-transform:uppercase; letter-spacing:.05em; color:var(--ink3); font-weight:800; padding:8px 10px 6px }
      .noti-empty { padding:16px 12px; font-size:13px; color:var(--ink3) }
      .noti-item { display:flex; gap:10px; align-items:flex-start; width:100%; text-align:left; border:none; background:none; padding:10px; border-radius:11px; cursor:pointer; font-family:inherit; transition:.12s }
      .noti-item:hover { background:#f3eeff }
      .noti-ic { width:28px; height:28px; border-radius:9px; display:flex; align-items:center; justify-content:center; flex-shrink:0 } .noti-ic.gris { background:#e9e6f2; color:var(--ink3) }
      .noti-tx { font-size:12.5px; color:var(--ink); line-height:1.4 } .noti-tx b { font-weight:800; text-transform:capitalize }
      .noti-sub { display:block; font-size:11px; color:var(--ink3); margin-top:2px }
      .est-wrap.dark .noti-menu { background:#1c1730; border-color:#332c4a } .est-wrap.dark .noti-item:hover { background:#251f37 }
      .est-wrap.dark .noti-dot { box-shadow:0 0 0 2px #131019 }
      .est-more-back { position:fixed; inset:0; z-index:29 }
      .est-more-menu { position:absolute; top:calc(100% + 8px); right:0; z-index:30; min-width:210px; background:#fff; border:1px solid var(--line); border-radius:14px; padding:6px; box-shadow:0 20px 50px -16px rgba(40,25,80,.4); animation:moremenu .16s cubic-bezier(.2,.9,.3,1) }
      @keyframes moremenu { from { opacity:0; transform:translateY(-6px) } }
      .est-more-menu button { display:flex; align-items:center; gap:10px; width:100%; text-align:left; border:none; background:none; color:var(--ink); font-size:13.5px; font-weight:600; padding:10px 12px; border-radius:9px; cursor:pointer; font-family:inherit; transition:.12s }
      .est-more-menu button:hover { background:#f3eeff; color:var(--v) }
      .est-more-menu button b { margin-left:auto; color:var(--v) }
      .est-wrap.dark .est-more-menu { background:#1c1730; border-color:#332c4a } .est-wrap.dark .est-more-menu button:hover { background:#251f37 }
      .ag-quick { display:inline-flex; gap:4px } .ag-quick .agq { width:28px; height:28px; border-radius:8px; border:1.5px solid var(--line); background:#fff; color:#b9b3c9; display:flex; align-items:center; justify-content:center; cursor:pointer }
      .ag-quick .agq:hover { border-color:#cfc7e6; color:var(--ink2) }
      .ag-pendbar { display:flex; align-items:center; justify-content:space-between; gap:12px; background:#fff8e8; border:1px solid #f2e0b0; border-radius:14px; padding:12px 16px; margin-bottom:14px; font-size:13.5px; color:#7a5b16 }
      .ag-pendbar span { display:inline-flex; align-items:center; gap:7px }
      .ag-pendbar button { border:none; background:#9a6a12; color:#fff; font-size:12.5px; font-weight:700; padding:7px 14px; border-radius:9px; cursor:pointer; font-family:inherit }
      .ag-pendbar-btns { display:inline-flex; gap:8px; align-items:center }
      .ag-aprobar { display:inline-flex; align-items:center; gap:6px; background:#0f9d58 !important }
      .top-list { display:flex; flex-direction:column; gap:2px }
      .top-row { display:flex; align-items:center; gap:12px; padding:10px 4px; border:none; border-bottom:1px solid #f4f1fa; background:none; cursor:pointer; font-family:inherit; text-align:left; width:100% }
      .top-row:last-child { border-bottom:none } .top-row:hover { background:#faf9fd }
      .top-n { width:22px; height:22px; border-radius:7px; background:#f1ebff; color:var(--v); font-size:12px; font-weight:800; display:flex; align-items:center; justify-content:center; flex-shrink:0 }
      .top-red { width:26px; height:26px; border-radius:8px; display:flex; align-items:center; justify-content:center; flex-shrink:0 }
      .top-tit { flex:1; min-width:0; font-size:13.5px; font-weight:700; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
      .top-val { font-size:13px; font-weight:800; color:var(--ink) } .top-val small { font-weight:600; color:var(--ink3); font-size:11px }
      .repo-lb-resp { display:inline-flex; align-items:center; gap:7px; font-size:13px; color:var(--ink2); font-weight:500 }
      .resp-av { width:24px; height:24px; border-radius:7px; background:linear-gradient(135deg,#7c5cff,#b06cff); color:#fff; font-size:10px; font-weight:800; display:flex; align-items:center; justify-content:center }
      .repo-label-row { display:flex; align-items:center; justify-content:space-between; gap:8px }
      .ia-btn { display:inline-flex; align-items:center; gap:5px; border:1px solid #d9cffb; background:#f3eeff; color:var(--v); font-size:12px; font-weight:700; padding:5px 11px; border-radius:999px; cursor:pointer; font-family:inherit; transition:.14s }
      .ia-btn:hover:not(:disabled) { background:#ebe3ff } .ia-btn:disabled { opacity:.6; cursor:default }
      .ia-btn.hash { border-color:#cfe0d9; background:#eef7f3; color:#0a7c4a }
      .ia-btn.mejora { border-color:#f0d9a8; background:#fdf6e8; color:#b8863b }
      .hash-menu { position:absolute; top:calc(100% + 6px); right:0; z-index:5; background:#fff; border:1px solid var(--line); border-radius:14px; box-shadow:0 20px 44px -18px rgba(30,15,60,.4); padding:8px; width:240px }
      .hash-menu-h { font-size:11px; font-weight:800; color:var(--ink3); text-transform:uppercase; letter-spacing:.04em; padding:4px 8px 8px }
      .hash-empty { font-size:12.5px; color:var(--ink3); padding:4px 8px 10px }
      .hash-item { display:flex; align-items:center; gap:4px }
      .hash-item > button:first-child { flex:1; text-align:left; border:none; background:none; padding:8px; border-radius:9px; font-size:13px; font-weight:600; color:var(--ink); cursor:pointer; font-family:inherit }
      .hash-item > button:first-child:hover { background:#f3f0fb }
      .hash-del { border:none; background:none; color:#c9c4d6; cursor:pointer; display:flex; padding:6px } .hash-del:hover { color:#d9534f }
      .hash-save { display:flex; align-items:center; gap:6px; width:100%; margin-top:4px; border:none; border-top:1px solid #f0ecf8; background:none; padding:10px 8px 6px; font-size:12.5px; font-weight:700; color:var(--v); cursor:pointer; font-family:inherit }
      .plant-bar { display:flex; align-items:center; gap:8px; flex-wrap:wrap; padding:10px 12px; background:#f7f6fb; border:1px solid var(--line); border-radius:13px; margin-bottom:20px }
      .plant-lbl { font-size:11px; font-weight:800; color:var(--ink3); text-transform:uppercase; letter-spacing:.04em }
      .plant-empty { font-size:12.5px; color:var(--ink3) }
      .plant-chip { display:inline-flex; align-items:center; background:#fff; border:1px solid #e0d9f2; border-radius:999px; overflow:hidden }
      .plant-chip > button:first-child { border:none; background:none; padding:6px 4px 6px 12px; font-size:12.5px; font-weight:700; color:var(--v); cursor:pointer; font-family:inherit }
      .plant-x { border:none; background:none; color:#c9c4d6; cursor:pointer; display:flex; padding:6px 8px 6px 2px } .plant-x:hover { color:#d9534f }
      .plant-save { display:inline-flex; align-items:center; gap:5px; margin-left:auto; border:1px dashed #c9bdf2; background:#fff; color:var(--v); font-size:12px; font-weight:700; padding:7px 12px; border-radius:999px; cursor:pointer; font-family:inherit }
      .pap-list { display:flex; flex-direction:column; gap:8px }
      .pap-item { display:flex; align-items:center; gap:12px; padding:9px; border:1px solid var(--line); border-radius:13px }
      .pap-thumb { width:48px; height:48px; border-radius:10px; overflow:hidden; flex-shrink:0 }
      .pap-thumb img { width:100%; height:100%; object-fit:cover } .pap-ph { width:100%; height:100%; display:flex; align-items:center; justify-content:center }
      .pap-main { flex:1; min-width:0 } .pap-tit { font-size:13.5px; font-weight:700; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis } .pap-sub { font-size:12px; color:var(--ink3) }
      .pap-rest { display:inline-flex; align-items:center; gap:5px; border:1.5px solid var(--line); background:#fff; color:var(--ink); font-size:12.5px; font-weight:700; padding:8px 12px; border-radius:10px; cursor:pointer; font-family:inherit } .pap-rest:hover { border-color:#0a7c4a; color:#0a7c4a }
      .pap-del { width:34px; height:34px; border-radius:10px; border:1.5px solid var(--line); background:#fff; color:#b9b3c9; display:flex; align-items:center; justify-content:center; cursor:pointer; flex-shrink:0 } .pap-del:hover { border-color:#d9534f; color:#d9534f }
      .cal-day.drop { border-color:var(--v); background:#f0eaff; box-shadow:inset 0 0 0 2px var(--v) }

      /* Agenda / Lista */
      .agenda { display:flex; flex-direction:column; gap:14px }
      .ag-day { background:#fff; border:1px solid var(--line); border-radius:18px; overflow:hidden; box-shadow:var(--shadow) }
      .ag-day.pasado { opacity:.62 }
      .ag-day.hoy { border-color:#cbb8fb; box-shadow:0 0 0 2px rgba(124,92,255,.25), var(--shadow) }
      .ag-date { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:12px 18px; background:#faf9fd; border-bottom:1px solid var(--line) }
      .ag-date-l { display:flex; align-items:center; gap:9px; font-size:14px; font-weight:800; color:var(--ink); text-transform:capitalize }
      .ag-hoy { font-size:10px; font-weight:800; color:#fff; background:linear-gradient(135deg,var(--v),var(--v2)); padding:2px 8px; border-radius:999px; letter-spacing:.04em }
      .ag-date > span { font-size:12px; font-weight:600; color:var(--ink3) }
      .ag-items { display:flex; flex-direction:column }
      .ag-item { display:flex; align-items:center; gap:12px; padding:12px 18px; border:none; border-top:1px solid #f4f1fa; background:#fff; cursor:pointer; font-family:inherit; text-align:left; transition:.12s; width:100% }
      .ag-item:first-child { border-top:none }
      .ag-item:hover { background:#f9f7ff }
      .ag-hora { font-size:12.5px; font-weight:800; color:var(--ink2); width:46px; flex-shrink:0; font-variant-numeric:tabular-nums }
      .ag-red { width:30px; height:30px; border-radius:9px; display:flex; align-items:center; justify-content:center; flex-shrink:0 }
      .ag-main { flex:1; min-width:0; display:flex; flex-direction:column; gap:1px }
      .ag-title { font-size:14px; font-weight:700; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
      .ag-sub { font-size:12px; color:var(--ink3) }
      .ag-tags { display:flex; align-items:center; gap:8px; flex-shrink:0 }
      .ag-estado { display:inline-flex; align-items:center; gap:4px; font-size:11px; font-weight:700; padding:4px 9px; border-radius:999px }
      .ag-ap { display:inline-flex; align-items:center }
      .ag-pre { font-size:12px; font-weight:800; color:var(--ink2) }
      @media(max-width:600px){ .ag-sub{ display:none } .ag-item{ gap:9px; padding:11px 14px } }

      /* Informes */
      .inf { display:flex; flex-direction:column; gap:18px }
      .inf-kpis { display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:14px }
      .inf-kpi { background:#fff; border:1px solid var(--line); border-radius:18px; padding:18px 20px; box-shadow:var(--shadow) }
      .inf-kpi .k-n { font-size:30px; font-weight:800; color:var(--ink); letter-spacing:-.02em; line-height:1 }
      .inf-kpi .k-l { font-size:12.5px; font-weight:600; color:var(--ink3); margin-top:5px }
      .inf-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); gap:16px }
      .inf-card { background:#fff; border:1px solid var(--line); border-radius:18px; padding:18px 20px; box-shadow:var(--shadow) }
      .inf-card.wide { grid-column:1/-1 }
      .inf-card h3 { font-size:13px; font-weight:800; color:var(--ink); margin:0 0 14px; text-transform:uppercase; letter-spacing:.03em }
      .inf-row { display:flex; align-items:center; gap:12px; margin-bottom:10px }
      .inf-lbl { display:inline-flex; align-items:center; gap:6px; font-size:13px; font-weight:600; color:var(--ink2); width:120px; flex-shrink:0 }
      .inf-bar { flex:1; height:9px; background:#f1eef8; border-radius:999px; overflow:hidden }
      .inf-bar > div { height:100%; border-radius:999px; min-width:3px; transition:width .4s }
      .inf-val { font-size:13px; font-weight:800; color:var(--ink); width:28px; text-align:right }
      .inf-note { font-size:12px; color:var(--ink3); margin-top:6px }
      .repo-hint { display:block; font-size:11.5px; color:var(--ink3); margin-top:6px; line-height:1.4 }
      .repo-lb-tags { display:flex; gap:8px; flex-wrap:wrap; margin-top:10px }
      .lb-tag { display:inline-flex; align-items:center; gap:5px; font-size:12px; font-weight:700; padding:4px 11px; border-radius:999px }
      .lb-tag.camp { color:#8a6320; background:rgba(184,134,59,.14) }
      .lb-tag.tema { color:#0a7c66; background:rgba(10,124,102,.12) }
      .guion-list { display:flex; flex-direction:column; gap:7px; margin-bottom:2px }
      .guion-item { display:flex; align-items:flex-start; gap:9px; background:var(--line2,#f6f4fb); border-radius:10px; padding:8px 11px }
      .guion-n { flex:0 0 auto; width:22px; height:22px; border-radius:7px; background:var(--v); color:#fff; font-size:12px; font-weight:800; display:grid; place-items:center }
      .guion-tx { flex:1; font-size:13px; color:var(--ink); line-height:1.4 }
      .guion-del { flex:0 0 auto; border:none; background:none; color:var(--ink3); cursor:pointer; padding:2px }
      .guion-del:hover { color:#c0392b }
      .bib-toggle { display:inline-flex; align-items:center; gap:7px; margin-top:10px; border:1px solid var(--line); background:var(--sf,#fff); color:var(--ink2); font-size:12.5px; font-weight:700; padding:8px 13px; border-radius:10px; cursor:pointer; font-family:inherit; transition:.14s }
      .bib-toggle:hover { border-color:#cdbdf6; color:var(--v) }
      .bib-n { background:#f1ebff; color:var(--v); font-size:11px; padding:1px 7px; border-radius:999px }
      .bib-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(70px,1fr)); gap:8px; margin-top:10px; max-height:220px; overflow-y:auto; padding:2px }
      .bib-img { position:relative; aspect-ratio:1/1; border-radius:10px; overflow:hidden; border:1px solid var(--line); cursor:pointer; padding:0; background:#eee }
      .bib-img img { width:100%; height:100%; object-fit:cover; display:block }
      .bib-plus { position:absolute; right:4px; bottom:4px; width:20px; height:20px; border-radius:6px; background:rgba(20,15,40,.6); display:flex; align-items:center; justify-content:center; opacity:0; transition:.14s }
      .bib-img:hover .bib-plus { opacity:1 } .bib-img:hover { border-color:var(--v) }
      .est-wrap.dark .guion-item, .est-wrap.dark .bib-toggle { background:#211b33 }
      .camp-list { display:flex; flex-direction:column; gap:8px; margin-top:4px }
      .camp-row { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:11px 14px; border-radius:12px; border:1px solid var(--line); background:transparent; cursor:pointer; font-family:inherit; text-align:left; transition:.14s }
      .camp-row:hover { border-color:#c9a86a; background:rgba(201,168,106,.08) }
      .camp-row.on { border-color:#b8863b; background:rgba(184,134,59,.12) }
      .camp-name { display:inline-flex; align-items:center; gap:8px; font-weight:800; font-size:13.5px; color:var(--ink); min-width:0 }
      .camp-name svg { color:#b8863b; flex-shrink:0 }
      .camp-mets { display:flex; align-items:center; gap:8px; flex-shrink:0; font-size:12px; color:var(--ink3); font-weight:600 }
      .camp-eu { color:#0f9d58; background:rgba(15,157,88,.12); padding:2px 9px; border-radius:999px }
      .camp-al { color:#7c5cff; background:rgba(124,92,255,.12); padding:2px 9px; border-radius:999px }
      .camp-cpm { color:#b8863b; background:rgba(184,134,59,.14); padding:2px 9px; border-radius:999px }
      .hora-sug { display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-top:8px; font-size:12px; color:var(--ink3) }
      .hora-sug > span { display:inline-flex; align-items:center; gap:4px; font-weight:600 }
      .hora-chip { border:1px solid var(--line); background:var(--v-soft,#f3eeff); color:var(--v); font-weight:700; font-size:12px; padding:4px 11px; border-radius:999px; cursor:pointer; font-family:inherit; transition:.14s }
      .hora-chip:hover { border-color:var(--v) }
      .hora-chip.on { background:var(--v); color:#fff; border-color:var(--v) }
      .camp-filter { display:inline-flex; align-items:center; gap:7px; padding:8px 14px; border-radius:999px; background:rgba(184,134,59,.12); border:1px solid rgba(184,134,59,.35); color:#8a6320; font-size:13px; font-weight:600; margin-bottom:14px }
      .camp-filter b { color:#6d4c17 }
      .camp-filter button { display:inline-flex; border:none; background:rgba(184,134,59,.2); color:#8a6320; border-radius:50%; width:22px; height:22px; align-items:center; justify-content:center; cursor:pointer; margin-left:2px }

      /* Parrilla de Instagram */
      .par-wrap { display:flex; flex-direction:column; align-items:center; gap:16px }
      .par-dl { display:inline-flex; align-items:center; gap:7px; border:none; background:linear-gradient(135deg,#833AB4,#E1306C,#F77737); color:#fff; font-size:13.5px; font-weight:700; padding:11px 18px; border-radius:12px; cursor:pointer; font-family:inherit; transition:.15s; box-shadow:0 10px 24px -12px rgba(225,48,108,.8) }
      .par-dl:hover:not(:disabled) { filter:brightness(1.06); transform:translateY(-1px) } .par-dl:disabled { opacity:.6; cursor:default }
      .par-phone { width:100%; max-width:460px; background:#fff; border:1px solid var(--line); border-radius:22px; overflow:hidden; box-shadow:var(--shadow) }
      .par-profile { display:flex; align-items:center; gap:16px; padding:20px 20px 10px }
      .par-avatar { width:64px; height:64px; border-radius:50%; background:#f0eee6 center/cover; display:flex; align-items:center; justify-content:center; flex-shrink:0; border:1px solid var(--line) }
      .par-pmeta b { font-size:16px; color:#191527; display:block }
      .par-stats { display:flex; gap:16px; margin-top:6px; font-size:12.5px; color:#615c74 }
      .par-stats b { display:inline; font-size:13px; color:#191527 }
      .par-bio { padding:2px 20px 14px; font-size:13px; color:#3a3550; line-height:1.5 }
      .par-bio span { color:#9a95ad; font-size:12px }
      .par-tabs { display:flex; justify-content:center; border-top:1px solid #eee; color:#191527 }
      .par-tabs span { padding:11px 0; border-top:2px solid #191527; margin-top:-1px }
      .par-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:3px; background:#fff }
      .par-cell { position:relative; aspect-ratio:1/1; overflow:hidden; border:none; padding:0; cursor:pointer; background:#f0eef6 }
      .par-cell img { width:100%; height:100%; object-fit:cover; display:block; transition:transform .3s }
      .par-cell:hover img { transform:scale(1.05) }
      .par-ph { width:100%; height:100%; display:flex; align-items:center; justify-content:center }
      .par-multi { position:absolute; top:6px; right:6px; filter:drop-shadow(0 1px 2px rgba(0,0,0,.5)) }
      .par-plan { position:absolute; left:0; bottom:0; right:0; background:linear-gradient(transparent,rgba(0,0,0,.55)); color:#fff; font-size:9.5px; font-weight:700; text-transform:uppercase; letter-spacing:.03em; padding:12px 6px 4px; text-align:center }
      .par-empty { padding:56px 20px; text-align:center; color:#9a95ad }
      .par-empty svg { color:#c9c4d8 } .par-empty p { margin-top:10px; font-size:14px }
      .par-foot { font-size:12.5px; color:var(--ink3); text-align:center; max-width:460px; line-height:1.5 }
      .est-wrap.dark .par-phone { background:#1c1730; border-color:#332c4a }
      .est-wrap.dark .par-pmeta b, .est-wrap.dark .par-stats b { color:#eceaf6 }
      .est-wrap.dark .par-stats, .est-wrap.dark .par-bio { color:#b3adca }
      .est-wrap.dark .par-tabs { border-color:#332c4a; color:#eceaf6 } .est-wrap.dark .par-tabs span { border-color:#eceaf6 }
      .est-wrap.dark .par-grid { background:#1c1730 }
      .inf-chips { display:flex; gap:8px; flex-wrap:wrap }
      .inf-chip { display:inline-flex; align-items:center; gap:5px; font-size:12.5px; font-weight:600; color:var(--ink2); background:#f6f4fb; padding:7px 12px; border-radius:999px } .inf-chip b { color:var(--v) }
      .cmp-table { display:flex; flex-direction:column; margin-top:4px; overflow-x:auto }
      .cmp-row { display:grid; grid-template-columns:1.4fr 1fr 1fr 1fr 1fr; gap:10px; align-items:center; padding:11px 6px; border-bottom:1px solid var(--line); min-width:520px }
      .cmp-row:last-child { border-bottom:none }
      .cmp-head { font-size:10.5px; text-transform:uppercase; letter-spacing:.04em; color:var(--ink3); font-weight:700; border-bottom:2px solid var(--line) }
      .cmp-row span { font-size:13px; color:var(--ink); display:flex; align-items:center; gap:7px; flex-wrap:wrap }
      .cmp-row span b { font-weight:800; font-size:14px }
      .cmp-mes { text-transform:capitalize; font-weight:700 }
      .cmp-d { display:inline-flex; align-items:center; gap:2px; font-size:11px; font-weight:700; font-style:normal; padding:1px 6px; border-radius:999px }
      .cmp-d.up { color:#0f9d58; background:rgba(15,157,88,.12) }
      .cmp-d.down { color:#e0503a; background:rgba(224,80,58,.12) }
      .cmp-d.none { color:var(--ink3); background:rgba(150,145,170,.12) }
      .inf-months { display:flex; align-items:flex-end; gap:12px; height:150px; padding-top:6px; overflow-x:auto }
      .inf-month { display:flex; flex-direction:column; align-items:center; gap:8px; min-width:44px; height:100% }
      .inf-mbar { flex:1; width:34px; background:#f1eef8; border-radius:9px; display:flex; align-items:flex-end; overflow:hidden }
      .inf-mbar > div { width:100%; background:linear-gradient(180deg,var(--v),var(--v2)); border-radius:9px 9px 0 0; min-height:20px; display:flex; align-items:flex-start; justify-content:center; padding-top:3px }
      .inf-mbar span { font-size:11px; font-weight:800; color:#fff }
      .inf-mlbl { font-size:11px; font-weight:600; color:var(--ink3); text-transform:capitalize; white-space:nowrap }

      /* Resumen del mes */
      .mes-panel { background:#fff; border:1px solid var(--line); border-radius:18px; margin-bottom:16px; box-shadow:var(--shadow); overflow:hidden }
      .mes-panel.over { border-color:#f2c0bb }
      .mes-panel .cal-summary { background:none; border:none; border-radius:0; margin:0; box-shadow:none; padding:14px 20px }
      .mes-panel .pres-bar { background:none; border:none; border-radius:0; margin:0; box-shadow:none; border-top:1px solid var(--line); padding:14px 20px }
      .mes-panel .obj-bar { border-top:1px solid var(--line); padding:14px 20px }
      .obj-head { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap }
      .obj-t { display:inline-flex; align-items:center; gap:7px; font-size:13.5px; font-weight:800; color:var(--ink) } .obj-t svg { color:var(--v) }
      .obj-set { display:flex; align-items:center; gap:8px } .obj-set .pres-input { width:70px }
      .obj-eur { font-size:12.5px; color:var(--ink3); font-weight:600 }
      .obj-ok { display:inline-flex; align-items:center; gap:4px; color:#0f9d58; font-weight:700 }
      .est-wrap.dark .mes-panel .obj-bar { border-color:#332c4a }
      .mes-panel.over .pres-bar { background:#fef6f5 }
      .est-wrap.dark .mes-panel { background:#1c1730; border-color:#332c4a } .est-wrap.dark .mes-panel .pres-bar { border-color:#332c4a }
      .cal-summary { display:flex; align-items:center; gap:16px; flex-wrap:wrap; background:#fff; border:1px solid var(--line); border-radius:18px; padding:14px 20px; margin-bottom:16px; box-shadow:var(--shadow) }
      .sum-tile { text-align:left } .sum-tile .sum-n { font-size:22px; font-weight:800; color:var(--ink); line-height:1; letter-spacing:-.02em }
      .sum-tile .sum-l { display:inline-flex; align-items:center; gap:4px; font-size:11.5px; font-weight:600; color:var(--ink3); margin-top:3px }
      .sum-sep { width:1px; height:34px; background:var(--line) }
      .sum-group { display:flex; gap:8px; flex-wrap:wrap }
      .sum-chip { display:inline-flex; align-items:center; gap:5px; font-size:13px; font-weight:700; color:var(--ink2); background:#f6f4fb; padding:6px 11px; border-radius:999px }
      .sum-dot { width:8px; height:8px; border-radius:50% }

      /* Presupuesto mensual */
      .pres-bar { background:#fff; border:1px solid var(--line); border-radius:18px; padding:15px 20px; margin-bottom:16px; box-shadow:var(--shadow) }
      .pres-bar.over { border-color:#f2c0bb; background:#fef6f5 }
      .pres-head { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap }
      .pres-t { display:inline-flex; align-items:center; gap:7px; font-size:13.5px; font-weight:800; color:var(--ink) }
      .pres-set { display:inline-flex; align-items:center; gap:6px }
      .pres-input { width:120px; padding:9px 12px; border-radius:11px; border:1.5px solid var(--line); background:#fff; color:var(--ink); font-size:15px; font-weight:800; outline:none; font-family:inherit; text-align:right }
      .pres-input:focus { border-color:var(--v); box-shadow:0 0 0 4px rgba(124,92,255,.12) }
      .pres-input:disabled { background:#f7f6fb }
      .pres-eur { font-size:15px; font-weight:800; color:var(--ink2) }
      .pres-track { height:10px; background:#f1eef8; border-radius:999px; overflow:hidden; margin-top:12px }
      .pres-fill { height:100%; border-radius:999px; min-width:4px; transition:width .4s }
      .pres-nums { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-top:9px; font-size:13px; color:var(--ink2) }
      .pres-nums b { color:var(--ink) }
      .pres-nums .over { display:inline-flex; align-items:center; gap:5px; color:#c0392b } .pres-nums .over b { color:#c0392b }

      /* Confirmación de gasto */
      .est-confirm { position:fixed; inset:0; z-index:85; display:flex; align-items:center; justify-content:center; background:rgba(15,10,25,.5); backdrop-filter:blur(5px); padding:20px; animation:repofade .2s }
      .est-confirm-card { background:#fff; border-radius:22px; padding:28px 30px; max-width:420px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:10px; box-shadow:0 40px 80px -22px rgba(0,0,0,.5); animation:repopop .35s cubic-bezier(.2,1.3,.5,1) }
      .ec-ic { width:60px; height:60px; border-radius:50%; background:#fdecea; color:#c0392b; display:flex; align-items:center; justify-content:center }
      .est-confirm-card b { font-size:19px; color:var(--ink) }
      .est-confirm-card p { font-size:14px; color:var(--ink2); line-height:1.55; margin:0 }
      .ec-btns { display:flex; gap:10px; margin-top:10px; width:100% }
      .ec-btns button { flex:1; padding:12px; border-radius:12px; font-size:14px; font-weight:700; cursor:pointer; font-family:inherit; border:1.5px solid var(--line) }
      .ec-no { background:#fff; color:var(--ink2) } .ec-no:hover { border-color:#cfc7e6 }
      .ec-si { background:#c0392b; color:#fff; border-color:#c0392b } .ec-si:hover { background:#a93226 }

      /* Modo presentación */
      .pres { position:fixed; inset:0; z-index:80; background:rgba(12,8,22,.92); backdrop-filter:blur(10px); display:flex; align-items:center; justify-content:center; padding:24px; animation:repofade .2s }
      .pres-inner { width:100%; max-width:1000px; max-height:92vh; display:flex; flex-direction:column; background:linear-gradient(160deg,#211a38,#171226); border:1px solid rgba(255,255,255,.1); border-radius:24px; overflow:hidden; box-shadow:0 40px 100px -30px rgba(0,0,0,.8) }
      .pres-top { display:flex; align-items:center; gap:14px; padding:16px 20px; border-bottom:1px solid rgba(255,255,255,.08) }
      .pres-tag { display:inline-flex; align-items:center; gap:7px; font-size:13px; font-weight:700; color:#e9ddff }
      .pres-count { margin-left:auto; font-size:13px; font-weight:700; color:rgba(255,255,255,.6) }
      .pres-x { width:38px; height:38px; border-radius:12px; border:none; background:rgba(255,255,255,.1); color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer }
      .pres-x:hover { background:rgba(255,255,255,.2) }
      .pres-body { flex:1; min-height:0; display:flex; gap:26px; padding:26px 30px; overflow:auto }
      .pres-stage { flex:0 0 auto; display:flex; align-items:flex-start; justify-content:center }
      .pres-side { flex:1; min-width:0; color:#fff }
      .pres-meta { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px }
      .pres-red { display:inline-flex; align-items:center; gap:6px; font-size:12.5px; font-weight:700; color:#fff; padding:5px 12px; border-radius:999px }
      .pres-fmt { display:inline-flex; align-items:center; gap:6px; font-size:12.5px; font-weight:600; color:rgba(255,255,255,.75); background:rgba(255,255,255,.1); padding:5px 12px; border-radius:999px }
      .pres-fecha { display:inline-flex; align-items:center; gap:7px; font-size:13px; color:#c9bff0; font-weight:600; margin-bottom:10px }
      .pres-tit { font-size:26px; font-weight:800; margin:0 0 12px; letter-spacing:-.02em; line-height:1.15 }
      .pres-nota { font-size:14.5px; line-height:1.6; color:rgba(255,255,255,.82); margin:0 0 16px; white-space:pre-wrap }
      .pres-badges { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:22px }
      .pres-est { display:inline-flex; align-items:center; gap:6px; font-size:12.5px; font-weight:700; padding:5px 12px; border-radius:999px }
      .pres-camp { display:inline-flex; align-items:center; gap:5px; font-size:12.5px; font-weight:700; color:#f0d9a8; background:rgba(184,134,59,.2); padding:5px 12px; border-radius:999px }
      .pres-eu { display:inline-flex; align-items:center; gap:5px; font-size:12.5px; font-weight:700; color:#8affc8; background:rgba(20,200,130,.16); padding:5px 12px; border-radius:999px }
      .pres-apr-t { font-size:11px; text-transform:uppercase; letter-spacing:.05em; color:rgba(255,255,255,.5); font-weight:700; margin-bottom:9px }
      .pres-apr-btns { display:flex; gap:9px; flex-wrap:wrap }
      .pres-apr-btn { display:inline-flex; align-items:center; gap:7px; padding:10px 16px; border-radius:12px; border:1px solid rgba(255,255,255,.18); background:rgba(255,255,255,.06); color:#fff; font-size:13.5px; font-weight:700; cursor:pointer; font-family:inherit; transition:.14s }
      .pres-apr-btn:hover { background:rgba(255,255,255,.14) }
      .pres-nav { display:flex; gap:12px; padding:16px 20px; border-top:1px solid rgba(255,255,255,.08) }
      .pres-nav button { flex:1; display:inline-flex; align-items:center; justify-content:center; gap:7px; padding:13px; border-radius:14px; border:1px solid rgba(255,255,255,.18); background:rgba(255,255,255,.08); color:#fff; font-size:14px; font-weight:700; cursor:pointer; font-family:inherit; transition:.14s }
      .pres-nav button:hover:not(:disabled) { background:rgba(255,255,255,.16) }
      .pres-nav button:disabled { opacity:.35; cursor:default }
      .pres-empty { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; color:rgba(255,255,255,.6); padding:60px }
      @media(max-width:800px){ .pres-body{ flex-direction:column; align-items:center } }

      /* Días señalados de salud */
      .efem-panel { background:linear-gradient(180deg,#f0fbf6,#e9f8f1); border:1px solid #cdeede; border-radius:18px; padding:14px 18px; margin-bottom:16px; box-shadow:var(--shadow) }
      .efem-head { display:flex; align-items:baseline; gap:10px; flex-wrap:wrap; margin-bottom:12px }
      .efem-title { display:inline-flex; align-items:center; gap:7px; font-size:13.5px; font-weight:800; color:var(--ink) } .efem-title b { color:#0a9d68; margin-left:4px }
      .efem-sub { font-size:12px; color:var(--ink3) }
      .efem-list { display:flex; gap:11px; overflow-x:auto; padding-bottom:4px; scroll-snap-type:x proximity }
      .efem-card { scroll-snap-align:start; flex:0 0 218px; display:flex; flex-direction:column; gap:5px; text-align:left; background:#fff; border:1px solid #d7efe3; border-radius:14px; padding:13px 14px; cursor:pointer; font-family:inherit; transition:.15s; box-shadow:0 1px 2px rgba(20,60,40,.05) }
      .efem-card:hover { border-color:#0a9d68; transform:translateY(-2px); box-shadow:0 12px 26px -14px rgba(10,157,104,.5) }
      .efem-date { font-size:11px; font-weight:800; color:#0a9d68; text-transform:uppercase; letter-spacing:.03em }
      .efem-label { font-size:13.5px; font-weight:800; color:var(--ink); line-height:1.25 }
      .efem-idea { font-size:12px; color:var(--ink2); line-height:1.4; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden }
      .efem-foot { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:6px }
      .efem-cat { display:inline-flex; align-items:center; gap:4px; font-size:10.5px; font-weight:700; padding:2px 8px; border-radius:999px }
      .efem-crear { display:inline-flex; align-items:center; gap:3px; font-size:11.5px; font-weight:800; color:#0a9d68 }
      .est-wrap.dark .efem-panel { background:linear-gradient(180deg,#131f1a,#101a16); border-color:#24382f }
      .est-wrap.dark .efem-card { background:#18231e; border-color:#26392f }

      /* Banco de ideas */
      .ideas-panel { background:linear-gradient(180deg,#faf7ff,#f5f0ff); border:1px solid #e7ddfb; border-radius:18px; padding:14px 18px; margin-bottom:16px; box-shadow:var(--shadow) }
      .ideas-head { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px }
      .ideas-title { display:inline-flex; align-items:center; gap:7px; font-size:13.5px; font-weight:800; color:var(--ink) } .ideas-title b { color:var(--v); margin-left:4px }
      .idea-ic { display:inline-flex; align-items:center; color:var(--ink2) }
      .ideas-add { display:inline-flex; align-items:center; gap:6px; border:1px solid #d9cffb; background:#fff; color:var(--v); font-size:12.5px; font-weight:700; padding:7px 13px; border-radius:10px; cursor:pointer; font-family:inherit; transition:.14s }
      .ideas-add:hover { background:#f3eeff }
      .ideas-ia { display:inline-flex; align-items:center; gap:6px; border:none; background:linear-gradient(135deg,#7c5cff,#9a4dff); color:#fff; font-size:12.5px; font-weight:700; padding:8px 14px; border-radius:10px; cursor:pointer; font-family:inherit; transition:.14s; box-shadow:0 6px 16px -8px rgba(124,92,255,.9) }
      .ideas-ia:hover { filter:brightness(1.06) } .ideas-ia:disabled { opacity:.6; cursor:default }
      .ideas-empty { font-size:12.5px; color:var(--ink3); padding:4px 0 2px }
      .ideas-list { display:flex; gap:8px; flex-wrap:wrap }
      .idea-chip { display:inline-flex; align-items:center; gap:6px; max-width:230px; background:#fff; border:1px solid var(--line); border-radius:10px; padding:7px 12px; font-size:12.5px; font-weight:600; color:var(--ink); cursor:grab; font-family:inherit; box-shadow:0 1px 2px rgba(30,20,50,.05) }
      .idea-chip:active { cursor:grabbing } .idea-chip:hover { border-color:#cdbdf6 }
      .idea-tx { white-space:nowrap; overflow:hidden; text-overflow:ellipsis }

      .sinfecha-chk { display:inline-flex; align-items:center; gap:7px; font-size:12px; font-weight:600; color:var(--ink2); cursor:pointer; margin-top:2px }
      .sinfecha-chk input { width:15px; height:15px; accent-color:var(--v); cursor:pointer }
      .pcard-cover { position:absolute; top:4px; left:4px; z-index:1; font-size:9px; font-weight:800; color:#fff; background:var(--v); padding:2px 6px; border-radius:6px }
      .repo-multi { display:inline-flex; align-items:center; gap:3px; font-size:11px; font-weight:800; color:#fff; background:rgba(15,10,25,.6); padding:3px 8px; border-radius:8px; backdrop-filter:blur(4px) }

      /* Carrusel en el detalle */
      .lb-media { flex:1; min-width:300px; max-height:88vh; display:flex; flex-direction:column; background:#120c1e }
      .lb-stage { position:relative; flex:1; min-height:0; display:flex; align-items:center; justify-content:center; overflow:hidden }
      .lb-stage-blur { position:absolute; inset:-6%; background-size:cover; background-position:center; filter:blur(26px) brightness(.48); transform:scale(1.12) }
      .lb-stage > img { position:relative; z-index:1; max-width:100%; max-height:100%; width:100%; height:100%; object-fit:contain }
      .lb-nav, .lb-count { z-index:2 }
      .lb-nav { position:absolute; top:50%; transform:translateY(-50%); width:40px; height:40px; border-radius:50%; border:none; background:rgba(255,255,255,.16); color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer; backdrop-filter:blur(4px); transition:.14s }
      .lb-nav:hover { background:rgba(255,255,255,.3) }
      .lb-nav.prev { left:12px } .lb-nav.next { right:12px }
      .lb-count { position:absolute; top:12px; right:12px; font-size:12px; font-weight:800; color:#fff; background:rgba(0,0,0,.55); padding:4px 11px; border-radius:999px; backdrop-filter:blur(4px) }
      .lb-thumbstrip { background:linear-gradient(180deg,#221a33,#140d22); border-top:1px solid rgba(255,255,255,.09); padding:11px 14px 13px }
      .lb-thlabel { display:inline-flex; align-items:center; gap:6px; font-size:11.5px; font-weight:700; color:rgba(255,255,255,.7); margin-bottom:9px; text-transform:uppercase; letter-spacing:.03em }
      .lb-thumbs { display:flex; gap:9px; overflow-x:auto; padding-bottom:2px }
      .lb-th { width:62px; height:62px; border-radius:11px; overflow:hidden; border:2px solid rgba(255,255,255,.18); padding:0; cursor:pointer; flex-shrink:0; background:none; opacity:.5; transition:.16s }
      .lb-th:hover { opacity:.85; transform:translateY(-2px) }
      .lb-th.on { opacity:1; border-color:#fff; box-shadow:0 0 0 2px var(--v), 0 6px 14px -4px rgba(124,92,255,.6) }
      .lb-th img { width:100%; height:100%; object-fit:cover }

      /* Panel izquierdo del detalle: Vista previa / Imagen */
      .lb-left { flex:1; min-width:320px; max-height:88vh; display:flex; flex-direction:column; background:#eceef6 }
      .lb-toggle { display:flex; gap:4px; padding:10px; background:#e2e4ef; flex-shrink:0 }
      .lb-toggle button { flex:1; display:inline-flex; align-items:center; justify-content:center; gap:6px; border:none; background:transparent; color:#6d6980; font-size:12.5px; font-weight:700; padding:8px; border-radius:9px; cursor:pointer; font-family:inherit }
      .lb-toggle button.on { background:#fff; color:#191527; box-shadow:0 1px 3px rgba(30,20,50,.14) }
      .lb-pvwrap { flex:1; min-height:0; display:flex; align-items:flex-start; justify-content:center; padding:22px; overflow:auto }
      .lb-pvwrap > .pv { margin:auto }
      .lb-left .lb-media { flex:1; min-height:0 }

      /* Mockup realista */
      .pv { font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif }
      .pv-av { width:32px; height:32px; border-radius:50%; flex-shrink:0; background:#ccc }
      .pv-av.sm { width:28px; height:28px } .pv-av.lg { width:44px; height:44px; border:2px solid #fff }
      /* Feed (IG/LinkedIn): la imagen manda — ancho completo, alto natural, sin barras ni recorte */
      .pv-coverwrap { position:relative; display:block; width:100%; overflow:hidden; background:#0e0918 }
      .pv-cblur { display:none }
      .pv-coverwrap img { display:block; width:100%; height:auto }
      /* Vertical (historia/reel/tiktok): encaja en el marco 9:16 con relleno difuminado */
      /* Historia/Reel/TikTok: la imagen manda igual que el feed — ancho completo, alto natural, sin huecos ni recorte; los adornos van por encima */
      .pv-coverwrap.tall { position:relative; width:100%; height:auto; display:block }
      .pv-coverwrap.tall img { position:relative; z-index:0; width:100%; height:auto; display:block }
      .pv-nocover { width:100%; aspect-ratio:4/5; display:flex; align-items:center; justify-content:center }
      .pv-nocover.tall { position:relative; inset:auto; width:100%; height:auto; aspect-ratio:9/16 }

      .pv-feed { width:300px; max-width:100%; background:#fff; border-radius:16px; overflow:hidden; box-shadow:0 20px 50px -22px rgba(20,15,45,.5) }
      .pv-head { display:flex; align-items:center; gap:9px; padding:11px 13px }
      .pv-hmeta { flex:1; min-width:0; display:flex; flex-direction:column; line-height:1.25 }
      .pv-hmeta b { font-size:13px; color:#111; font-weight:700 } .pv-hmeta small { font-size:11px; color:#8a8f96 }
      .pv-hname { display:inline-flex; align-items:center; gap:5px }
      .pv-lifollow { display:inline-flex; align-items:center; gap:4px; border:none; background:none; color:#0a66c2; font-weight:700; font-size:13px; font-family:inherit; cursor:pointer; flex-shrink:0 }
      .pv-actions { display:flex; align-items:center; justify-content:space-between; padding:11px 13px 6px }
      .pv-acts { display:flex; align-items:center; gap:14px }
      .pv-caption { padding:2px 13px 14px; font-size:13px; color:#111; line-height:1.5 }
      .pv-tag { color:#1877f2; font-weight:600 }
      .pv-feed.li .pv-tag { color:#0a66c2 }
      .pv-vcap .pv-tag { color:#8ec8ff; font-weight:600 }
      .pv-likes { display:flex; align-items:center; gap:7px; margin-bottom:5px; font-size:12.5px; color:#111 }
      .pv-likes b { font-weight:700 }
      .pv-faces { display:inline-flex; flex-shrink:0 }
      .pv-faces span { width:18px; height:18px; border-radius:50%; background-size:cover; background-position:center; border:1.5px solid #fff; margin-right:-7px; box-shadow:0 0 0 .5px rgba(0,0,0,.08) }
      .pv-faces span:last-child { margin-right:3px }
      .pv-captxt { margin-bottom:0; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden } .pv-captxt b { font-weight:700 }
      .pv-vermas.ig { display:inline-block; margin-bottom:3px; color:#8a8f96; font-weight:400 }
      .pv-cmeta { font-size:12px; color:#8a8f96; margin-top:2px } .pv-cmeta.ago { font-size:10.5px; text-transform:uppercase; letter-spacing:.02em; margin-top:5px }
      .pv-lireacts { display:flex; align-items:center; gap:6px; padding:9px 14px 4px; font-size:12px; color:#65676b }
      .pv-lireax { display:inline-flex; align-items:center }
      .pv-lireax .rx { width:17px; height:17px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; margin-right:-4px; font-size:10px; border:1.5px solid #fff }
      .pv-lireax .rx.like { background:#378fe9 } .pv-lireax .rx.cel { background:#6dae4f } .pv-lireax .rx.love { background:#df704d; color:#fff }
      .pv-lirn { margin-left:6px } .pv-lic { margin-left:auto }
      .pv-feed.li { border-radius:10px }
      .pv-feed.li .pv-nocover { aspect-ratio:1.91/1 }
      .pv-litext { padding:0 14px 10px; font-size:13.5px; color:#1c1e21; line-height:1.5 }
      .pv-litext-body { display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden }
      .pv-vermas { color:#65676b; font-weight:600 }
      .pv-liactions { display:flex; border-top:1px solid #e4e6eb; margin-top:2px }
      .pv-liactions span { flex:1; display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:11px 0; font-size:13px; font-weight:600; color:#65676b }

      .pv-vert { position:relative; width:258px; max-width:100%; border-radius:22px; overflow:hidden; background:#0c0c0e; box-shadow:0 28px 64px -24px rgba(20,15,45,.8) }
      .pv-vgrad { position:absolute; left:0; right:0; pointer-events:none }
      .pv-vgrad.top { top:0; height:96px; background:linear-gradient(180deg,rgba(0,0,0,.45),transparent) }
      .pv-vgrad.bot { bottom:0; height:38%; background:linear-gradient(0deg,rgba(0,0,0,.7) 2%,rgba(0,0,0,.2) 45%,transparent) }
      .pv-storybar { position:absolute; top:14px; left:14px; right:14px; height:3px; background:rgba(255,255,255,.35); border-radius:3px } .pv-storybar i { display:block; height:100%; background:#fff; border-radius:3px; box-shadow:0 0 6px rgba(255,255,255,.6) }
      .pv-vtop { position:absolute; top:30px; left:15px; right:15px; display:flex; align-items:center; gap:7px; color:#fff; text-shadow:0 1px 4px rgba(0,0,0,.5) }
      .pv-vtop .pv-av.ring { width:30px; height:30px; border:2px solid rgba(255,255,255,.9) }
      .pv-vtop b { font-size:13.5px; font-weight:800 }
      .pv-verif { display:inline-flex; align-items:center; justify-content:center; width:14px; height:14px; border-radius:50%; background:#3897f0 }
      .pv-ago { font-size:12px; color:rgba(255,255,255,.85); font-weight:500 }
      .pv-tside { position:absolute; right:12px; bottom:26px; display:flex; flex-direction:column; align-items:center; gap:18px }
      .pv-tprofile { position:relative; width:46px; height:46px; border-radius:50%; border:2px solid #fff; margin-bottom:4px; box-shadow:0 4px 12px rgba(0,0,0,.4) }
      .pv-follow { position:absolute; bottom:-9px; left:50%; transform:translateX(-50%); width:20px; height:20px; border-radius:50%; background:#fe2c55; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 6px rgba(0,0,0,.4) }
      .pv-tact { display:flex; flex-direction:column; align-items:center; gap:5px; filter:drop-shadow(0 2px 5px rgba(0,0,0,.55)) }
      .pv-tact small { font-size:12px; font-weight:800; color:#fff }
      .pv-vcap { position:absolute; left:15px; right:15px; bottom:20px; color:#fff; text-shadow:0 1px 5px rgba(0,0,0,.6) }
      .pv-vcap b { display:block; font-size:14px; font-weight:800; margin-bottom:5px }
      .pv-vcap > span { font-size:12.5px; line-height:1.5; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden }
      .pv-music { display:flex; align-items:center; gap:7px; margin-top:10px; font-size:12px; font-weight:600 }
      .pv-music span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis }

      .cal { background:#fff; border:1px solid var(--line); border-radius:22px; padding:20px; box-shadow:var(--shadow) }
      .cal-head { display:flex; align-items:center; gap:14px; margin-bottom:16px }
      .cal-nav { display:flex; gap:6px }
      .cal-nav button { width:36px; height:36px; border-radius:11px; border:1.5px solid var(--line); background:#fff; color:var(--ink2); display:flex; align-items:center; justify-content:center; cursor:pointer; transition:.14s }
      .cal-nav button:hover { border-color:var(--v); color:var(--v); background:#faf8ff }
      .cal-title { flex:1 } .cal-title h2 { font-size:20px; font-weight:800; color:var(--ink); margin:0; letter-spacing:-.02em }
      .cal-title span { font-size:12.5px; font-weight:600; color:var(--ink3) }
      .cal-today { border:1.5px solid var(--line); background:#fff; color:var(--ink2); font-size:13px; font-weight:700; padding:9px 18px; border-radius:11px; cursor:pointer; font-family:inherit; transition:.14s }
      .cal-today:hover { border-color:var(--v); color:var(--v); background:#faf8ff }
      .cal-modeseg { display:inline-flex; background:#efedf7; border:1px solid var(--line); border-radius:11px; padding:3px; gap:2px }
      .cal-modeseg button { border:none; background:transparent; color:var(--ink2); font-size:12.5px; font-weight:700; padding:6px 13px; border-radius:8px; cursor:pointer; font-family:inherit }
      .cal-modeseg button.on { background:#fff; color:var(--ink); box-shadow:0 1px 3px rgba(30,20,50,.14) }
      .cal-grid.sem .cal-day { min-height:340px }
      .cal-grid.sem .cal-ev { padding:6px 8px; font-size:11.5px }
      .cal-weekdays { display:grid; grid-template-columns:repeat(7,1fr); gap:8px; margin-bottom:8px }
      .cal-weekdays div { text-align:center; font-size:11px; font-weight:700; color:var(--ink3); text-transform:uppercase; letter-spacing:.06em; padding:2px 0 }
      .cal-grid { display:flex; flex-direction:column; gap:8px }
      .cal-week { display:grid; grid-template-columns:repeat(7,1fr); gap:8px }
      .cal-day { position:relative; min-height:96px; border:1px solid #ece7f5; border-radius:13px; padding:7px; cursor:pointer; transition:.14s; display:flex; flex-direction:column; gap:5px; background:#fff; overflow:hidden }
      .cal-day.weekend { background:#f5f2fb }
      .cal-day:hover { border-color:#cdbdf6; box-shadow:0 8px 20px -14px rgba(90,60,180,.45); transform:translateY(-1px) }
      .cal-day.ro { cursor:default } .cal-day.ro:hover { transform:none; box-shadow:none; border-color:#f0ecf8 }
      .cal-day.out { background:#f7f6fb; opacity:.5 }
      .cal-day.today { border-color:#cbb8fb; background:#f8f4ff }
      .cal-daynum { display:flex; align-items:center; justify-content:flex-end; font-size:12.5px; font-weight:700; color:var(--ink2) }
      .cal-day.today .cal-daynum span { display:grid; place-items:center; width:24px; height:24px; border-radius:50%; background:linear-gradient(135deg,var(--v),var(--v2)); color:#fff; font-weight:800; box-shadow:0 4px 10px -3px rgba(124,92,255,.7) }
      .cal-events { display:flex; flex-direction:column; gap:4px; min-width:0 }
      .cal-ev { display:flex; align-items:center; gap:5px; border:none; border-radius:7px; padding:4px 7px; font-size:11px; font-weight:600; cursor:pointer; font-family:inherit; text-align:left; min-width:0; transition:.12s }
      .cal-ev:hover { filter:brightness(.97); transform:translateX(1px) }
      .cal-ev-red { width:16px; height:16px; border-radius:5px; display:flex; align-items:center; justify-content:center; flex-shrink:0; box-shadow:0 1px 3px -1px rgba(0,0,0,.35) }
      .cal-grid.sem .cal-ev-red { width:18px; height:18px; border-radius:6px }
      .cal-ev-st { width:7px; height:7px; border-radius:50%; flex-shrink:0 }
      .cal-ev-em { flex-shrink:0; font-size:11px; line-height:1 }
      .cal-ev-name { display:none }
      .cal-grid.sem .cal-ev-name { display:inline; flex-shrink:0; font-weight:800; font-size:10.5px; text-transform:uppercase; letter-spacing:.02em; opacity:.85 }
      .cal-grid.sem .cal-ev-name::after { content:'·'; margin:0 3px; opacity:.5 }
      .cal-ev-tx { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-weight:700 }
      .cal-ev-re { flex-shrink:0; margin-left:auto; font-size:11px }
      .cal-more { font-size:10.5px; font-weight:700; color:var(--v); padding-left:5px }
      .cal-add { position:absolute; right:7px; bottom:7px; width:22px; height:22px; border-radius:8px; display:flex; align-items:center; justify-content:center; color:#c3b6ea; opacity:0; transition:.14s }
      .cal-day:hover .cal-add { opacity:1; background:#f1ebff; color:var(--v) }
      .cal-hint { display:flex; align-items:center; gap:7px; justify-content:center; margin-top:16px; font-size:12.5px; color:var(--ink3) }

      .repo-gallery-bar { display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; margin-bottom:14px }
      .repo-chips { display:flex; gap:8px; flex-wrap:wrap }
      .repo-chip { display:inline-flex; align-items:center; gap:6px; padding:9px 15px; border-radius:999px; border:1.5px solid var(--line); background:#fff; color:var(--ink2); font-size:13px; font-weight:600; cursor:pointer; font-family:inherit; transition:.14s }
      .repo-chip.sm { padding:7px 13px; font-size:12.5px }
      .repo-chip:hover { border-color:#d6cef0 }
      .repo-chip.active { color:#fff; background:var(--ink); border-color:var(--ink) }
      .repo-chip-n { opacity:.7; font-weight:700 }
      .repo-search { position:relative; display:flex; align-items:center; min-width:200px; max-width:300px; flex:1; justify-content:flex-end }
      .repo-search svg { position:absolute; left:13px; color:var(--ink3) }
      .repo-search input { width:100%; padding:11px 13px 11px 38px; border-radius:12px; border:1.5px solid var(--line); background:#fff; color:var(--ink); font-size:13.5px; outline:none; font-family:inherit; transition:.14s }
      .repo-search input:focus { border-color:var(--v); box-shadow:0 0 0 4px rgba(124,92,255,.12) }
      .repo-group { margin-bottom:30px }
      .repo-group-head { display:flex; align-items:center; gap:10px; margin-bottom:15px }
      .repo-group-head h3 { font-size:15px; font-weight:800; color:var(--ink); margin:0; letter-spacing:-.01em; text-transform:capitalize }
      .repo-group-head span { font-size:12px; font-weight:700; color:var(--ink3); background:#efedf6; padding:2px 9px; border-radius:999px }
      .repo-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(224px,1fr)); gap:18px }
      .repo-item { background:#fff; border:1px solid var(--line); border-radius:18px; overflow:hidden; box-shadow:var(--shadow); display:flex; flex-direction:column; cursor:pointer; transition:.16s }
      .repo-item:hover { border-color:#d6cef0; transform:translateY(-3px); box-shadow:0 1px 2px rgba(30,20,50,.04), 0 22px 40px -26px rgba(50,32,92,.4) }
      .repo-item-img { position:relative; aspect-ratio:4/5; overflow:hidden; background:#15111f }
      .img-blur { position:absolute; inset:-8%; background-size:cover; background-position:center; filter:blur(20px) brightness(.62); transform:scale(1.15) }
      .repo-item-img img { position:relative; z-index:1; width:100%; height:100%; object-fit:contain; transition:transform .35s }
      .repo-item:hover .repo-item-img img { transform:scale(1.04) }
      .repo-item-ph { width:100%; height:100%; display:flex; align-items:center; justify-content:center; position:relative }
      .repo-item-ph span { font-size:50px; filter:drop-shadow(0 4px 10px rgba(0,0,0,.25)) }
      .repo-badges { position:absolute; top:9px; left:9px; display:flex; gap:5px; z-index:1 }
      .repo-badge { width:25px; height:25px; border-radius:8px; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 8px rgba(0,0,0,.28) }
      .repo-item-estado { position:absolute; top:9px; right:9px; display:inline-flex; align-items:center; gap:4px; font-size:10.5px; font-weight:800; color:#fff; padding:3px 9px; border-radius:999px; box-shadow:0 2px 8px rgba(0,0,0,.28); z-index:1 }
      .repo-item-date { position:absolute; bottom:9px; right:9px; font-size:11px; font-weight:700; color:#fff; background:rgba(15,10,25,.55); padding:3px 10px; border-radius:999px; backdrop-filter:blur(4px); z-index:1 }
      .repo-item-body { padding:12px 14px 13px; display:flex; flex-direction:column; gap:7px; flex:1 }
      .repo-item-tags { display:flex; gap:5px; flex-wrap:wrap }
      .repo-fmt-pill { display:inline-flex; align-items:center; gap:4px; font-size:11px; font-weight:700; padding:3px 9px; border-radius:999px; background:#efedf6; color:#4a4560 }
      .repo-cat-pill { display:inline-flex; align-items:center; gap:4px; font-size:11px; font-weight:700; padding:3px 9px; border-radius:999px }
      .repo-item-title { font-size:14px; font-weight:700; color:var(--ink); line-height:1.3 }
      .repo-item-note { font-size:12.5px; color:var(--ink2); margin:0; line-height:1.45; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden }
      .repo-fb-row { display:flex; gap:6px; flex-wrap:wrap; margin-top:2px }
      .repo-fb { display:inline-flex; align-items:center; gap:3px; font-size:11px; font-weight:700; padding:3px 8px; border-radius:999px; background:#f2f0f8; color:#4a4560 }
      .repo-empty { text-align:center; padding:60px 20px; color:var(--ink3); display:flex; flex-direction:column; align-items:center; gap:14px; background:#fff; border:1px dashed #dcd6ec; border-radius:20px }
      .repo-empty-ic { width:60px; height:60px; border-radius:18px; background:#f2eeff; color:var(--v); display:flex; align-items:center; justify-content:center }
      .repo-empty p { margin:0; font-size:14px }

      .repo-field { display:flex; flex-direction:column; gap:7px }
      .repo-field.grow { flex:1; min-width:200px }
      .repo-field > label { font-size:12.5px; font-weight:700; color:var(--ink2); display:flex; align-items:center; gap:5px }
      .repo-input { padding:12px 14px; border-radius:12px; border:1.5px solid var(--line); background:#fff; color:var(--ink); font-size:14px; outline:none; font-family:inherit; width:100%; transition:.14s }
      .repo-input:focus { border-color:var(--v); box-shadow:0 0 0 4px rgba(124,92,255,.12) }
      textarea.repo-input { resize:vertical; line-height:1.5 }
      .repo-fields { display:flex; gap:14px; flex-wrap:wrap }
      .repo-redes { display:flex; gap:10px; flex-wrap:wrap }
      .repo-red { display:flex; align-items:center; gap:8px; padding:12px 17px; border-radius:14px; border:1.5px solid var(--line); background:#fff; color:var(--ink2); font-size:14px; font-weight:600; cursor:pointer; font-family:inherit; transition:.14s }
      .repo-red:hover { border-color:#cfc7e6 } .repo-red.on { font-weight:700 }
      .repo-cats { display:flex; gap:8px; flex-wrap:wrap }
      .repo-cat { display:inline-flex; align-items:center; gap:6px; padding:9px 14px; border-radius:12px; border:1.5px solid var(--line); background:#fff; color:var(--ink2); font-size:13px; font-weight:600; cursor:pointer; font-family:inherit; transition:.14s }
      .repo-cat:hover { border-color:#cfc7e6 } .repo-cat.on { font-weight:700 }
      .repo-drop { display:flex; flex-direction:column; align-items:center; gap:4px; border:2px dashed #d6cef0; border-radius:14px; padding:22px; text-align:center; cursor:pointer; transition:.16s; color:var(--ink2) }
      .repo-drop.sm { padding:18px } .repo-drop:hover { border-color:var(--v); background:#f9f7ff }
      .repo-drop-ic { width:42px; height:42px; border-radius:13px; background:#efeaff; color:var(--v); display:flex; align-items:center; justify-content:center; margin-bottom:2px }
      .repo-drop b { font-size:13.5px; color:var(--ink) } .repo-drop small { font-size:12px; color:var(--ink3) }
      .repo-pending { display:flex; gap:10px; flex-wrap:wrap }
      .repo-pcard { position:relative; width:84px; height:84px; border-radius:13px; overflow:hidden; border:1px solid var(--line); flex-shrink:0 }
      .repo-pcard img { width:100%; height:100%; object-fit:cover }
      .repo-pcard.add { display:flex; align-items:center; justify-content:center; cursor:pointer; color:var(--ink3); background:#f6f4fb; border-style:dashed }
      .repo-pcard.add:hover { color:var(--v); border-color:var(--v) }
      .repo-px { position:absolute; top:5px; right:5px; width:22px; height:22px; border-radius:50%; border:none; background:rgba(15,10,25,.6); color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer }

      .est-modal { position:fixed; inset:0; z-index:60; background:rgba(20,12,36,.5); backdrop-filter:blur(6px); display:flex; align-items:flex-start; justify-content:center; padding:32px 16px; overflow-y:auto; animation:repofade .2s }
      .est-modal-card { background:#fff; border-radius:24px; width:100%; max-width:580px; box-shadow:0 40px 90px -24px rgba(30,15,60,.6); display:flex; flex-direction:column; margin:auto; animation:reposlide .28s cubic-bezier(.2,.9,.3,1) }
      .est-modal-head { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:20px 24px; border-bottom:1px solid #f0ecf8 }
      .est-modal-head h3 { font-size:18px; font-weight:800; color:var(--ink); margin:0 }
      .est-modal-head small { font-size:12.5px; color:var(--ink3) }
      .est-modal-head button { flex-shrink:0; width:34px; height:34px; border-radius:10px; border:none; background:#f2f0f8; color:var(--ink2); display:flex; align-items:center; justify-content:center; cursor:pointer }
      .est-modal-body { padding:22px 24px }
      .est-modal-foot { display:flex; gap:10px; justify-content:flex-end; padding:16px 24px; border-top:1px solid #f0ecf8; position:sticky; bottom:0; background:#fff; border-radius:0 0 24px 24px }
      .est-modal-card.wide { max-width:920px }
      .est-modal-split { display:flex; align-items:stretch; min-height:0 }
      .est-modal-split .est-modal-body { flex:1; min-width:0 }
      .est-modal-pv { width:312px; flex-shrink:0; background:#eceef6; border-left:1px solid #f0ecf8; padding:22px 20px; display:flex; flex-direction:column; align-items:center; gap:14px }
      .est-pv-label { display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:800; color:var(--v); text-transform:uppercase; letter-spacing:.05em; align-self:flex-start }
      .est-pv-empty { font-size:12.5px; color:var(--ink3); text-align:center; padding:50px 12px; line-height:1.5 }
      @media(max-width:760px){ .est-modal-pv{ display:none } .est-modal-card.wide{ max-width:580px } }
      .repo-archive-btn { display:inline-flex; align-items:center; justify-content:center; gap:9px; padding:13px 24px; border-radius:14px; border:none; cursor:pointer; font-family:inherit; font-size:14.5px; font-weight:700; color:#fff; background:linear-gradient(135deg,var(--v),var(--v2)); box-shadow:0 12px 26px -12px rgba(124,92,255,.75); transition:.16s }
      .repo-archive-btn:hover:not(:disabled) { transform:translateY(-1px) }
      .repo-archive-btn:disabled { opacity:.5; cursor:default }

      .repo-lb { position:fixed; inset:0; z-index:65; background:rgba(15,8,28,.85); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; padding:24px; animation:repofade .2s }
      .repo-lb-x { position:absolute; top:22px; right:24px; width:44px; height:44px; border-radius:50%; border:none; background:rgba(255,255,255,.14); color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer }
      .repo-lb-x:hover { background:rgba(255,255,255,.24) }
      .repo-lb-inner { display:flex; max-width:940px; width:100%; max-height:88vh; background:#fff; border-radius:24px; overflow:hidden; flex-wrap:wrap; box-shadow:0 40px 100px -30px rgba(0,0,0,.7); animation:reposlide .3s cubic-bezier(.2,.9,.3,1) }
      .repo-lb-inner img { flex:1; min-width:300px; max-height:88vh; object-fit:contain; background:#120c1e }
      .repo-lb-ph { flex:1; min-width:300px; min-height:340px; display:flex; align-items:center; justify-content:center }
      .repo-lb-ph span { font-size:96px; filter:drop-shadow(0 8px 20px rgba(0,0,0,.35)) }
      .repo-lb-meta { width:360px; padding:24px; display:flex; flex-direction:column; gap:12px; overflow-y:auto; max-height:88vh }
      .repo-lb-redes { display:flex; gap:8px; flex-wrap:wrap }
      .repo-lb-redes span { display:inline-flex; align-items:center; gap:6px; font-size:12px; font-weight:700; color:#fff; padding:5px 12px; border-radius:999px }
      .repo-lb-fecha-l { display:flex; align-items:center; gap:6px; font-size:13px; font-weight:600; color:var(--ink2); text-transform:capitalize }
      .repo-lb-meta h4 { font-size:18px; font-weight:800; color:var(--ink); margin:2px 0 0; letter-spacing:-.01em }
      .repo-lb-meta p { font-size:13.5px; color:var(--ink2); line-height:1.55; margin:0; white-space:pre-wrap }
      .repo-lb-link { display:inline-flex; align-items:center; gap:5px; font-size:13px; font-weight:700; color:var(--v); text-decoration:none; width:fit-content }
      .repo-muted { font-size:12.5px; color:var(--ink3) }
      .repo-sec { border-top:1px solid #f0ecf8; padding-top:14px; margin-top:4px; display:flex; flex-direction:column; gap:10px }
      .repo-sec-t { display:flex; align-items:center; gap:6px; font-size:11.5px; font-weight:800; color:var(--v); text-transform:uppercase; letter-spacing:.05em }
      .repo-estados { display:flex; gap:6px; flex-wrap:wrap }
      .est-pill { display:inline-flex; align-items:center; gap:5px; font-size:12px; font-weight:600; padding:7px 11px; border-radius:10px; border:1.5px solid var(--line); background:#fff; color:var(--ink2); cursor:pointer; font-family:inherit }
      .est-pill:disabled { cursor:default }
      .repo-aprob { display:flex; gap:6px; flex-wrap:wrap }
      .apr-btn { flex:1; min-width:96px; display:inline-flex; align-items:center; justify-content:center; gap:5px; padding:10px; border-radius:11px; border:1.5px solid var(--line); background:#fff; color:var(--ink2); font-size:12.5px; font-weight:600; cursor:pointer; font-family:inherit; transition:.14s }
      .apr-btn:hover { border-color:#cfc7e6 }
      .repo-fb-fields { display:flex; gap:10px } .repo-fb-fields .repo-field { flex:1 }
      .met-grid { display:grid; grid-template-columns:1fr 1fr; gap:9px }
      .met-item { display:flex; flex-direction:column; gap:5px }
      .met-lbl { display:inline-flex; align-items:center; gap:5px; font-size:11.5px; font-weight:600; color:var(--ink2) }
      .met-input { padding:9px 11px; border-radius:10px; border:1.5px solid var(--line); background:#fff; color:var(--ink); font-size:14px; font-weight:700; outline:none; font-family:inherit; width:100% }
      .met-input:focus { border-color:var(--v); box-shadow:0 0 0 4px rgba(124,92,255,.12) }
      .met-input:disabled { background:#f7f6fb; color:var(--ink2) }
      .met-tiles { display:grid; grid-template-columns:repeat(auto-fit,minmax(110px,1fr)); gap:12px }
      .met-tile { background:#faf9fd; border:1px solid var(--line); border-radius:14px; padding:14px; text-align:center }
      .met-tile .mt-n { font-size:22px; font-weight:800; color:var(--ink); letter-spacing:-.02em; margin-top:6px }
      .met-tile .mt-l { font-size:11.5px; font-weight:600; color:var(--ink3); margin-top:2px }
      .chk-item { display:flex; align-items:center; gap:9px; font-size:13.5px; color:var(--ink) }
      .chk-item .done { text-decoration:line-through; color:var(--ink3) }
      .chk-item span { flex:1 }
      .chk-box { width:20px; height:20px; border-radius:6px; border:1.5px solid #cfc7e6; background:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer; color:#fff; flex-shrink:0 }
      .chk-box.on { background:#0a7c4a; border-color:#0a7c4a }
      .chk-del { background:none; border:none; color:#c9c4d6; cursor:pointer; display:flex } .chk-del:hover { color:#d9534f }
      .chk-add { display:flex; gap:8px }
      .chk-add .repo-input { flex:1 }
      .chk-add button { width:42px; flex-shrink:0; border:none; border-radius:11px; background:linear-gradient(135deg,var(--v),var(--v2)); color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer }
      .com-item { display:flex; gap:9px }
      .com-av { width:30px; height:30px; border-radius:9px; background:linear-gradient(135deg,#7c5cff,#b06cff); color:#fff; display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:800; flex-shrink:0 }
      .com-body { flex:1; background:#f7f6fb; border-radius:12px; padding:8px 11px }
      .com-head { display:flex; align-items:center; justify-content:space-between; gap:8px }
      .com-head b { font-size:12.5px; color:var(--ink); text-transform:capitalize }
      .com-head span { font-size:11px; color:var(--ink3) }
      .com-body p { font-size:13px; color:var(--ink2); margin:2px 0 0; line-height:1.45; white-space:pre-wrap }
      .com-img { display:inline-flex; align-items:center; gap:3px; font-size:10.5px; font-weight:700; color:var(--v); background:rgba(124,92,255,.12); padding:1px 7px; border-radius:999px; margin:3px 0 1px }
      .com-sobre { display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:8px; font-size:12px; color:var(--ink3) }
      .com-sobre > span { font-weight:600 }
      .com-sobre button { border:1px solid var(--line); background:#fff; color:var(--ink2); font-size:11.5px; font-weight:600; padding:4px 10px; border-radius:999px; cursor:pointer; font-family:inherit; transition:.14s }
      .com-sobre button:hover { border-color:#cdbdf6 }
      .com-sobre button.on { background:var(--v); border-color:var(--v); color:#fff }
      .est-wrap.dark .com-body { background:#211b33 } .est-wrap.dark .com-sobre button { background:#211b33 }
      .hist-list { display:flex; flex-direction:column; position:relative; padding-left:6px }
      .hist-item { display:flex; gap:11px; padding:6px 0 }
      .hist-dot { width:9px; height:9px; border-radius:50%; background:var(--v); flex-shrink:0; margin-top:4px; box-shadow:0 0 0 3px rgba(124,92,255,.15) }
      .hist-item:not(:last-child) .hist-dot::after { content:''; position:absolute; width:1.5px; background:var(--line); left:9.5px; margin-top:13px; height:22px }
      .hist-body { display:flex; flex-direction:column; line-height:1.35 }
      .hist-acc { font-size:13px; font-weight:600; color:var(--ink) }
      .hist-meta { font-size:11.5px; color:var(--ink3); text-transform:capitalize }
      .repo-lb-actions { display:flex; gap:8px; flex-wrap:wrap; margin-top:6px }
      .repo-lb-actions button { flex:1; min-width:100px; display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:10px; border-radius:11px; border:1.5px solid var(--line); background:#fff; color:var(--ink); font-size:13px; font-weight:600; cursor:pointer; font-family:inherit; transition:.14s }
      .repo-lb-actions button:hover { border-color:#d6cef0 }
      .repo-lb-actions button.del:hover { border-color:#d9534f; color:#d9534f; background:#fdf2f1 }

      .repo-fx { position:fixed; inset:0; z-index:70; display:flex; align-items:center; justify-content:center; background:rgba(15,10,25,.42); animation:repofade .2s }
      .repo-fx-card { background:#fff; border-radius:24px; padding:32px 44px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:12px; box-shadow:0 40px 80px -22px rgba(0,0,0,.45); animation:repopop .38s cubic-bezier(.2,1.3,.5,1) }
      .repo-fx-ring { width:76px; height:76px; border-radius:50%; background:linear-gradient(135deg,var(--v),var(--v2)); color:#fff; display:flex; align-items:center; justify-content:center; box-shadow:0 14px 30px -8px rgba(124,92,255,.7) }
      .repo-fx-card b { font-size:19px; color:var(--ink) }
      .repo-fx-redes { display:flex; gap:8px }
      .repo-fx-redes span { display:inline-flex; align-items:center; gap:6px; font-size:12px; font-weight:700; color:#fff; padding:5px 12px; border-radius:999px }
      .repo-toast { position:fixed; bottom:28px; left:50%; transform:translateX(-50%); z-index:80; background:var(--ink); color:#fff; padding:13px 22px; border-radius:13px; font-size:13.5px; font-weight:600; box-shadow:0 16px 38px -12px rgba(0,0,0,.55); animation:reposlide .25s }

      @media(max-width:720px){
        .est-wrap{ padding:16px 12px 60px } .est-hero{ padding:22px 18px } .est-hero h1{ font-size:24px }
        .repo-lb-meta{ width:100% } .cal-day{ min-height:74px; border-radius:11px } .cal-ev-tx{ display:none } .cal{ padding:14px } .cal-summary{ gap:12px } .sum-sep{ display:none }
        .est-toolbar{ align-items:stretch }
        .est-viewseg{ overflow-x:auto; -webkit-overflow-scrolling:touch; scrollbar-width:none } .est-viewseg::-webkit-scrollbar{ display:none } .est-viewseg button{ flex:0 0 auto }
        .est-tools-right{ width:100% } .est-tools-right .est-add{ margin-left:auto }
        .cal-head{ flex-wrap:wrap; gap:10px } .cal-daynum{ font-size:11.5px }
        .repo-lb{ padding:0 } .repo-lb-inner{ max-height:100dvh; height:100dvh; border-radius:0; flex-direction:column }
        .lb-left{ max-height:none } .repo-lb-meta{ max-height:none }
        .est-modal-card{ max-width:100% } .pres{ padding:0 } .pres-inner{ max-height:100dvh; height:100dvh; border-radius:0 } .pres-body{ padding:18px }
        .hs{ min-width:0 } .par-phone{ max-width:100% } .par-cell{ }
        .composer-card, .repo-composer{ max-width:100% }
      }
      @media(max-width:480px){
        .est-hero-stats{ grid-template-columns:1fr 1fr } .hs-n{ font-size:20px } .hs.main .hs-n{ font-size:22px }
        .cal-dow{ font-size:9px } .cal-daynum{ font-size:10.5px }
      }

      .est-tool.ico { padding:10px }
      .est-tool.qtoca b { color:var(--v) }
      .est-tool.qtoca.urg { border-color:#f0b3ad; color:#c0392b } .est-tool.qtoca.urg b { color:#c0392b }
      .qp-sec { margin-bottom:18px }
      .qp-sec-t { display:flex; align-items:center; gap:8px; font-size:11.5px; font-weight:800; text-transform:uppercase; letter-spacing:.04em; color:var(--ink3); margin-bottom:8px }
      .qp-sec-t span { background:#efedf6; color:var(--ink3); font-size:11px; padding:1px 8px; border-radius:999px }
      .qp-sec-t.hoy { color:var(--v) } .qp-sec-t.hoy span { background:#f1ebff; color:var(--v) }
      .qp-sec-t.urg { color:#c0392b } .qp-sec-t.urg span { background:#fdeaea; color:#c0392b }
      .qp-item { display:flex; align-items:center; gap:11px; width:100%; padding:10px 11px; border:1px solid var(--line); border-radius:13px; background:var(--sf,#fff); cursor:pointer; font-family:inherit; text-align:left; margin-bottom:7px; transition:.12s }
      .qp-item:hover { border-color:#d6cef0; background:#faf9ff }
      .qp-red { width:30px; height:30px; border-radius:9px; display:flex; align-items:center; justify-content:center; flex-shrink:0 }
      .qp-main { flex:1; min-width:0; display:flex; flex-direction:column; gap:1px }
      .qp-tit { font-size:13.5px; font-weight:700; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
      .qp-sub { font-size:11.5px; color:var(--ink3); text-transform:capitalize }
      .qp-estado { display:inline-flex; align-items:center; gap:4px; font-size:11px; font-weight:700; padding:4px 9px; border-radius:999px; flex-shrink:0 }
      .est-wrap.dark .qp-item { background:#251f37; border-color:#3a3252 } .est-wrap.dark .qp-item:hover { background:#2a2340 }
      .est-wrap.dark .qp-sec-t span { background:#2b2542 }

      /* Anuncio pagado */
      .pago-toggle { display:inline-flex; align-items:center; gap:9px; font-size:13.5px; font-weight:600; color:var(--ink2); cursor:pointer; padding:11px 14px; border:1.5px solid var(--line); border-radius:12px; background:var(--sf,#fff); width:100%; transition:.14s }
      .pago-toggle.sm { padding:9px 12px; font-size:12.5px }
      .pago-toggle input { width:16px; height:16px; accent-color:#d97706; cursor:pointer }
      .pago-toggle svg { color:#d97706 }
      .pago-toggle.on { border-color:#f0c14b; background:#fff8e8; color:#9a6a12 }
      .pago-dias { display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-top:10px; font-size:13px; color:var(--ink2); font-weight:600 }
      .pago-quick { border:1.5px solid var(--line); background:var(--sf,#fff); color:var(--ink2); font-size:12.5px; font-weight:700; width:34px; height:34px; border-radius:9px; cursor:pointer; font-family:inherit }
      .pago-quick.on, .pago-quick:hover { border-color:#d97706; color:#9a6a12; background:#fff8e8 }
      .paid-badge { display:inline-flex; align-items:center; gap:6px; font-size:12.5px; font-weight:800; color:#9a6a12; background:linear-gradient(180deg,#fff6e0,#ffeec6); border:1px solid #f2d998; padding:6px 12px; border-radius:10px; width:fit-content }
      .repo-fb.paid { background:#fff4e0; color:#9a6a12 }
      .ag-paid { display:inline-flex; align-items:center; color:#d97706 }
      .cal-ev.paid { box-shadow:inset 2px 0 0 #d97706 }
      .cal-ev-paid { display:inline-flex; align-items:center; color:#d97706; flex-shrink:0 }
      .cal-cont { display:flex; align-items:center; gap:4px; border:none; border-radius:7px; padding:3px 7px; font-size:10.5px; font-weight:700; cursor:pointer; font-family:inherit; text-align:left; min-width:0; opacity:.85; font-style:italic }
      .cal-cont:hover { opacity:1 }
      .est-wrap.dark .paid-badge { background:#3a2c10; border-color:#5a4418; color:#f5c451 }
      .est-wrap.dark .repo-fb.paid { background:#3a2c10; color:#f5c451 }
      .est-wrap.dark .pago-toggle.on, .est-wrap.dark .pago-quick.on, .est-wrap.dark .pago-quick:hover { background:#3a2c10; color:#f5c451; border-color:#7a5c1a }

      /* ========================= MODO OSCURO ========================= */
      .est-wrap.dark { --ink:#eceaf6; --ink2:#b3adca; --ink3:#7d7796; --line:#332c4a; --shadow:0 1px 2px rgba(0,0,0,.4), 0 18px 40px -26px rgba(0,0,0,.75) }
      .est-wrap.dark .cal, .est-wrap.dark .cal-summary, .est-wrap.dark .pres-bar, .est-wrap.dark .repo-item, .est-wrap.dark .inf-card, .est-wrap.dark .inf-kpi, .est-wrap.dark .ag-day, .est-wrap.dark .est-modal-card, .est-wrap.dark .repo-fx-card, .est-wrap.dark .est-confirm-card, .est-wrap.dark .repo-empty { background:#1b1727; border-color:#2f2846 }
      .est-wrap.dark .repo-input, .est-wrap.dark .repo-search input, .est-wrap.dark .repo-red, .est-wrap.dark .repo-cat, .est-wrap.dark .repo-chip, .est-wrap.dark .cal-today, .est-wrap.dark .cal-nav button, .est-wrap.dark .est-tool, .est-wrap.dark .est-viewseg button.on, .est-wrap.dark .pres-input, .est-wrap.dark .met-input, .est-wrap.dark .fbbtn, .est-wrap.dark .apr-btn, .est-wrap.dark .est-pill, .est-wrap.dark .repo-btn.ghost, .est-wrap.dark .repo-lb-actions button, .est-wrap.dark .pap-rest, .est-wrap.dark .pap-del, .est-wrap.dark .ec-no, .est-wrap.dark .agq { background:#251f37; border-color:#3a3252; color:var(--ink) }
      .est-wrap.dark .est-viewseg, .est-wrap.dark .est-readonly, .est-wrap.dark .cal-modeseg { background:#251f37; border-color:#3a3252 }
      .est-wrap.dark .cal-day { background:#1f1a2e; border-color:#2b2542 }
      .est-wrap.dark .cal-day.weekend { background:#1a1626 }
      .est-wrap.dark .cal-day.out { background:#181420 }
      .est-wrap.dark .cal-day.today { background:#271f3f; border-color:#6d5ad6 }
      .est-wrap.dark .cal-day:hover { background:#26203a; border-color:#4a3d78 }
      .est-wrap.dark .sum-chip, .est-wrap.dark .met-tile, .est-wrap.dark .repo-fmt-pill, .est-wrap.dark .repo-fb, .est-wrap.dark .com-body, .est-wrap.dark .top-n { background:#251f37 }
      .est-wrap.dark .inf-bar, .est-wrap.dark .pres-track { background:#2b2542 }
      .est-wrap.dark .top-row:hover, .est-wrap.dark .ag-item:hover, .est-wrap.dark .repo-cat:hover, .est-wrap.dark .top-row:hover { background:#231e34 }
      .est-wrap.dark .repo-item-img, .est-wrap.dark .repo-item-ph { background:#251f37 }
      .est-wrap.dark .est-modal-split .est-modal-body { background:#1b1727 }
      .est-wrap.dark .est-modal-pv { background:#161221 }
      .est-wrap.dark .est-modal-head, .est-wrap.dark .est-modal-foot, .est-wrap.dark .repo-sec, .est-wrap.dark .ag-item, .est-wrap.dark .top-row, .est-wrap.dark .pap-item { border-color:#2f2846 }
      .est-wrap.dark .est-modal-foot { background:#1b1727 }
      .est-wrap.dark .est-modal-head button { background:#251f37 }
      .est-wrap.dark .lb-toggle { background:#161221 } .est-wrap.dark .lb-left { background:#120f1c } .est-wrap.dark .lb-toggle button.on { background:#251f37; color:var(--ink) }
      .est-wrap.dark .ideas-panel { background:#201a33; border-color:#372e57 }
      .est-wrap.dark .plant-bar { background:#231d36; border-color:#372e57 }
      .est-wrap.dark .plant-chip, .est-wrap.dark .plant-save, .est-wrap.dark .hash-menu, .est-wrap.dark .hash-item > button:first-child:hover { background:#251f37; border-color:#3a3252 }
      .est-wrap.dark .ag-date { background:#161221; border-color:#2f2846 }
      .est-wrap.dark .repo-fb-panel { background:#231d36; border-color:#372e57 }
      .est-wrap.dark .repo-group-head span, .est-wrap.dark .repo-chip-n { color:var(--ink3) }
      .est-wrap.dark .repo-item-note, .est-wrap.dark .cal-title span, .est-wrap.dark .repo-lb-meta p { color:var(--ink2) }
      .est-wrap.dark .repo-empty { border-color:#332c4a }
      .est-wrap.dark .est-viewseg button.on, .est-wrap.dark .lb-toggle button.on { box-shadow:0 1px 3px rgba(0,0,0,.4) }
      .est-wrap.dark .est-tool.ico { color:#f5c451 }
      html[data-estudio-dark] .est-shell { background:#131019 !important }
      html[data-estudio-dark] .est-top { box-shadow:0 8px 30px -18px rgba(0,0,0,.9) }
    `}</style>
  )
}
