// ============================================================
// Email con el resultado de los "Tests de salud express" (/test/...).
//
// El navegador manda el test hecho y sus datos en bruto (niveles, tiempos,
// aciertos). Aquí se VALIDAN con rangos estrictos y el correo se redacta en el
// servidor con textos fijos: el navegador nunca decide el contenido, solo el
// nombre (escapado y recortado).
//
// Son datos de salud (RGPD art. 9): solo se usan para enviar este correo, con
// el consentimiento expreso que marca el usuario. No se guardan en `leads`.
//
// Sin imports a propósito: así se puede previsualizar con Node directamente.
// Los textos son los mismos que muestra public/tests.html en pantalla.
// ============================================================

export const TESTS = {
  vista: { nombre: 'Test de vista', hook: '¿Qué tal ves de verdad?' },
  oido: { nombre: 'Test de oído', hook: '¿Cuántos años tiene tu oído?' },
  memoria: { nombre: 'Test de memoria', hook: '¿Tienes memoria de elefante?' },
  razonamiento: { nombre: 'Test de razonamiento', hook: '¿Cuál es tu CI?' },
  reflejos: { nombre: 'Test de reflejos', hook: '¿Eres más rápido que tus amigos?' },
  atencion: { nombre: 'Test de atención', hook: '¿Se te escapa algún detalle?' },
} as const
export type TestId = keyof typeof TESTS

type Nivel = 'ok' | 'mid' | 'warn'
type Fila = [titulo: string, valor: string, nivel: Nivel, etiqueta: string, texto: string]
export type Resultado = { test: TestId; k: string; big: string; unit: string; lvl: Nivel; label: string; txt: string; rows: Fila[]; tips: string[] }

const int = (v: unknown, a: number, b: number) => (typeof v === 'number' && Number.isInteger(v) && v >= a && v <= b ? v : null)
const num = (v: unknown, a: number, b: number) => (typeof v === 'number' && Number.isFinite(v) && v >= a && v <= b ? v : null)
const obj = (v: unknown) => (v && typeof v === 'object' ? (v as Record<string, unknown>) : null)
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const HZ = [0, 8000, 10000, 12000, 14000, 15000, 16000, 17000, 18000]

const edadOido = (hz: number) =>
  hz >= 17000 ? 'menos de 25' : hz >= 16000 ? '25-30' : hz >= 15000 ? '30-40' : hz >= 14000 ? '40-50' : hz >= 12000 ? '50-60' : 'más de 60'

/**
 * Valida { test, datos, consentimiento } y devuelve el resultado ya redactado,
 * o null si falta el consentimiento o algún dato no cuadra (y entonces no se envía nada).
 */
export function parseResultado(raw: unknown): Resultado | null {
  const r = obj(raw)
  if (!r || r.consentimiento !== true || typeof r.test !== 'string' || !(r.test in TESTS)) return null
  const test = r.test as TestId
  const d = obj(r.datos)
  if (!d) return null

  switch (test) {
    case 'vista': {
      const ag = int(d.agudeza, 0, 7), co = obj(d.colores)
      const ac = co ? int(co.aciertos, 0, 3) : null
      if (ag === null || !co || ac === null || typeof co.control !== 'boolean' || typeof d.amsler !== 'boolean') return null
      const rows: Fila[] = [
        ag >= 6 ? ['Agudeza visual', `Nivel ${ag} de 7`, 'ok', 'Muy buena', 'Distinguiste figuras muy pequeñas sin problema.']
          : ag >= 4 ? ['Agudeza visual', `Nivel ${ag} de 7`, 'mid', 'Buena', 'Te costaron las figuras más pequeñas. Si fuerzas la vista o te cansas al leer, coméntalo en tu próxima revisión.']
          : ['Agudeza visual', `Nivel ${ag} de 7`, 'warn', 'Conviene revisarla', 'Te costó distinguir figuras de tamaño medio. Te recomendamos una revisión con un óptico u oftalmólogo.'],
        !co.control ? ['Visión de los colores', 'No concluyente', 'mid', 'Repetir', 'La lámina de control no salió bien: puede ser la pantalla o el brillo. Repite con el brillo al máximo.']
          : ac === 3 ? ['Visión de los colores', '3 de 3 láminas', 'ok', 'Sin dificultades', 'Distinguiste todos los números ocultos.']
          : ac === 2 ? ['Visión de los colores', '2 de 3 láminas', 'mid', 'Revisable', 'Fallaste una lámina. Puede ser la pantalla o la luz; si dudas, un especialista puede hacerte un test completo.']
          : ['Visión de los colores', `${ac} de 3 láminas`, 'warn', 'Conviene revisarla', 'Te costó ver los números en rojos y verdes. Un oftalmólogo puede confirmarlo con una prueba completa.'],
        d.amsler ? ['Rejilla de Amsler', 'Notaste alteraciones', 'warn', 'Consúltalo', 'Ver líneas onduladas o zonas borrosas es motivo para consultar con un oftalmólogo, sobre todo si es algo nuevo.']
          : ['Rejilla de Amsler', 'Sin alteraciones', 'ok', 'Normal', 'No viste líneas onduladas ni zonas borrosas.'],
      ]
      const sc = Math.round(((ag / 7) * 100 + (co.control ? (ac / 3) * 100 : 70) + (d.amsler ? 40 : 100)) / 3)
      const warn = rows.some((x) => x[2] === 'warn')
      return {
        test, k: 'Tu vista', big: String(sc), unit: 'de 100 puntos', lvl: warn ? 'warn' : sc >= 80 ? 'ok' : 'mid',
        label: warn ? 'Te recomendamos una revisión' : sc >= 80 ? '¡Muy buena vista!' : 'Buena, con algún detalle',
        txt: 'Así ha salido cada prueba:', rows,
        tips: ['Revisa tu vista cada 1 o 2 años, aunque veas bien.', 'Regla 20-20-20: cada 20 minutos de pantalla, mira 20 segundos algo a unos 6 metros.', 'Usa gafas de sol homologadas al aire libre.'],
      }
    }
    case 'oido': {
      const hz = typeof d.oido === 'number' && HZ.includes(d.oido) ? d.oido : null
      if (hz === null) return null
      const tips = ['Con auriculares, sigue la regla 60/60: como mucho 60 % del volumen durante 60 minutos seguidos.', 'En conciertos o sitios ruidosos, usa tapones y aléjate de los altavoces.', 'Si notas pitidos o te cuesta oír, no lo dejes pasar: consulta con un otorrino.']
      if (hz === 0)
        return { test, k: 'La edad de tu oído', big: '?', unit: 'no oíste los tonos desde 8 kHz', lvl: 'mid', label: 'No concluyente', txt: 'Puede deberse al altavoz del móvil o al volumen. Prueba con auriculares. Si notas que te cuesta oír, consulta con un otorrino.', rows: [], tips }
      return {
        test, k: 'La edad de tu oído', big: edadOido(hz), unit: 'años', lvl: hz >= 15000 ? 'ok' : hz >= 12000 ? 'mid' : 'warn', label: `Oyes hasta ${hz / 1000} kHz`,
        txt: 'Con la edad es normal dejar de oír los tonos más agudos. El resultado depende mucho de los auriculares o del altavoz: tómalo como orientativo.' +
          (hz <= 12000 ? ' Si te cuesta seguir conversaciones, un otorrino puede hacerte una audiometría.' : ''),
        rows: [], tips,
      }
    }
    case 'memoria': {
      const m = int(d.memoria, 0, 12)
      if (m === null) return null
      const l: [Nivel, string] = m >= 7 ? ['ok', '¡Memoria de elefante!'] : m >= 5 ? ['ok', 'Muy buena memoria'] : m >= 4 ? ['mid', 'Memoria normal'] : ['mid', 'Con margen de mejora']
      return {
        test, k: 'Tu memoria', big: String(m), unit: 'casillas seguidas', lvl: l[0], label: l[1], txt: 'La mayoría de adultos recuerda secuencias de entre 5 y 7 elementos.', rows: [],
        tips: ['Asocia cada dato nuevo a una imagen y repásalo antes de dormir.', 'Dormir 7-9 horas consolida lo que aprendes durante el día.', 'Aprender algo nuevo (un idioma, un instrumento) mantiene la memoria en forma.'],
      }
    }
    case 'razonamiento': {
      const iq = obj(d.iq), a = iq ? int(iq.aciertos, 0, 10) : null, seg = iq ? int(iq.seg, 0, 7200) : null
      if (a === null || seg === null) return null
      const ci = a >= 10 ? 'más de 130' : a >= 9 ? '125-130' : a >= 8 ? '115-125' : a >= 6 ? '105-115' : a >= 4 ? '95-105' : 'menos de 95'
      const l: [Nivel, string] = a >= 8 ? ['ok', '¡Mente brillante!'] : a >= 6 ? ['ok', 'Mente muy ágil'] : a >= 4 ? ['mid', 'Mente en forma'] : ['mid', 'Mente con potencial']
      return {
        test, k: 'Tu razonamiento', big: ci, unit: 'CI estimado (orientativo)', lvl: l[0], label: l[1],
        txt: `Has acertado ${a} de 10 preguntas en ${seg} segundos. Es una estimación de entretenimiento: un test de CI real lo hace un psicólogo y dura más de una hora.`, rows: [],
        tips: ['Los sudokus, el ajedrez y los acertijos entrenan el razonamiento.', 'Antes de responder a un problema, escribe los datos en orden.', 'El ejercicio físico y el buen descanso también mejoran tu agilidad mental.'],
      }
    }
    case 'reflejos': {
      const ms = num(d.reflejos, 80, 3000)
      if (ms === null) return null
      const r = Math.round(ms)
      const l: [Nivel, string] = r < 300 ? ['ok', '¡Reflejos de felino!'] : r < 380 ? ['ok', 'Muy buenos reflejos'] : r < 480 ? ['mid', 'Reflejos normales'] : ['mid', 'Reflejos mejorables']
      return {
        test, k: 'Tus reflejos', big: String(r), unit: 'milisegundos de media', lvl: l[0], label: l[1], txt: 'En una pantalla táctil, el tiempo de reacción de un adulto suele rondar los 300-400 ms.', rows: [],
        tips: ['Dormir poco empeora mucho los reflejos: cuida tu descanso.', 'Los deportes de raqueta y los videojuegos de acción entrenan la velocidad de reacción.', 'Al volante, el cansancio y el móvil son los peores enemigos de tus reflejos.'],
      }
    }
    case 'atencion': {
      const b = num(d.busqueda, 0.3, 600), st = obj(d.stroop)
      const sa = st ? int(st.aciertos, 0, 8) : null, sm = st ? num(st.ms, 100, 15000) : null
      if (b === null || sa === null || sm === null) return null
      const sb = clamp(Math.round(100 - ((b - 5) / 20) * 80), 20, 100)
      const ss = Math.round((sa / 8) * 70 + clamp((2500 - sm) / 1600, 0, 1) * 30)
      const sc = Math.round((sb + ss) / 2)
      return {
        test, k: 'Tu atención', big: String(sc), unit: 'de 100 puntos', lvl: sc >= 70 ? 'ok' : 'mid',
        label: sc >= 85 ? '¡Ojo de halcón!' : sc >= 70 ? 'Muy buena atención' : sc >= 55 ? 'Buena atención' : 'Atención mejorable', txt: 'Así ha salido cada prueba:',
        rows: [
          ['Encuentra el diferente', `${b.toFixed(1)} s en 3 rondas`, sb >= 70 ? 'ok' : 'mid', sb >= 70 ? 'Rápida' : 'Mejorable', 'Mide lo rápido que localizas un detalle entre muchos parecidos.'],
          ['Concentración (Stroop)', `${sa}/8 aciertos · ${Math.round(sm)} ms por respuesta`, ss >= 70 ? 'ok' : 'mid', ss >= 70 ? 'Muy buena' : 'Mejorable', 'Tu cerebro tiene que ignorar lo que lee para fijarse en el color: mide cómo filtras las distracciones.'],
        ],
        tips: ['Trabaja en bloques de 25 minutos sin el móvil y descansa 5.', 'Las sopas de letras y los juegos de «encuentra las diferencias» entrenan la atención.', 'El estrés y la falta de sueño son los grandes ladrones de la concentración.'],
      }
    }
  }
}

function esc(s: unknown): string {
  return String(s ?? '').replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' }[c] as string))
}

export function resultadoAsunto(nombre: string, r: Resultado): string {
  const corto = nombre.trim().split(/\s+/)[0].slice(0, 30)
  return `${corto}, aquí tienes tu resultado del ${TESTS[r.test].nombre.toLowerCase()}`
}

/** Correo HTML con el resultado (tablas + estilos en línea para clientes de correo). */
export function resultadoHtml(opts: { nombre: string; r: Resultado; email: string; siteUrl: string; titular: string }): string {
  const { r, siteUrl } = opts
  const nombre = esc(opts.nombre.trim().split(/\s+/)[0].slice(0, 30))
  const baja = `${siteUrl}/api/baja?e=${encodeURIComponent(opts.email.trim())}`
  const PILL: Record<Nivel, string> = { ok: 'background:#e3f1ef;color:#00564f', mid: 'background:#fff1d6;color:#a65f00', warn: 'background:#ffe3e3;color:#c0392b' }
  const otros = (Object.keys(TESTS) as TestId[]).filter((t) => t !== r.test)

  const filas = r.rows
    .map(
      ([t, v, n, e, x]) => `<tr><td style="padding:12px 0;border-bottom:1px solid #eef2ef">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
        <td style="font-weight:800;font-size:15px;color:#16201d">${t}</td>
        <td align="right" style="white-space:nowrap"><span style="display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:800;${PILL[n]}">${e}</span></td>
      </tr></table>
      <div style="color:#00564f;font-weight:700;font-size:14px;margin-top:2px">${v}</div>
      <div style="color:#5c6b60;font-size:13.5px;line-height:1.5;margin-top:3px">${x}</div>
    </td></tr>`,
    )
    .join('')

  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tu resultado · ${TESTS[r.test].nombre}</title></head>
<body style="margin:0;background:#eef3f0;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#16201d">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:22px;overflow:hidden">

  <tr><td style="background:#003b36;background-image:linear-gradient(140deg,#003b36,#00564f 60%,#728600);padding:26px 28px 30px;color:#fff">
    <span style="display:inline-block;background:#fff;border-radius:10px;padding:8px 12px 5px"><img src="${siteUrl}/dkv-logo-wordmark.png" alt="DKV" height="20" style="display:block;height:20px;border:0"></span>
    <div style="font-size:13px;opacity:.85;margin-top:18px;letter-spacing:.4px">${TESTS[r.test].nombre.toUpperCase()} · TU RESULTADO</div>
    <div style="font-size:25px;font-weight:800;margin-top:4px;line-height:1.25">Aquí tienes tu resultado, ${nombre}</div>
  </td></tr>

  <tr><td style="padding:26px 28px 6px" align="center">
    <div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;font-weight:800;color:#00564f">${r.k}</div>
    <div style="font-size:46px;font-weight:900;line-height:1.05;margin-top:6px">${esc(r.big)}</div>
    <div style="font-size:15px;color:#6b7a76;margin-top:2px">${r.unit}</div>
    <div style="display:inline-block;margin-top:12px;padding:7px 14px;border-radius:999px;font-weight:800;${PILL[r.lvl]}">${r.label}</div>
    <div style="font-size:14.5px;line-height:1.55;color:#2c3a33;margin-top:14px;text-align:left">${r.txt}</div>
  </td></tr>

  ${filas ? `<tr><td style="padding:0 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${filas}</table></td></tr>` : ''}

  <tr><td style="padding:18px 28px 4px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f8dc;border-radius:16px"><tr><td style="padding:16px 18px">
      <div style="font-weight:800;color:#728600;margin-bottom:6px">Consejos para ti</div>
      ${r.tips.map((t) => `<div style="font-size:14px;line-height:1.55;color:#2c3a33;margin-top:4px"><span style="color:#92ab08;font-weight:900">&#10003;</span>&nbsp; ${t}</div>`).join('')}
    </td></tr></table>
  </td></tr>

  <tr><td style="padding:22px 28px 4px"><div style="font-size:17px;font-weight:800">¿Te atreves con otro test?</div></td></tr>
  <tr><td style="padding:4px 28px 0">
    ${otros.map((t) => `<a href="${siteUrl}/test/${t}" style="display:block;text-decoration:none;color:#16201d;border:2px solid #e5e5e5;border-radius:14px;padding:11px 14px;margin-top:8px;font-weight:800;font-size:14.5px">${TESTS[t].hook} <span style="color:#00564f">→</span></a>`).join('')}
  </td></tr>

  <tr><td style="padding:22px 28px 6px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e3f1ef;border-radius:16px"><tr><td style="padding:20px 20px 22px">
      <div style="font-size:17px;font-weight:800;color:#003b36">Tu salud, sin esperas</div>
      <div style="font-size:14px;color:#2c3a33;line-height:1.55;margin:6px 0 16px">Con un seguro de salud DKV tienes acceso a más de 51.000 especialistas, sin listas de espera. Un asesor te ayuda gratis y sin compromiso.</div>
      <a href="${siteUrl}/dkv?f=tests" style="display:inline-block;background:#00564f;color:#fff;text-decoration:none;font-weight:800;padding:13px 22px;border-radius:999px">Calcula tu seguro DKV</a>
    </td></tr></table>
  </td></tr>

  <tr><td style="padding:20px 28px 26px;border-top:1px solid #eef2ef;font-size:12px;color:#8a978d;line-height:1.6;margin-top:10px">
    Test orientativo y de entretenimiento: no es una prueba médica ni sustituye la consulta con un profesional sanitario.<br>
    Recibes este correo porque hiciste un test en ergopymes.com y pediste recibir tus resultados. Responsable del tratamiento: ${esc(opts.titular.replace(/\.\s*$/, ''))}.
    Tu resultado se ha usado solo para enviarte este correo y no se guarda en tu ficha de cliente.
    Más información en nuestra <a href="${siteUrl}/dkv/privacidad" style="color:#8a978d">política de privacidad</a>.
    Si no quieres recibir más correos, <a href="${baja}" style="color:#8a978d">date de baja aquí</a>.
  </td></tr>

</table></td></tr></table></body></html>`
}
