'use client'
import { useEffect, useRef, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { WebConfig, WEB_DEFAULT, PRECIOS_DEFAULT, TITULARES_DEFAULT } from '@/lib/web-config'
import { SEGUROS, slugify } from '@/app/dkv/fichas'
import { PageHero } from '@/components/PageHero'
import { Phone, MessageCircle, Mail, Save, CheckCircle2, AlertTriangle, ExternalLink, Loader2, Image as ImageIcon, RotateCcw } from 'lucide-react'

export default function EditorWebPage() {
  const [cfg, setCfg] = useState<WebConfig>(WEB_DEFAULT)
  const [loading, setLoading] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; texto: string } | null>(null)
  const [segSel, setSegSel] = useState(slugify(SEGUROS[0].title))
  const [subiendoImg, setSubiendoImg] = useState(false)
  const [subiendoHero, setSubiendoHero] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const heroRef = useRef<HTMLInputElement>(null)

  // Sube una imagen al almacén y devuelve su URL pública (o null si falla).
  async function subirImagen(file: File, carpeta: string): Promise<string | null> {
    if (!file.type.startsWith('image/')) { setMsg({ ok: false, texto: 'El archivo debe ser una imagen.' }); return null }
    if (file.size > 5 * 1024 * 1024) { setMsg({ ok: false, texto: 'La imagen es muy grande (máx. 5 MB).' }); return null }
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '')
    const path = `${carpeta}/${Date.now()}.${ext}`
    const { error } = await supabase.storage.from('email-assets').upload(path, file, { contentType: file.type, upsert: false })
    if (error) { setMsg({ ok: false, texto: /bucket|not found/i.test(error.message) ? 'Falta el almacén de imágenes (avísame).' : 'No se pudo subir la imagen.' }); return null }
    return supabase.storage.from('email-assets').getPublicUrl(path).data.publicUrl
  }

  async function subirHero(file: File) {
    setSubiendoHero(true); setMsg(null)
    const url = await subirImagen(file, 'portada')
    if (url) setCfg((c) => ({ ...c, hero_imagen: url }))
    setSubiendoHero(false)
  }

  async function subirImagenSeguro(file: File) {
    if (!file.type.startsWith('image/')) { setMsg({ ok: false, texto: 'El archivo debe ser una imagen.' }); return }
    if (file.size > 5 * 1024 * 1024) { setMsg({ ok: false, texto: 'La imagen es muy grande (máx. 5 MB).' }); return }
    setSubiendoImg(true); setMsg(null)
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '')
    const path = `seguros/${segSel}-${Date.now()}.${ext}`
    const { error } = await supabase.storage.from('email-assets').upload(path, file, { contentType: file.type, upsert: false })
    if (error) {
      setMsg({ ok: false, texto: /bucket|not found/i.test(error.message) ? 'Falta el almacén de imágenes (avísame).' : 'No se pudo subir la imagen.' })
    } else {
      const { data } = supabase.storage.from('email-assets').getPublicUrl(path)
      setCfg((c) => ({ ...c, seguros: { ...(c.seguros || {}), [segSel]: { ...(c.seguros?.[segSel] || {}), img: data.publicUrl } } }))
    }
    setSubiendoImg(false)
  }

  useEffect(() => {
    supabase.from('web_config').select('*').eq('id', 1).single().then(({ data }) => {
      if (data) setCfg({ ...WEB_DEFAULT, ...(data as Partial<WebConfig>) })
      setLoading(false)
    })
  }, [])

  function set<K extends keyof WebConfig>(k: K, v: WebConfig[K]) {
    setCfg((c) => ({ ...c, [k]: v })); setMsg(null)
  }

  async function guardar() {
    setGuardando(true); setMsg(null)
    const { error } = await supabase.from('web_config').update({
      telefono: cfg.telefono.trim(),
      whatsapp_texto: cfg.whatsapp_texto.trim(),
      email: cfg.email.trim(),
      hero_titulo: cfg.hero_titulo?.trim() || null,
      hero_subtitulo: cfg.hero_subtitulo?.trim() || null,
      color_primario: cfg.color_primario || null,
      color_acento: cfg.color_acento || null,
      promo_activa: cfg.promo_activa,
      promo_texto: cfg.promo_texto?.trim() || null,
      precios: cfg.precios && Object.keys(cfg.precios).length ? cfg.precios : null,
      seguros: cfg.seguros && Object.keys(cfg.seguros).length ? cfg.seguros : null,
      hero_imagen: cfg.hero_imagen || null,
      titulares: cfg.titulares && Object.keys(cfg.titulares).length ? cfg.titulares : null,
      actualizado_at: new Date().toISOString(),
    }).eq('id', 1)
    setGuardando(false)
    if (error) setMsg({ ok: false, texto: /row-level|permission/i.test(error.message) ? 'No tienes permisos para editar (¿ejecutaste el SQL?).' : 'No se pudo guardar. Revisa tu conexión.' })
    else setMsg({ ok: true, texto: 'Guardado. Los cambios ya aparecen en la web pública.' })
  }

  const input: React.CSSProperties = { width: '100%', padding: '12px 14px', borderRadius: 12, border: '1.5px solid #e2e8e4', background: '#fff', color: '#16201d', fontSize: 14.5, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }
  const label: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 7, fontSize: 12.5, fontWeight: 700, color: '#6b7a76', marginBottom: 7 }
  const card: React.CSSProperties = { background: '#fff', borderRadius: 18, border: '1px solid #edf1ef', padding: '22px 24px', boxShadow: '0 1px 2px rgba(16,32,29,0.04)', marginBottom: 18 }

  return (
    <div style={{ padding: '32px 36px', maxWidth: 820, margin: '0 auto' }}>
      <PageHero title="Editor de la web" subtitle="Cambia el contenido de tu web pública sin tocar código"
        right={<a href="/" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(255,255,255,0.16)', border: '1.5px solid rgba(255,255,255,0.35)', color: '#fff', borderRadius: 12, padding: '10px 16px', fontSize: 13.5, fontWeight: 700, textDecoration: 'none' }}><ExternalLink size={15} /> Ver la web</a>} />

      {loading ? (
        <div style={{ padding: 40, textAlign: 'center', color: '#9aaba5' }}>Cargando…</div>
      ) : (
        <>
          {/* Contacto */}
          <div style={card}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#0F7A63', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Datos de contacto</div>
            <p style={{ fontSize: 13, color: '#9aaba5', margin: '0 0 18px' }}>Se usan en TODA la web (botones de llamar, WhatsApp, etc.). Cámbialo aquí y cambia en todos lados.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <span style={label}><Phone size={14} /> Teléfono</span>
                <input value={cfg.telefono} onChange={(e) => set('telefono', e.target.value)} style={input} placeholder="699 66 96 03" />
              </div>
              <div>
                <span style={label}><MessageCircle size={14} /> Mensaje de WhatsApp (el que sale escrito al abrir el chat)</span>
                <input value={cfg.whatsapp_texto} onChange={(e) => set('whatsapp_texto', e.target.value)} style={input} placeholder="Hola, quiero información sobre un seguro DKV" />
              </div>
              <div>
                <span style={label}><Mail size={14} /> Correo de contacto (opcional)</span>
                <input value={cfg.email} onChange={(e) => set('email', e.target.value)} style={input} placeholder="info@tudominio.es" />
              </div>
            </div>
          </div>

          {/* Portada (hero) */}
          <div style={card}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#0F7A63', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Foto de portada</div>
            <p style={{ fontSize: 13, color: '#9aaba5', margin: '0 0 14px' }}>La imagen grande de fondo de la parte de arriba de la web.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cfg.hero_imagen || '/images/hero.jpg'} alt="Portada" style={{ width: 180, height: 100, objectFit: 'cover', borderRadius: 12, border: '1px solid #e6ebe8' }} />
              <input ref={heroRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files?.[0]; if (f) subirHero(f); e.target.value = '' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button onClick={() => heroRef.current?.click()} disabled={subiendoHero}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '10px 16px', borderRadius: 11, border: '1.5px dashed #cdd8d3', background: '#fbfdfc', color: '#6b7a76', fontSize: 13, fontWeight: 600, cursor: subiendoHero ? 'default' : 'pointer', fontFamily: 'inherit' }}>
                  {subiendoHero ? <><Loader2 size={14} className="spin" /> Subiendo…</> : <><ImageIcon size={14} /> Cambiar foto de portada</>}
                </button>
                {cfg.hero_imagen && <button onClick={() => set('hero_imagen', null)} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'none', border: 'none', color: '#c23a22', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', padding: 0, textAlign: 'left' }}><RotateCcw size={12} /> Volver a la foto original</button>}
              </div>
            </div>
          </div>

          {/* Promoción */}
          <div style={card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 4 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#0F7A63', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Banner de promoción</div>
              <button onClick={() => set('promo_activa', !cfg.promo_activa)}
                style={{ width: 46, height: 26, borderRadius: 999, border: 'none', cursor: 'pointer', background: cfg.promo_activa ? '#0F7A63' : '#cdd8d3', position: 'relative', transition: 'background .15s', flexShrink: 0 }}>
                <span style={{ position: 'absolute', top: 3, left: cfg.promo_activa ? 23 : 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', transition: 'left .15s', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }} />
              </button>
            </div>
            <p style={{ fontSize: 13, color: '#9aaba5', margin: '0 0 16px' }}>Una barra de aviso arriba de la web ({cfg.promo_activa ? 'activada' : 'desactivada'}). Ideal para ofertas: “−35% este mes”, “Sin copago desde 29€”…</p>
            <input value={cfg.promo_texto ?? ''} onChange={(e) => set('promo_texto', e.target.value)} disabled={!cfg.promo_activa}
              style={{ ...input, opacity: cfg.promo_activa ? 1 : 0.5 }} placeholder="Este mes: hasta un 35% de descuento en tu seguro de salud" />
          </div>

          {/* Colores */}
          <div style={card}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#0F7A63', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Colores de la web</div>
            <p style={{ fontSize: 13, color: '#9aaba5', margin: '0 0 18px' }}>Cambia los colores de marca de toda la web. Al guardar, se recolorea entera.</p>
            <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
              {([['color_primario', 'Verde principal', '#095751'], ['color_acento', 'Verde lima (acento)', '#98A92A']] as [keyof WebConfig, string, string][]).map(([k, lab, def]) => (
                <div key={k}>
                  <span style={{ ...label, marginBottom: 8 }}>{lab}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <input type="color" value={(cfg[k] as string) || def} onChange={(e) => set(k, e.target.value as never)}
                      style={{ width: 52, height: 40, borderRadius: 10, border: '1.5px solid #e2e8e4', background: '#fff', cursor: 'pointer', padding: 3 }} />
                    <input value={(cfg[k] as string) || def} onChange={(e) => set(k, e.target.value as never)}
                      style={{ ...input, width: 120, textTransform: 'uppercase' }} />
                  </div>
                </div>
              ))}
            </div>
            {(cfg.color_primario || cfg.color_acento) && (
              <button onClick={() => { set('color_primario', null); set('color_acento', null) }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 16, background: 'none', border: 'none', color: '#c23a22', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}>
                <RotateCcw size={12} /> Restaurar colores originales de DKV
              </button>
            )}
          </div>

          {/* Precios de los seguros */}
          <div style={card}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#0F7A63', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Precios de los seguros</div>
            <p style={{ fontSize: 13, color: '#9aaba5', margin: '0 0 16px' }}>El precio “desde” de cada seguro. Cámbialo y se actualiza en la web (tarjetas, simulador y ficha).</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 12 }}>
              {Object.keys(PRECIOS_DEFAULT).map((nombre) => {
                const val = cfg.precios?.[nombre] ?? PRECIOS_DEFAULT[nombre]
                const cambiado = cfg.precios?.[nombre] && cfg.precios[nombre] !== PRECIOS_DEFAULT[nombre]
                return (
                  <div key={nombre}>
                    <span style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#6b7a76', marginBottom: 5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{nombre}</span>
                    <input value={val} onChange={(e) => set('precios', { ...(cfg.precios || {}), [nombre]: e.target.value })}
                      style={{ ...input, padding: '9px 12px', fontSize: 13.5, borderColor: cambiado ? '#0F7A63' : '#e2e8e4' }} />
                  </div>
                )
              })}
            </div>
            {cfg.precios && Object.keys(cfg.precios).length > 0 && (
              <button onClick={() => set('precios', null)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 14, background: 'none', border: 'none', color: '#c23a22', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}>
                <RotateCcw size={12} /> Restaurar precios originales
              </button>
            )}
          </div>

          {/* Información de los seguros */}
          <div style={card}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#0F7A63', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Información de los seguros</div>
            <p style={{ fontSize: 13, color: '#9aaba5', margin: '0 0 14px' }}>Elige un seguro y edita su ficha. Lo que dejes vacío conserva el texto original de la web.</p>
            <select value={segSel} onChange={(e) => setSegSel(e.target.value)} style={{ ...input, marginBottom: 16, fontWeight: 700 }}>
              {SEGUROS.map((s) => <option key={slugify(s.title)} value={slugify(s.title)}>{s.group} — {s.title}</option>)}
            </select>
            {(() => {
              const base = SEGUROS.find((s) => slugify(s.title) === segSel)
              if (!base) return null
              const ov = cfg.seguros?.[segSel] || {}
              const setOv = (field: string, value: unknown) => set('seguros', { ...(cfg.seguros || {}), [segSel]: { ...ov, [field]: value } })
              const cov = (ov.coverage ?? base.coverage) || []
              return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div>
                    <span style={label}><ImageIcon size={14} /> Foto del seguro</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={ov.img ?? base.img} alt={base.title} style={{ width: 130, height: 84, objectFit: 'cover', borderRadius: 12, border: '1px solid #e6ebe8' }} />
                      <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files?.[0]; if (f) subirImagenSeguro(f); e.target.value = '' }} />
                      <button onClick={() => fileRef.current?.click()} disabled={subiendoImg}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '10px 16px', borderRadius: 11, border: '1.5px dashed #cdd8d3', background: '#fbfdfc', color: '#6b7a76', fontSize: 13, fontWeight: 600, cursor: subiendoImg ? 'default' : 'pointer', fontFamily: 'inherit' }}>
                        {subiendoImg ? <><Loader2 size={14} className="spin" /> Subiendo…</> : <><ImageIcon size={14} /> Cambiar foto</>}
                      </button>
                    </div>
                  </div>
                  <div>
                    <span style={label}>Título</span>
                    <input value={ov.title ?? base.title} onChange={(e) => setOv('title', e.target.value)} style={input} />
                  </div>
                  <div>
                    <span style={label}>Gancho (frase corta debajo del título)</span>
                    <input value={ov.tagline ?? base.tagline} onChange={(e) => setOv('tagline', e.target.value)} style={input} />
                  </div>
                  <div>
                    <span style={label}>Descripción</span>
                    <textarea value={ov.desc ?? base.desc} onChange={(e) => setOv('desc', e.target.value)} rows={3} style={{ ...input, resize: 'vertical' }} />
                  </div>
                  <div>
                    <span style={label}>Coberturas (una por línea)</span>
                    <textarea value={cov.join('\n')} onChange={(e) => setOv('coverage', e.target.value.split('\n').map((x) => x.trim()).filter(Boolean))} rows={5} style={{ ...input, resize: 'vertical', lineHeight: 1.5 }} />
                  </div>
                  <div>
                    <span style={label}>Ideal para ti si…</span>
                    <textarea value={ov.idealFor ?? base.idealFor} onChange={(e) => setOv('idealFor', e.target.value)} rows={2} style={{ ...input, resize: 'vertical' }} />
                  </div>
                  {cfg.seguros?.[segSel] && (
                    <button onClick={() => { const n = { ...(cfg.seguros || {}) }; delete n[segSel]; set('seguros', Object.keys(n).length ? n : null) }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 5, alignSelf: 'flex-start', background: 'none', border: 'none', color: '#c23a22', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}>
                      <RotateCcw size={12} /> Restaurar este seguro al original
                    </button>
                  )}
                </div>
              )
            })()}
          </div>

          {/* Titulares de las secciones */}
          <div style={card}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#0F7A63', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Titulares de las secciones</div>
            <p style={{ fontSize: 13, color: '#9aaba5', margin: '0 0 16px' }}>El título grande de cada apartado de la portada. Cámbialo y se actualiza en la web.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {TITULARES_DEFAULT.map(({ key, texto }) => (
                <div key={key}>
                  <span style={{ display: 'block', fontSize: 11.5, fontWeight: 600, color: '#9aaba5', marginBottom: 4 }}>{texto}</span>
                  <input value={cfg.titulares?.[key] ?? texto} onChange={(e) => set('titulares', { ...(cfg.titulares || {}), [key]: e.target.value })}
                    style={{ ...input, borderColor: cfg.titulares?.[key] && cfg.titulares[key] !== texto ? '#0F7A63' : '#e2e8e4' }} />
                </div>
              ))}
            </div>
            {cfg.titulares && Object.keys(cfg.titulares).length > 0 && (
              <button onClick={() => set('titulares', null)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 14, background: 'none', border: 'none', color: '#c23a22', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}>
                <RotateCcw size={12} /> Restaurar titulares originales
              </button>
            )}
          </div>

          {msg && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '13px 16px', borderRadius: 13, fontSize: 13.5, fontWeight: 600, marginBottom: 16, background: msg.ok ? '#e3f1ec' : '#fbe7e2', color: msg.ok ? '#0F7A63' : '#c23a22' }}>
              {msg.ok ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}{msg.texto}
            </div>
          )}

          <button onClick={guardar} disabled={guardando}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 26px', borderRadius: 13, border: 'none', background: 'linear-gradient(135deg,#0F7A63,#0a2f27)', color: '#fff', fontSize: 15, fontWeight: 700, cursor: guardando ? 'default' : 'pointer', fontFamily: 'inherit', boxShadow: '0 8px 22px -8px rgba(15,122,99,0.5)' }}>
            {guardando ? <><Loader2 size={16} className="spin" /> Guardando…</> : <><Save size={16} /> Guardar cambios</>}
          </button>
          <style>{`.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </>
      )}
    </div>
  )
}
