import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ACTUALIZADO } from '@/app/dkv/legal-data'

const C = { teal: '#095751', tealDeep: '#063f3b', taupe: '#6A625A', text: '#1b2320', border: '#e7e6e0', cream: '#F3F4E7' }
const font = 'var(--font-jakarta), system-ui, sans-serif'

/* Presentational shell shared by the legal pages (privacidad, aviso legal, cookies). */
export default function LegalShell({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  return (
    <div style={{ background: '#fff', color: C.text, fontFamily: font, minHeight: '100vh' }}>
      <header style={{ position: 'sticky', top: 0, zIndex: 30, background: 'rgba(255,255,255,.92)', backdropFilter: 'saturate(180%) blur(12px)', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 820, margin: '0 auto', padding: '0 24px', height: 66, display: 'flex', alignItems: 'center', gap: 18 }}>
          <Link href="/dkv" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dkv-logo.png" alt="DKV Seguros" style={{ height: 30, width: 'auto', display: 'block' }} />
          </Link>
          <Link href="/dkv" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: C.taupe, textDecoration: 'none', fontSize: 14.5, fontWeight: 600 }}><ArrowLeft size={16} /> Volver al inicio</Link>
        </div>
      </header>

      <style>{`
        /* Oculta el triángulo nativo del <details> en todos los navegadores */
        .legal-sec > summary::-webkit-details-marker { display: none; }
        .legal-sec > summary::marker { content: ''; }
        .legal-sec > summary:hover { background: #fafbf9; }
        .legal-sec[open] { border-color: #cfe0d9; box-shadow: 0 8px 26px -18px rgba(9,87,81,.5); }
        .legal-sec[open] > summary .legal-chev { transform: rotate(45deg); }
        .legal-sec > summary:focus-visible { outline: 3px solid #095751; outline-offset: -3px; }
        @media (max-width: 600px) {
          .legal-sec > summary { font-size: 17.5px !important; padding: 17px 16px !important; }
          .legal-sec > div { padding: 2px 16px 18px !important; }
        }
      `}</style>

      <main style={{ maxWidth: 900, margin: '0 auto', padding: '52px 24px 90px' }}>
        <span style={{ display: 'inline-block', background: C.cream, color: C.teal, fontSize: 13, fontWeight: 800, padding: '6px 15px', borderRadius: 999, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Legal</span>
        <h1 style={{ fontSize: 'clamp(34px,5vw,50px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '18px 0 8px' }}>{title}</h1>
        <p style={{ fontSize: 15, color: C.taupe, margin: '0 0 10px' }}>Última actualización: {ACTUALIZADO}</p>
        {intro && <p style={{ fontSize: 19.5, color: C.text, lineHeight: 1.62, margin: '20px 0 0', fontWeight: 500 }}>{intro}</p>}
        <p style={{ fontSize: 14.5, color: C.taupe, margin: '26px 0 0', fontWeight: 600 }}>
          Pulsa en cualquier apartado para desplegarlo 👇
        </p>
        <div className="legal-body" style={{ marginTop: 16 }}>{children}</div>
      </main>

      <footer style={{ borderTop: `1px solid ${C.border}`, background: '#fafbf9' }}>
        <div style={{ maxWidth: 820, margin: '0 auto', padding: '26px 24px', display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'center', fontSize: 13.5 }}>
          <Link href="/dkv/aviso-legal" style={{ color: C.teal, fontWeight: 600, textDecoration: 'none' }}>Aviso legal</Link>
          <Link href="/dkv/privacidad" style={{ color: C.teal, fontWeight: 600, textDecoration: 'none' }}>Política de privacidad</Link>
          <Link href="/dkv/cookies" style={{ color: C.teal, fontWeight: 600, textDecoration: 'none' }}>Política de cookies</Link>
          <span style={{ flex: 1 }} />
          <span style={{ color: C.taupe }}>© 2026 DKV Seguros de Salud</span>
        </div>
      </footer>
    </div>
  )
}

/* Apartado DESPLEGABLE. Usa <details>/<summary> nativos: accesibles con teclado,
   el contenido permanece en el DOM (bueno para SEO y para que sea legalmente servido)
   y no necesita JavaScript. */
export function Seccion({ titulo, children, abierto = false }: { titulo: string; children: React.ReactNode; abierto?: boolean }) {
  return (
    <details open={abierto} className="legal-sec" style={{ border: `1px solid ${C.border}`, borderRadius: 14, margin: '0 0 12px', background: '#fff', overflow: 'hidden' }}>
      <summary
        style={{
          cursor: 'pointer', listStyle: 'none', padding: '20px 22px',
          fontSize: 20, fontWeight: 800, color: '#0f1512', letterSpacing: '-0.02em',
          lineHeight: 1.35, display: 'flex', alignItems: 'center', gap: 14,
        }}
      >
        <span style={{ flex: 1 }}>{titulo}</span>
        <span className="legal-chev" aria-hidden="true" style={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', background: C.cream, color: C.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, fontWeight: 900, transition: 'transform .25s' }}>+</span>
      </summary>
      <div style={{ padding: '2px 22px 22px' }}>{children}</div>
    </details>
  )
}

/* Small helpers to keep the legal pages readable */
export function H2({ children }: { children: React.ReactNode }) {
  return <h2 style={{ fontSize: 24, fontWeight: 800, color: '#0f1512', letterSpacing: '-0.02em', margin: '36px 0 14px' }}>{children}</h2>
}
export function H3({ children }: { children: React.ReactNode }) {
  return <h3 style={{ fontSize: 19, fontWeight: 800, color: C.tealDeep, letterSpacing: '-0.01em', margin: '26px 0 12px' }}>{children}</h3>
}
export function P({ children }: { children: React.ReactNode }) {
  return <p style={{ fontSize: 17.5, color: '#3a423e', lineHeight: 1.72, margin: '0 0 16px' }}>{children}</p>
}
/* Aviso destacado (para avisos importantes dentro del texto legal). */
export function Nota({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: C.cream, borderLeft: `5px solid ${C.teal}`, borderRadius: '0 12px 12px 0', padding: '16px 19px', margin: '0 0 18px', fontSize: 16.5, color: '#3a423e', lineHeight: 1.62 }}>
      {children}
    </div>
  )
}
export function UL({ children }: { children: React.ReactNode }) {
  return <ul style={{ margin: '0 0 16px', paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 17.5, color: '#3a423e', lineHeight: 1.62 }}>{children}</ul>
}

/* Tabla responsive para el detalle de cookies y de destinatarios (exigido por la AEPD). */
export function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div style={{ overflowX: 'auto', margin: '0 0 20px', border: `1px solid ${C.border}`, borderRadius: 12 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15.5, minWidth: 560 }}>
        <thead>
          <tr style={{ background: C.cream }}>
            {head.map(h => (
              <th key={h} style={{ textAlign: 'left', padding: '13px 15px', fontWeight: 800, color: C.tealDeep, whiteSpace: 'nowrap' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ borderTop: `1px solid ${C.border}` }}>
              {r.map((c, j) => (
                <td key={j} style={{ padding: '13px 15px', color: '#3a423e', lineHeight: 1.55, verticalAlign: 'top' }}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
