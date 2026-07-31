'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Archive, Eye, EyeOff, CalendarDays, ThumbsUp, Layers, Loader2, MailCheck } from 'lucide-react'

export default function EstudioLogin() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)
  const [resetMsg, setResetMsg] = useState('')
  const [resetting, setResetting] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setError(''); setResetMsg(''); setLoading(true)
    const { error: authErr } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (authErr) { setError('Correo o contraseña incorrectos. Revísalos e inténtalo de nuevo.'); return }
    window.location.href = '/estudio'
  }

  async function olvide() {
    setError('')
    if (!email.trim()) { setError('Escribe primero tu correo arriba y vuelve a pulsar “¿Has olvidado tu contraseña?”.'); return }
    setResetting(true)
    const { error: e } = await supabase.auth.resetPasswordForEmail(email.trim())
    setResetting(false)
    if (e) { setError('No se pudo enviar el correo. Revisa que el correo esté bien escrito.'); return }
    setResetMsg(`Te enviamos un correo a ${email.trim()} para poner una contraseña nueva. Revisa tu bandeja (y Spam).`)
  }

  const inp = (name: string) => ({
    width: '100%', padding: '14px 16px', borderRadius: 14, fontSize: 15, outline: 'none',
    border: `1.5px solid ${focused === name ? '#7c5cff' : '#e5e3ef'}`,
    background: focused === name ? '#fff' : '#f8f7fc', color: '#1a1626', fontFamily: 'inherit',
    boxShadow: focused === name ? '0 0 0 4px rgba(124,92,255,0.14)' : 'none', transition: 'all 0.15s',
    boxSizing: 'border-box' as const,
  })

  return (
    <main style={{ minHeight: '100dvh', background: '#f2f1f8', display: 'flex', fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}>
      <style>{`
        .est-left { display: flex; }
        @media (max-width: 880px) { .est-left { display: none !important; } .est-right { width: 100% !important; } }
      `}</style>

      {/* Marca */}
      <div className="est-left" style={{ flex: 1.1, position: 'relative', overflow: 'hidden', background: 'radial-gradient(120% 140% at 90% 0%, #8b6bff 0%, #5b3fd6 45%, #221733 100%)', flexDirection: 'column', justifyContent: 'space-between', padding: '52px 54px', minHeight: '100dvh' }}>
        <div style={{ position: 'absolute', top: -150, right: -110, width: 480, height: 480, borderRadius: '50%', background: 'radial-gradient(circle,rgba(190,140,255,0.4),transparent 68%)' }} />
        <div style={{ position: 'absolute', bottom: -140, left: -80, width: 340, height: 340, borderRadius: '50%', background: 'radial-gradient(circle,rgba(120,90,255,0.3),transparent 70%)' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)', backgroundSize: '54px 54px', maskImage: 'linear-gradient(180deg,#000,transparent 85%)' }} />

        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 13 }}>
          <div style={{ width: 46, height: 46, borderRadius: 14, background: 'linear-gradient(135deg,#7c5cff,#b06cff)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 24px -6px rgba(124,92,255,.8)' }}>
            <Archive size={23} color="#fff" />
          </div>
          <div><div style={{ color: '#fff', fontWeight: 800, fontSize: 23, letterSpacing: '-0.02em', lineHeight: 1 }}>Estudio</div>
            <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12.5, fontWeight: 500, marginTop: 3 }}>Calendario de contenido</div></div>
        </div>

        <div style={{ position: 'relative', maxWidth: 440 }}>
          <h2 style={{ fontSize: 40, fontWeight: 800, color: '#fff', margin: '0 0 16px', letterSpacing: '-0.03em', lineHeight: 1.08 }}>Planifica el contenido<br />de tus redes</h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.72)', lineHeight: 1.6, margin: '0 0 34px' }}>Organiza tus publicaciones por red y por fecha en un calendario. Nada se publica: es tu plan, visible para todo el equipo.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
            {[[CalendarDays, 'Calendario por red y formato'], [ThumbsUp, 'Tu jefe lo revisa y aprueba'], [Layers, 'Todo el plan en un solo sitio']].map(([Ic, t], i) => {
              const Icon = Ic as typeof CalendarDays
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 30, height: 30, borderRadius: 10, background: 'rgba(255,255,255,0.13)', border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon size={15} color="#d6c8ff" /></span>
                  <span style={{ fontSize: 15, color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>{t as string}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div style={{ position: 'relative', color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>Plataforma independiente · datos separados</div>
      </div>

      {/* Formulario */}
      <div className="est-right" style={{ width: 540, maxWidth: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '44px 56px' }}>
        <div style={{ maxWidth: 380, width: '100%', margin: '0 auto' }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1a1626', margin: '0 0 6px', letterSpacing: '-0.02em' }}>Entra al Estudio</h1>
          <p style={{ fontSize: 14.5, color: '#6d6980', margin: '0 0 28px', lineHeight: 1.5 }}>Usa el mismo correo y contraseña de tu equipo.</p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 700, color: '#4a4560', display: 'block', marginBottom: 7 }}>Correo</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
                placeholder="tucorreo@ejemplo.com" style={inp('email')} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
                <label style={{ fontSize: 13, fontWeight: 700, color: '#4a4560' }}>Contraseña</label>
                <button type="button" onClick={olvide} disabled={resetting}
                  style={{ background: 'none', border: 'none', cursor: resetting ? 'default' : 'pointer', color: '#7c5cff', fontSize: 12.5, fontWeight: 700, fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 5, padding: 0 }}>
                  {resetting && <Loader2 size={12} style={{ animation: 'spin 0.9s linear infinite' }} />}
                  ¿Has olvidado tu contraseña?
                </button>
              </div>
              <div style={{ position: 'relative' }}>
                <input type={showPass ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocused('password')} onBlur={() => setFocused(null)}
                  placeholder="••••••••" style={inp('password')} />
                <button type="button" onClick={() => setShowPass((v) => !v)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9a95ad', display: 'flex' }}>
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && <div style={{ fontSize: 13, color: '#c0392b', background: '#fdecea', border: '1px solid #f5c6c0', borderRadius: 11, padding: '11px 13px', lineHeight: 1.45 }}>{error}</div>}
            {resetMsg && <div style={{ fontSize: 13, color: '#0a7c4a', background: '#e6f7ee', border: '1px solid #bde9d0', borderRadius: 11, padding: '11px 13px', lineHeight: 1.45, display: 'flex', gap: 8 }}><MailCheck size={16} style={{ flexShrink: 0, marginTop: 1 }} /> {resetMsg}</div>}

            <button type="submit" disabled={loading}
              style={{ marginTop: 4, padding: '14px', borderRadius: 14, border: 'none', cursor: loading ? 'default' : 'pointer', fontFamily: 'inherit', fontSize: 15, fontWeight: 700, color: '#fff', background: 'linear-gradient(135deg,#7c5cff,#9a4dff)', boxShadow: '0 14px 28px -12px rgba(124,92,255,.8)', opacity: loading ? 0.7 : 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              {loading && <Loader2 size={16} style={{ animation: 'spin 0.9s linear infinite' }} />}
              {loading ? 'Entrando…' : 'Entrar'}
            </button>
          </form>

          <p style={{ fontSize: 12.5, color: '#9a95ad', margin: '22px 0 0', lineHeight: 1.5, textAlign: 'center' }}>
            ¿Problemas para entrar? Pide a tu administrador que restablezca tu acceso.
          </p>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </main>
  )
}
