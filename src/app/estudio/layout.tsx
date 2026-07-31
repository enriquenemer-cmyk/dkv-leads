'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { esEditor } from './permisos'
import { Archive, LogOut, HelpCircle, X, CalendarPlus, Eye, ThumbsUp, Check, Film, Euro } from 'lucide-react'

// Plataforma independiente del panel de leads: su propia entrada, su propia identidad
// y sus propios datos (tabla repositorio_contenido + bucket repositorio-contenido).
// Comparte el sistema de cuentas de Supabase para que el acceso sea seguro.
export default function EstudioLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [email, setEmail] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  const [ayuda, setAyuda] = useState(false)
  const isLogin = pathname.includes('/login')
  const editor = esEditor(email)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) { setEmail(data.session.user.email ?? null); setChecked(true) }
      else if (!isLogin) router.replace('/estudio/login')
      else setChecked(true)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session) { setEmail(session.user.email ?? null); setChecked(true) }
      else if (!isLogin) router.replace('/estudio/login')
    })
    return () => subscription.unsubscribe()
  }, [router, isLogin])

  async function salir() {
    await supabase.auth.signOut()
    router.replace('/estudio/login')
  }

  if (isLogin) return <>{children}</>
  if (!checked) return (
    <div style={{ minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0e1016', color: '#8b93a7', fontSize: 14, fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}>
      Cargando…
    </div>
  )
  if (!email) return null

  return (
    <div className="est-shell" style={{ minHeight: '100dvh', background: '#f4f3fa', fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}>
      <style>{`
        .est-top { position:sticky; top:0; z-index:40; display:flex; align-items:center; justify-content:space-between; gap:12px;
          padding:0 22px; height:62px; background:linear-gradient(100deg,#1a1330 0%,#2a1e4d 55%,#3a2a6b 100%);
          border-bottom:1px solid rgba(255,255,255,.08); box-shadow:0 8px 30px -18px rgba(40,20,90,.7) }
        .est-top-brand { display:flex; align-items:center; gap:11px; min-width:0 }
        .est-top-logo { width:36px; height:36px; border-radius:11px; background:linear-gradient(135deg,#7c5cff,#b06cff); display:flex; align-items:center; justify-content:center; box-shadow:0 8px 18px -6px rgba(124,92,255,.8); flex-shrink:0 }
        .est-top-name { color:#fff; font-weight:800; font-size:15.5px; letter-spacing:-.01em; line-height:1.1 }
        .est-top-sub { color:rgba(255,255,255,.5); font-size:11px; font-weight:500 }
        .est-top-right { display:flex; align-items:center; gap:10px }
        .est-role { display:inline-flex; align-items:center; gap:6px; font-size:12px; font-weight:700; padding:6px 12px; border-radius:999px; border:1px solid }
        .est-role.ed { color:#8affc8; background:rgba(20,200,130,.14); border-color:rgba(30,220,150,.3) }
        .est-role.ro { color:#d9ccff; background:rgba(255,255,255,.1); border-color:rgba(255,255,255,.18) }
        .est-top-btn { display:inline-flex; align-items:center; gap:7px; padding:8px 14px; border-radius:11px; border:1px solid rgba(255,255,255,.16); background:rgba(255,255,255,.07); color:#fff; font-size:13px; font-weight:600; cursor:pointer; font-family:inherit; transition:.14s }
        .est-top-btn:hover { background:rgba(255,255,255,.14) }
        .est-top-mail { color:rgba(255,255,255,.6); font-size:12.5px; font-weight:500; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
        @media(max-width:720px){ .est-top-mail,.est-top-sub{ display:none } .est-top{ padding:0 14px } .est-help-txt{ display:none } }

        .est-help { position:fixed; inset:0; z-index:90; background:rgba(20,12,36,.6); backdrop-filter:blur(6px); display:flex; align-items:flex-start; justify-content:center; padding:40px 16px; overflow-y:auto; animation:esthelpfade .2s }
        @keyframes esthelpfade { from { opacity:0 } }
        .est-help-card { background:#fff; border-radius:22px; width:100%; max-width:520px; margin:auto; box-shadow:0 40px 90px -24px rgba(30,15,60,.6); overflow:hidden; animation:esthelpup .28s cubic-bezier(.2,.9,.3,1) }
        @keyframes esthelpup { from { opacity:0; transform:translateY(14px) } }
        .est-help-hero { background:linear-gradient(120deg,#2a1e4d,#7c5cff); padding:22px 24px; color:#fff }
        .est-help-hero h3 { margin:0; font-size:19px; font-weight:800; letter-spacing:-.01em }
        .est-help-hero p { margin:4px 0 0; font-size:13px; color:rgba(255,255,255,.8); line-height:1.5 }
        .est-help-body { padding:20px 24px 24px }
        .est-help-step { display:flex; gap:13px; padding:12px 0; border-bottom:1px solid #f1eef8 }
        .est-help-step:last-child { border-bottom:none }
        .est-help-ic { width:38px; height:38px; border-radius:12px; flex-shrink:0; display:flex; align-items:center; justify-content:center; background:#f2eeff; color:#7c5cff }
        .est-help-step b { font-size:14px; color:#191527; display:block; margin-bottom:2px }
        .est-help-step span { font-size:13px; color:#615c74; line-height:1.5 }
        .est-help-close { display:block; width:100%; margin-top:18px; padding:13px; border-radius:13px; border:none; background:linear-gradient(135deg,#7c5cff,#9a4dff); color:#fff; font-size:14.5px; font-weight:700; cursor:pointer; font-family:inherit }
        .est-help-x { position:absolute; top:14px; right:14px; width:34px; height:34px; border-radius:10px; border:none; background:rgba(255,255,255,.16); color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer }
      `}</style>

      <header className="est-top">
        <div className="est-top-brand">
          <div className="est-top-logo"><Archive size={18} color="#fff" /></div>
          <div>
            <div className="est-top-name">Estudio</div>
            <div className="est-top-sub">Calendario de contenido</div>
          </div>
        </div>
        <div className="est-top-right">
          <span className={'est-role ' + (editor ? 'ed' : 'ro')}>
            {editor ? <><Check size={13} /> Editor</> : <><Eye size={13} /> Solo lectura</>}
          </span>
          <button className="est-top-btn" onClick={() => setAyuda(true)}><HelpCircle size={15} /> <span className="est-help-txt">¿Cómo funciona?</span></button>
          <span className="est-top-mail">{email}</span>
          <button className="est-top-btn" onClick={salir} title="Cerrar sesión"><LogOut size={14} /></button>
        </div>
      </header>

      {children}

      {ayuda && (
        <div className="est-help" onClick={() => setAyuda(false)}>
          <div className="est-help-card" style={{ position: 'relative' }} onClick={(e) => e.stopPropagation()}>
            <button className="est-help-x" onClick={() => setAyuda(false)}><X size={18} /></button>
            <div className="est-help-hero">
              <h3>¿Cómo funciona el Estudio?</h3>
              <p>Es un calendario para organizar el contenido de tus redes. <b>No se publica nada</b> — sirve para planificar y que tu equipo lo vea.</p>
            </div>
            <div className="est-help-body">
              {editor ? (
                <>
                  <div className="est-help-step">
                    <div className="est-help-ic"><CalendarPlus size={19} /></div>
                    <div><b>1. Añade una publicación</b><span>Pulsa “Añadir contenido” o haz clic en cualquier día del calendario.</span></div>
                  </div>
                  <div className="est-help-step">
                    <div className="est-help-ic"><Film size={19} /></div>
                    <div><b>2. Elige red y formato</b><span>Instagram (foto, carrusel, historia, reel), TikTok (carrusel, video, historia) o LinkedIn (foto, video). Ponle fecha, y si quieres, título, categoría, nota e imagen.</span></div>
                  </div>
                  <div className="est-help-step">
                    <div className="est-help-ic"><Eye size={19} /></div>
                    <div><b>3. Tu jefe lo ve y lo valora</b><span>Entra en modo solo lectura: puede aprobar, pedir cambios o rechazar, y decidir el presupuesto y los días de cada publicación.</span></div>
                  </div>
                </>
              ) : (
                <>
                  <div className="est-help-step">
                    <div className="est-help-ic"><Eye size={19} /></div>
                    <div><b>Ves todo el plan</b><span>Mira el calendario o la galería con todo lo que se va a publicar, por red y por fecha.</span></div>
                  </div>
                  <div className="est-help-step">
                    <div className="est-help-ic"><ThumbsUp size={19} /></div>
                    <div><b>Valora cada publicación</b><span>Abre una publicación y apruébala, pide cambios o recházala.</span></div>
                  </div>
                  <div className="est-help-step">
                    <div className="est-help-ic"><Euro size={19} /></div>
                    <div><b>Decides presupuesto y días</b><span>En cada publicación puedes fijar el presupuesto (€) y cuántos días estará puesta.</span></div>
                  </div>
                </>
              )}
              <button className="est-help-close" onClick={() => setAyuda(false)}>Entendido</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
