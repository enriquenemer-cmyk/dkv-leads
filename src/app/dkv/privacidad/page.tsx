import type { Metadata } from 'next'
import LegalShell, { Seccion, H3, P, UL, Table, Nota } from '@/components/LegalShell'
import { TITULAR, shown } from '../legal-data'

export const metadata: Metadata = {
  title: 'Política de Privacidad · DKV Seguros',
  description: 'Información detallada sobre el tratamiento de tus datos personales conforme al RGPD (UE) 2016/679 y la LOPDGDD 3/2018.',
  robots: { index: true, follow: true },
}

const link = { color: '#095751', fontWeight: 600 }
const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={link}>{children}</a>
)
const Pre = ({ children }: { children: React.ReactNode }) => (
  <pre style={{ background: '#f7f8f5', border: '1px solid #e7e6e0', borderRadius: 12, padding: '18px 20px', fontSize: 14.5, lineHeight: 1.65, overflowX: 'auto', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', color: '#3a423e', margin: '12px 0 0', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>{children}</pre>
)
/* Bloque plegado: solo se ve si la persona lo abre (p. ej. el modelo de solicitud). */
const Plegable = ({ titulo, children }: { titulo: string; children: React.ReactNode }) => (
  <details className="legal-sub" style={{ margin: '0 0 18px', border: '1px solid #e7e6e0', borderRadius: 12, padding: '12px 16px', background: '#fff' }}>
    <summary style={{ cursor: 'pointer', fontWeight: 700, color: '#095751', fontSize: 16.5 }}>{titulo}</summary>
    {children}
  </details>
)

export default function PrivacidadPage() {
  return (
    <LegalShell
      title="Política de Privacidad"
      intro="Protegemos tus datos personales y solo los usamos para poder asesorarte sobre tu seguro de salud. Aquí encontrarás, con el máximo detalle, qué datos recogemos, para qué, con qué base legal, cuánto tiempo los conservamos, quién puede acceder a ellos, dónde se tratan y cómo ejercer tus derechos."
    >
      <Nota>
        <b>Resumen rápido:</b> tratamos tus datos únicamente para que un asesor pueda contactarte y prepararte un
        presupuesto de seguro de salud. No vendemos tus datos a nadie. Puedes pedirnos que los borremos en cualquier
        momento escribiendo a <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>.
        Si haces uno de nuestros tests de salud, tu resultado no se guarda (sección 6).
      </Nota>

      <Seccion titulo="1. Marco normativo aplicable">
        <P>
          Esta política se ha elaborado conforme a la normativa europea y española vigente en materia de protección de
          datos, servicios de la sociedad de la información y distribución de seguros. En concreto:
        </P>
        <Table
          head={['Norma', 'Denominación completa', 'Qué regula en tu caso']}
          rows={[
            ['RGPD', 'Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016', 'El tratamiento de tus datos personales, las bases legales y tus derechos'],
            ['LOPDGDD', 'Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales', 'La adaptación española del RGPD: edad mínima, deber de confidencialidad, bloqueo de datos'],
            ['LSSI-CE', 'Ley 34/2002, de 11 de julio, de servicios de la sociedad de la información y de comercio electrónico', 'El uso de cookies (art. 22.2) y el envío de comunicaciones comerciales (art. 21)'],
            ['RDL 3/2020', 'Real Decreto-ley 3/2020, de 4 de febrero, de distribución de seguros y reaseguros privados', 'Nuestras obligaciones como agente de seguros y la información que debemos darte'],
            ['Ley 10/2010', 'Ley 10/2010, de 28 de abril, de prevención del blanqueo de capitales y de la financiación del terrorismo', 'Los plazos de conservación reforzados en el sector asegurador'],
            ['Código Civil', 'Real Decreto de 24 de julio de 1889', 'Los plazos de prescripción de acciones (art. 1964)'],
            ['Código de Comercio', 'Real Decreto de 22 de agosto de 1885', 'La conservación de documentación contable (art. 30)'],
          ]}
        />
      </Seccion>

      <Seccion titulo="2. Glosario: qué significa cada término">
        <P>
          La normativa de protección de datos usa términos técnicos. Para que entiendas esta política sin necesidad de
          consultar nada más, estos son sus significados según el art. 4 del RGPD:
        </P>
        <Table
          head={['Término', 'Qué significa']}
          rows={[
            ['Dato personal', 'Cualquier información sobre una persona física identificada o identificable. Tu nombre, tu teléfono o tu dirección IP son datos personales.'],
            ['Tratamiento', 'Cualquier operación realizada sobre datos personales: recogerlos, guardarlos, consultarlos, usarlos, comunicarlos o borrarlos.'],
            ['Responsable del tratamiento', 'Quien decide para qué y cómo se tratan los datos. En esta web, somos nosotros: Kdental Excellent, S.L.'],
            ['Encargado del tratamiento', 'Quien trata datos por cuenta del responsable, siguiendo sus instrucciones. Por ejemplo, la empresa que aloja la web.'],
            ['Interesado', 'La persona a quien pertenecen los datos. En esta política, eres tú.'],
            ['Consentimiento', 'Manifestación libre, específica, informada e inequívoca por la que aceptas el tratamiento. Debe ser una acción afirmativa clara: marcar una casilla vacía, nunca el silencio.'],
            ['Categorías especiales de datos', 'Datos especialmente protegidos por el art. 9 RGPD: salud, origen étnico, opiniones políticas, religión, orientación sexual o datos biométricos.'],
            ['Seudonimización', 'Tratar los datos de forma que no puedan atribuirse a una persona sin información adicional guardada por separado.'],
            ['Anonimización', 'Eliminar de forma irreversible la posibilidad de identificar a una persona. Los datos anonimizados ya no son datos personales.'],
            ['Elaboración de perfiles', 'Tratamiento automatizado para evaluar aspectos personales (rendimiento, situación económica, comportamiento). No lo hacemos.'],
            ['Transferencia internacional', 'Enviar datos a un país fuera del Espacio Económico Europeo. Requiere garantías específicas.'],
            ['Violación de la seguridad (brecha)', 'Incidente que provoca destrucción, pérdida, alteración o acceso no autorizado a datos personales.'],
            ['Autoridad de control', 'El organismo público que vigila el cumplimiento. En España, la Agencia Española de Protección de Datos (AEPD).'],
          ]}
        />
      </Seccion>

      <Seccion titulo="3. Responsable del tratamiento">
        <P>El responsable de decidir para qué y cómo se tratan tus datos personales es:</P>
        <Table
          head={['Concepto', 'Dato']}
          rows={[
            ['Denominación social', shown(TITULAR.nombre)],
            ['NIF', shown(TITULAR.nif)],
            ['Domicilio social', shown(TITULAR.domicilio)],
            ['Datos registrales', shown(TITULAR.registroMercantil)],
            ['Actividad', `${TITULAR.actividad}`],
            ['Condición', `${TITULAR.tipoMediador} de ${TITULAR.aseguradora}`],
            ['Clave DGSFP', shown(TITULAR.dgsfp)],
            ['Correo general', <a key="e" href={`mailto:${TITULAR.email}`} style={link}>{TITULAR.email}</a>],
            ['Correo para privacidad y derechos', <a key="p" href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>],
            ['Teléfono', TITULAR.telefono],
            ['Sitio web', TITULAR.dominio],
            ['Horario de atención', 'Lunes a viernes, de 9:00 a 19:00 (hora peninsular española)'],
          ]}
        />

        <H3>3.1. Delegado de Protección de Datos (DPD)</H3>
        <P>
          El art. 37 del RGPD y el art. 34 de la LOPDGDD exigen designar un Delegado de Protección de Datos únicamente en
          determinados supuestos: cuando el tratamiento lo realiza una autoridad pública, cuando las actividades
          principales exigen una observación habitual y sistemática de interesados a gran escala, o cuando consisten en el
          tratamiento a gran escala de categorías especiales de datos.
        </P>
        <P>
          En nuestro caso <b>no concurre ninguno de esos supuestos</b>: no somos autoridad pública, no realizamos
          observación sistemática a gran escala y no tratamos datos de salud a gran escala: solo lo hacemos de forma
          puntual, y sin almacenarlos, cuando nos pides recibir por email el resultado de un test (sección 6). Por tanto,{' '}
          <b>no estamos obligados a designar un DPD</b>. No obstante, cualquier consulta sobre privacidad será atendida
          directamente por el responsable del tratamiento en el correo indicado.
        </P>

        <H3>3.2. Ámbito de aplicación de esta política</H3>
        <P>Esta política se aplica a:</P>
        <UL>
          <li>El sitio web <b>{TITULAR.dominio}</b> y todas sus páginas y subpáginas.</li>
          <li>Los formularios de solicitud de presupuesto y de contacto.</li>
          <li>El asistente virtual (chatbot) integrado en la web.</li>
          <li>Los tests de salud express (<b>{TITULAR.dominio}/test</b>) y los correos con sus resultados.</li>
          <li>Las comunicaciones por WhatsApp, correo electrónico y teléfono derivadas de una solicitud.</li>
        </UL>
        <P>
          <b>No se aplica</b> a los tratamientos que realice directamente la entidad aseguradora una vez formalizada la
          póliza, que se rigen por la política de privacidad propia de dicha entidad.
        </P>
      </Seccion>

      <Seccion titulo="4. Qué datos tratamos, campo por campo">
        <P>
          Todos los datos que tratamos proceden <b>directamente de ti</b>, facilitados de forma voluntaria. No compramos
          bases de datos, no obtenemos información de terceros ni de fuentes de acceso público, y no completamos tu
          perfil con datos de otras fuentes.
        </P>

        <H3>4.1. Detalle de cada campo del formulario</H3>
        <P>Este es el motivo exacto por el que pedimos cada dato, para que sepas que no recogemos nada superfluo:</P>
        <Table
          head={['Campo', '¿Obligatorio?', 'Por qué lo necesitamos', 'Qué pasa si no lo das']}
          rows={[
            ['Nombre y apellidos', 'Sí', 'Para dirigirnos a ti correctamente al llamarte y para identificar tu solicitud.', 'No podemos tramitar la solicitud.'],
            ['Teléfono', 'Sí', 'Es la vía principal por la que el asesor te contacta para darte el presupuesto.', 'No podemos llamarte ni asesorarte.'],
            ['Código postal', 'Sí', 'Determina el cuadro médico disponible en tu zona y asigna el asesor de tu provincia. La prima del seguro también varía según la provincia.', 'No podemos calcular un precio ajustado a tu zona.'],
            ['Correo electrónico', 'No', 'Para enviarte por escrito el resumen del presupuesto si lo prefieres.', 'Ninguna consecuencia: te contactamos solo por teléfono.'],
            ['Tipo de seguro de interés', 'Se deduce', 'Para que el asesor prepare la información del producto adecuado antes de llamarte.', 'Te preguntaremos en la llamada.'],
            ['Origen de la visita (UTM, campaña)', 'Automático', 'Para saber desde qué anuncio o enlace llegaste y medir qué campañas funcionan.', 'No afecta al servicio.'],
          ]}
        />

        <H3>4.2. Datos según la vía por la que contactas</H3>
        <Table
          head={['Vía de recogida', 'Datos tratados', 'Base legal']}
          rows={[
            ['Formulario «Calcula tu seguro»', 'Nombre y apellidos, teléfono, código postal y, opcionalmente, correo electrónico.', 'Art. 6.1.b y 6.1.a'],
            ['Asistente virtual (chatbot)', 'Nombre y teléfono si pides que te llamemos, y el contenido de la conversación.', 'Art. 6.1.b y 6.1.a'],
            ['Tests de salud express', 'Nombre, teléfono y, opcionalmente, correo electrónico y si tienes seguro privado; qué test has hecho. El resultado del test solo si pides recibirlo por email, y sin guardarlo (sección 6).', 'Art. 6.1.a; art. 9.2.a para el resultado'],
            ['WhatsApp', 'Número de teléfono, nombre de perfil y contenido de los mensajes.', 'Art. 6.1.b'],
            ['Llamada telefónica', 'Número de teléfono y datos que nos facilites verbalmente.', 'Art. 6.1.b'],
            ['Navegación por la web', 'Dirección IP, tipo de dispositivo y navegador, páginas visitadas, tiempo de permanencia y origen de la visita.', 'Art. 6.1.a (consentimiento de cookies)'],
          ]}
        />

        <H3>4.3. Datos que NO recogemos</H3>
        <P>Para tu tranquilidad, dejamos constancia expresa de lo que <b>nunca</b> te pedimos en esta web:</P>
        <UL>
          <li><b>Datos bancarios</b> (número de cuenta, tarjeta): no se pagan primas a través de esta web.</li>
          <li><b>DNI o número de identificación</b>: solo se solicita más adelante y por la aseguradora, si contratas.</li>
          <li><b>Datos de salud</b>: ni enfermedades, ni tratamientos, ni historial médico. (Los resultados de los tests de salud tienen su propio régimen, explicado en la sección 6.)</li>
          <li><b>Datos de categorías especiales</b>: religión, ideología, afiliación sindical, origen étnico u orientación sexual.</li>
          <li><b>Datos de geolocalización precisa</b> de tu dispositivo.</li>
        </UL>

        <H3>4.4. Categorías especiales de datos (datos de salud)</H3>
        <Nota>
          <b>Importante:</b> con la única excepción de los resultados de los tests de salud que tú decides recibir por
          email, que no guardamos (sección 6), a través de esta web <b>no recogemos datos de salud</b> ni ninguna otra
          categoría especial del art. 9 del RGPD. Te pedimos expresamente que <b>no escribas información médica</b> en los
          campos libres del formulario ni en el chat.
        </Nota>
        <P>
          Si para contratar una póliza fuera necesario aportar información de salud (por ejemplo, un cuestionario médico),
          esos datos se recogerán en una fase posterior y <b>directamente por la entidad aseguradora</b>, que actuará como
          responsable independiente con su propia política de privacidad, su base legal específica (art. 9.2.a RGPD,
          consentimiento explícito) y sus propias medidas de seguridad reforzadas.
        </P>
        <P>
          Si, pese a nuestra advertencia, incluyes datos de salud en un campo libre, los <b>eliminaremos</b> en cuanto los
          detectemos, salvo que resulten estrictamente necesarios para atender tu consulta y nos hayas dado consentimiento
          explícito.
        </P>

        <H3>4.5. Datos de terceras personas</H3>
        <P>
          Si nos facilitas datos de otra persona (por ejemplo, para incluir a tu cónyuge o a tus hijos en un seguro
          familiar), <b>garantizas que cuentas con su autorización previa</b> y que le has informado del contenido de esta
          política. Serás responsable frente a nosotros y frente a esa persona de haber obtenido dicho consentimiento.
        </P>

        <H3>4.6. Menores de edad</H3>
        <P>
          Este sitio está dirigido a mayores de edad. Conforme al <b>art. 7 de la LOPDGDD</b>, el tratamiento de datos de
          un menor de <b>14 años</b> solo es lícito con el consentimiento de sus padres o tutores. Si detectamos que hemos
          recogido datos de un menor de 14 años sin dicha autorización, los <b>suprimiremos de inmediato</b>.
        </P>
        <P>
          Los datos de hijos menores que se incorporen a una póliza familiar los facilita siempre el progenitor o tutor,
          en ejercicio de la patria potestad.
        </P>
      </Seccion>

      <Seccion titulo="5. El asistente virtual (chatbot) y la inteligencia artificial">
        <P>
          Esta web incorpora un asistente virtual que responde preguntas sobre seguros. Por transparencia, te explicamos
          exactamente cómo funciona y qué ocurre con lo que escribes en él.
        </P>

        <H3>5.1. Qué tecnología utiliza</H3>
        <P>
          El asistente funciona con un modelo de lenguaje de <b>Google (Gemini)</b>, contratado a través de Google Ireland
          Ltd. como encargado del tratamiento. Cuando escribes un mensaje, el texto de la conversación se envía a la API
          de Google para generar la respuesta.
        </P>

        <H3>5.2. Qué datos se tratan</H3>
        <Table
          head={['Dato', 'Finalidad', 'Conservación']}
          rows={[
            ['Contenido de tus mensajes', 'Generar una respuesta adecuada a tu consulta.', 'Solo durante la sesión; no se almacena en nuestros sistemas salvo que solicites que te llamemos.'],
            ['Nombre y teléfono (si pides que te llamen)', 'Registrar tu solicitud como cliente potencial y contactarte.', 'Igual que el resto de solicitudes: hasta 1 año desde el último contacto.'],
          ]}
        />

        <H3>5.3. Garantías</H3>
        <UL>
          <li>
            <b>No se usa para entrenar modelos.</b> Los datos enviados a través de la API de pago de Google{' '}
            <b>no se utilizan para entrenar</b> sus modelos de inteligencia artificial, conforme a las condiciones de uso
            de la API que tenemos suscritas.
          </li>
          <li>
            <b>No hay decisiones automatizadas.</b> El asistente informa, pero <b>no decide</b> tu precio, tu cobertura ni
            tu aceptación como cliente. Toda decisión con efectos sobre ti la toma siempre una persona.
          </li>
          <li>
            <b>Sin datos de salud.</b> El asistente está instruido para no solicitar información médica. Te pedimos que no
            la escribas.
          </li>
          <li>
            <b>Puede equivocarse.</b> Las respuestas del asistente son orientativas y no vinculantes. Las condiciones
            válidas son siempre las de la póliza emitida por la aseguradora.
          </li>
        </UL>
      </Seccion>

      <Seccion titulo="6. Los tests de salud express">
        <P>
          En <b>{TITULAR.dominio}/test</b> ofrecemos tests breves y gratuitos sobre tu vista, tu oído, tu memoria, tu
          razonamiento, tus reflejos y tu atención. Son <b>orientativos y de entretenimiento</b>: no son pruebas médicas,
          no constituyen un diagnóstico y no sustituyen la consulta con un profesional sanitario. Como algunos resultados
          (por ejemplo, los de vista u oído) pueden considerarse <b>datos de salud</b> (art. 9 RGPD), te explicamos con
          detalle qué ocurre con ellos.
        </P>

        <H3>6.1. Qué datos se tratan en los tests</H3>
        <Table
          head={['Dato', 'Para qué', 'Base legal', 'Dónde queda']}
          rows={[
            [
              'Tus respuestas y el resultado del test',
              'Mostrarte tu resultado.',
              'No hay tratamiento por nuestra parte: se calculan en tu propio dispositivo.',
              'Solo en tu dispositivo. No los recibimos ni los guardamos, salvo que pidas recibirlos por email (apartado 6.3).',
            ],
            [
              'Nombre, teléfono y, si quieres, correo electrónico y si tienes seguro de salud privado',
              'Registrar tu solicitud para que un asesor te llame e informe sobre seguros de salud.',
              <><b>Art. 6.1.a</b> — tu consentimiento al marcar la casilla correspondiente.</>,
              'En nuestra base de datos de solicitudes, como cualquier otra solicitud.',
            ],
            [
              'Qué test has hecho y desde qué enlace o campaña llegaste',
              'Saber qué te interesa para atenderte mejor y medir qué campañas funcionan.',
              <><b>Art. 6.1.a</b>.</>,
              'Junto a tu solicitud. Nunca incluye tu resultado.',
            ],
            [
              'El resultado del test, solo si pides recibirlo por email',
              'Redactar y enviarte el correo con tu resultado.',
              <><b>Art. 9.2.a</b> — consentimiento explícito, con una casilla específica y separada de la anterior, y <b>art. 6.1.a</b>.</>,
              'No se guarda: se usa únicamente para enviarte el correo (apartado 6.3).',
            ],
          ]}
        />

        <H3>6.2. Por qué te pedimos tus datos para ver el resultado</H3>
        <P>
          Al terminar tu primer test, para ver el resultado te pedimos tus datos de contacto y que aceptes que un asesor te
          llame para informarte sobre seguros de salud. Solo te lo pedimos <b>una vez</b>: los siguientes tests que hagas
          desde el mismo dispositivo te muestran el resultado directamente. Puedes <b>retirar tu consentimiento</b> en
          cualquier momento escribiendo a{' '}
          <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>, y dejaremos de
          llamarte.
        </P>

        <H3>6.3. Envío del resultado por email</H3>
        <UL>
          <li>
            Solo te enviamos tu resultado por email si nos das tu correo <b>y</b> marcas la casilla específica «Envíame mis
            resultados por email». Si no la marcas, tu resultado no sale de tu dispositivo.
          </li>
          <li>
            Ese consentimiento cubre el test que acabas de hacer y los que hagas después <b>desde el mismo dispositivo</b>.
          </li>
          <li>
            Tu resultado viaja cifrado (HTTPS) hasta nuestro servidor, que redacta el correo y lo envía a través de nuestro
            proveedor de correo electrónico, <b>Resend, Inc.</b>, que actúa como encargado del tratamiento (apartado 9.2).
            El resultado <b>no se guarda en nuestra base de datos ni en tu ficha de cliente</b>. Nuestro proveedor de
            correo conserva el registro técnico del envío durante el plazo limitado que establecen sus condiciones.
          </li>
          <li>
            Nuestro servidor solo envía resultados a correos que han pasado por el registro, comprobándolo con un código de
            verificación. Así nadie puede usar esta web para enviar correos a direcciones ajenas.
          </li>
          <li>
            Puedes dejar de recibirlos en cualquier momento desde el enlace de baja que incluye cada correo, escribiendo a{' '}
            <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a> o borrando los datos de
            este sitio en tu navegador.
          </li>
        </UL>

        <H3>6.4. Qué se guarda en tu dispositivo</H3>
        <P>
          Para no pedirte tus datos en cada test, guardamos en el almacenamiento local de tu navegador (localStorage) tu
          nombre, la lista de tests que has hecho y, si pediste recibir tus resultados por email, tu correo y su código de
          verificación. Se trata de almacenamiento <b>técnico, necesario para el servicio que nos pides</b> (art. 22.2
          LSSI-CE), que no se usa con fines publicitarios. Puedes borrarlo en cualquier momento eliminando los datos de este
          sitio en tu navegador. Más detalle en la <a href="/dkv/cookies" style={link}>Política de Cookies</a>.
        </P>

        <H3>6.5. Garantías</H3>
        <UL>
          <li>
            <b>Tus resultados no afectan a tu seguro.</b> Nunca se usan para calcular el precio de un seguro, para valorar
            tu aceptación como cliente ni para elaborar perfiles, y no se comunican a la entidad aseguradora.
          </li>
          <li>
            <b>El asesor no ve tus resultados.</b> En tu solicitud solo consta qué test has hecho, no lo que has obtenido.
          </li>
          <li>
            <b>No son un diagnóstico.</b> Los resultados dependen de tu pantalla, tus auriculares y las condiciones en que
            hagas el test. Si algo te preocupa, consulta con un profesional sanitario.
          </li>
          <li>
            <b>Solo para mayores de edad.</b> Los tests están dirigidos a mayores de 18 años. Si eres menor, no nos facilites
            tus datos.
          </li>
        </UL>
      </Seccion>

      <Seccion titulo="7. Finalidades y bases legales del tratamiento">
        <P>
          El RGPD exige que todo tratamiento se apoye en una base jurídica válida (art. 6). Estas son, con detalle, cada
          una de nuestras finalidades y la base legal concreta que las ampara:
        </P>
        <Table
          head={['Finalidad', 'Base legal (RGPD)', 'Consecuencia si te opones']}
          rows={[
            [
              'Atender tu solicitud y que un asesor te contacte por teléfono, correo o WhatsApp para informarte y elaborar un presupuesto.',
              <><b>Art. 6.1.b</b> — medidas precontractuales a petición del interesado. Complementariamente, <b>art. 6.1.a</b> (consentimiento) al marcar la casilla del formulario.</>,
              'No podremos atenderte ni prepararte el presupuesto.',
            ],
            [
              'Gestionar la mediación del seguro y, en su caso, tramitar la contratación con la entidad aseguradora.',
              <><b>Art. 6.1.b</b> — ejecución de la relación precontractual y contractual.</>,
              'No podremos tramitar la póliza.',
            ],
            [
              'Permitirte hacer los tests de salud express, registrar tu solicitud para que un asesor te llame y, si lo pides, enviarte tu resultado por email.',
              <><b>Art. 6.1.a</b> — tu consentimiento. Para el envío del resultado, <b>art. 9.2.a</b> — consentimiento explícito.</>,
              'Sin el registro no se muestra el resultado del primer test; sin la casilla del email, no te lo enviamos. Puedes retirar el consentimiento cuando quieras.',
            ],
            [
              'Enviarte información comercial sobre productos aseguradores similares a los que ya has solicitado.',
              <><b>Art. 6.1.f</b> — interés legítimo (art. 21.2 LSSI), o <b>art. 6.1.a</b> si prestaste consentimiento específico.</>,
              'Dejarás de recibir comunicaciones comerciales. El resto del servicio no se ve afectado.',
            ],
            [
              'Medir el uso de la web mediante estadísticas, mapas de calor y grabaciones anónimas para mejorar el servicio.',
              <><b>Art. 6.1.a</b> — tu consentimiento al aceptar las cookies analíticas.</>,
              'No se cargará ninguna cookie analítica.',
            ],
            [
              'Medir la eficacia de nuestras campañas publicitarias y atribuir conversiones.',
              <><b>Art. 6.1.a</b> — tu consentimiento al aceptar las cookies publicitarias.</>,
              'No se cargará ninguna cookie publicitaria.',
            ],
            [
              'Cumplir obligaciones legales: contables, fiscales, de distribución de seguros y de prevención del blanqueo de capitales.',
              <><b>Art. 6.1.c</b> — cumplimiento de una obligación legal.</>,
              'No puede oponerse: es una obligación impuesta por ley.',
            ],
            [
              'Atender el ejercicio de tus derechos y conservar prueba de que lo hemos hecho.',
              <><b>Art. 6.1.c</b> — obligación legal, y <b>art. 6.1.f</b> — interés legítimo en poder acreditarlo.</>,
              'No aplicable.',
            ],
            [
              'Defender nuestros intereses ante reclamaciones o procedimientos judiciales.',
              <><b>Art. 6.1.f</b> — interés legítimo en la defensa jurídica.</>,
              'No aplicable mientras exista un procedimiento en curso.',
            ],
          ]}
        />

        <H3>7.1. Sobre el interés legítimo: la ponderación realizada</H3>
        <P>
          Cuando nos basamos en el interés legítimo (art. 6.1.f) para enviarte información comercial de productos
          similares, el RGPD nos exige realizar previamente una <b>ponderación</b> entre ese interés y tus derechos y
          libertades. Esta es la que hemos hecho:
        </P>
        <Table
          head={['Elemento de la ponderación', 'Valoración']}
          rows={[
            ['Interés perseguido', 'Informar sobre productos aseguradores similares a los solicitados, actividad propia y esperable de un mediador de seguros.'],
            ['Necesidad', 'No existe un medio menos invasivo para mantener informado a quien ya mostró interés en el producto.'],
            ['Expectativa razonable', 'Alta: has facilitado tus datos voluntariamente solicitando información sobre seguros; es razonable esperar comunicaciones del mismo tipo.'],
            ['Impacto sobre ti', 'Bajo: se trata de datos de contacto básicos, sin categorías especiales ni elaboración de perfiles.'],
            ['Salvaguardas aplicadas', 'Derecho de oposición gratuito y sencillo, mecanismo de baja en cada comunicación, y limitación a productos del mismo tipo.'],
            ['Conclusión', 'El tratamiento es proporcionado y no prevalecen tus derechos sobre nuestro interés legítimo.'],
          ]}
        />
        <P>
          Puedes solicitarnos información adicional sobre esta ponderación escribiendo a{' '}
          <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>.
        </P>

        <H3>7.2. Decisiones automatizadas y elaboración de perfiles</H3>
        <P>
          <b>No adoptamos decisiones basadas únicamente en tratamientos automatizados</b> que produzcan efectos jurídicos
          sobre ti o te afecten significativamente de modo similar, en el sentido del art. 22 del RGPD. Tampoco elaboramos
          perfiles con esa finalidad. El precio final de un seguro lo calcula siempre <b>un asesor con intervención
          humana</b>, y la aceptación del riesgo corresponde a la entidad aseguradora.
        </P>
      </Seccion>

      <Seccion titulo="8. Plazos de conservación">
        <P>
          Conservamos tus datos únicamente durante el tiempo necesario para cumplir la finalidad para la que se
          recogieron. Después, aplicamos el <b>bloqueo</b> previsto en el art. 32 de la LOPDGDD: los datos se conservan
          únicamente a disposición de jueces, tribunales, el Ministerio Fiscal y las administraciones públicas, durante
          los plazos de prescripción, y sin que nadie más pueda acceder a ellos.
        </P>
        <Table
          head={['Situación', 'Plazo', 'Fundamento legal']}
          rows={[
            ['Solicitud que no se convierte en contrato', 'Hasta 1 año desde el último contacto', 'Principio de limitación del plazo de conservación (art. 5.1.e RGPD)'],
            ['Relación contractual (póliza mediada)', 'Vigencia del contrato + 5 años', 'Prescripción de acciones personales (art. 1964.2 Código Civil)'],
            ['Documentación contable y mercantil', '6 años desde el último asiento', 'Art. 30 del Código de Comercio'],
            ['Obligaciones tributarias', '4 años desde el fin del plazo de declaración', 'Art. 66 de la Ley General Tributaria'],
            ['Documentación de prevención del blanqueo', '10 años', 'Art. 25 de la Ley 10/2010'],
            ['Prueba del consentimiento y del ejercicio de derechos', 'Mientras pueda exigirse responsabilidad', 'Responsabilidad proactiva (art. 5.2 RGPD)'],
            ['Datos de navegación (cookies)', 'Según la duración de cada cookie (máx. 2 años)', 'Ver Política de Cookies'],
            ['Conversaciones del chatbot', 'No se almacenan salvo que solicites que te llamemos', 'Minimización de datos (art. 5.1.c RGPD)'],
            ['Solicitudes hechas desde los tests de salud (contacto y test realizado)', 'Hasta 1 año desde el último contacto', 'Principio de limitación del plazo de conservación (art. 5.1.e RGPD)'],
            ['Resultados de los tests de salud', 'No se conservan en nuestros sistemas: se usan solo para enviarte el correo, si lo pides', 'Minimización de datos (art. 5.1.c RGPD)'],
          ]}
        />
        <P>
          Superados esos plazos, los datos se suprimen de forma <b>segura e irreversible</b>, o bien se anonimizan por
          completo de modo que ya no permitan identificarte.
        </P>
      </Seccion>

      <Seccion titulo="9. Destinatarios de tus datos">
        <H3>9.1. Cesiones y comunicaciones</H3>
        <P>Comunicamos tus datos únicamente cuando es imprescindible para prestarte el servicio o por imperativo legal:</P>
        <Table
          head={['Destinatario', 'Motivo', 'Base legal']}
          rows={[
            [TITULAR.aseguradora, 'Elaborar el presupuesto y, en su caso, emitir la póliza.', 'Art. 6.1.b'],
            ['Otros mediadores colaboradores', 'Cuando sea necesario para completar el asesoramiento.', 'Art. 6.1.b'],
            ['Agencia Estatal de Administración Tributaria', 'Cumplimiento de obligaciones fiscales.', 'Art. 6.1.c'],
            ['Dirección General de Seguros y Fondos de Pensiones (DGSFP)', 'Supervisión de la actividad de distribución de seguros.', 'Art. 6.1.c'],
            ['SEPBLAC', 'Prevención del blanqueo de capitales, cuando resulte exigible.', 'Art. 6.1.c'],
            ['Juzgados, tribunales y Fuerzas y Cuerpos de Seguridad', 'Cuando exista requerimiento legal.', 'Art. 6.1.c'],
            ['Entidades bancarias', 'Gestión de cobros y pagos, si procede.', 'Art. 6.1.b'],
          ]}
        />
        <Nota>
          <b>No vendemos ni cedemos tus datos</b> a terceros con fines comerciales ajenos a la finalidad para la que nos
          los facilitaste. Nunca. No trabajamos con «brokers de datos» ni con listas de marketing.
        </Nota>

        <H3>9.2. Encargados del tratamiento</H3>
        <P>
          Contamos con proveedores tecnológicos que acceden a los datos por cuenta nuestra, actuando como{' '}
          <b>encargados del tratamiento</b>. Con todos ellos tenemos suscrito el contrato exigido por el <b>art. 28 del
          RGPD</b>, que les obliga a tratar los datos solo bajo nuestras instrucciones, a guardar confidencialidad, a
          aplicar medidas de seguridad adecuadas y a devolverlos o suprimirlos al terminar el servicio:
        </P>
        <Table
          head={['Proveedor', 'Servicio', 'Ubicación', 'Contrato de encargado (DPA)']}
          rows={[
            ['Vercel Inc.', 'Alojamiento y entrega del sitio web', 'EE. UU. / red global (CDN)', <A key="v" href="https://vercel.com/legal/dpa">vercel.com/legal/dpa</A>],
            ['Supabase Inc.', 'Base de datos de solicitudes', 'Unión Europea (Fráncfort, Alemania)', <A key="s" href="https://supabase.com/legal/dpa">supabase.com/legal/dpa</A>],
            ['Google Ireland Ltd.', 'Analytics, Google Ads y asistente virtual (Gemini)', 'UE / EE. UU.', <A key="g" href="https://business.safety.google/gdprprocessorterms/">business.safety.google</A>],
            ['Meta Platforms Ireland Ltd.', 'Medición publicitaria (Meta Pixel)', 'UE / EE. UU.', <A key="m" href="https://www.facebook.com/legal/terms/dataprocessing">facebook.com/legal/terms</A>],
            ['Microsoft Ireland Operations Ltd.', 'Analítica de experiencia (Clarity)', 'UE / EE. UU.', <A key="ms" href="https://privacy.microsoft.com/es-es/privacystatement">privacy.microsoft.com</A>],
            ['Resend, Inc.', 'Envío de correos electrónicos (confirmaciones y resultados de los tests de salud)', 'EE. UU.', <A key="r" href="https://resend.com/legal/dpa">resend.com/legal/dpa</A>],
          ]}
        />
        <P>
          La base de datos donde se guardan tus solicitudes está alojada <b>físicamente en la Unión Europea</b>
          (Fráncfort, Alemania), lo que significa que tus datos de contacto no salen del territorio europeo en su
          almacenamiento principal.
        </P>
      </Seccion>

      <Seccion titulo="10. Transferencias internacionales de datos">
        <P>
          Algunos de los proveedores anteriores pueden tratar datos <b>fuera del Espacio Económico Europeo (EEE)</b>,
          principalmente en Estados Unidos. Toda transferencia internacional se realiza con alguna de las garantías
          previstas en el <b>Capítulo V del RGPD</b> (arts. 44 a 50):
        </P>
        <Table
          head={['Garantía', 'Fundamento', 'Cuándo se aplica']}
          rows={[
            ['Decisión de adecuación', 'Art. 45 RGPD — Decisión de Ejecución (UE) 2023/1795 de la Comisión Europea, de 10 de julio de 2023', 'Cuando el proveedor está adherido al Marco de Privacidad de Datos UE-EE. UU. (Data Privacy Framework)'],
            ['Cláusulas Contractuales Tipo (CCT)', 'Art. 46.2.c RGPD — Decisión de Ejecución (UE) 2021/914, de 4 de junio de 2021', 'Cuando no resulta aplicable la decisión de adecuación'],
            ['Medidas complementarias', 'Recomendaciones 01/2020 del Comité Europeo de Protección de Datos', 'Siempre: cifrado en tránsito y reposo, seudonimización y políticas de respuesta a requerimientos de autoridades extranjeras'],
          ]}
        />
        <P>
          Puedes comprobar la adhesión de un proveedor al Data Privacy Framework en el registro oficial del Departamento
          de Comercio de EE. UU.: <A href="https://www.dataprivacyframework.gov/list">dataprivacyframework.gov/list</A>.
        </P>
        <P>
          Puedes solicitarnos <b>copia de las garantías aplicadas</b> escribiendo a{' '}
          <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>.
        </P>
      </Seccion>

      <Seccion titulo="11. Tus derechos">
        <P>
          El RGPD te reconoce los siguientes derechos, que puedes ejercer de forma <b>gratuita</b> y en cualquier momento:
        </P>
        <Table
          head={['Derecho', 'En qué consiste', 'Artículo']}
          rows={[
            ['Acceso', 'Saber si tratamos datos tuyos, cuáles son, con qué finalidad, a quién se comunican y cuánto tiempo los guardamos; obtener una copia.', 'Art. 15'],
            ['Rectificación', 'Corregir datos inexactos o completar los que estén incompletos.', 'Art. 16'],
            ['Supresión («derecho al olvido»)', 'Pedir que eliminemos tus datos cuando ya no sean necesarios, retires el consentimiento o te opongas.', 'Art. 17'],
            ['Limitación del tratamiento', 'Pedir que suspendamos el uso de tus datos mientras se verifica una impugnación o reclamación.', 'Art. 18'],
            ['Portabilidad', 'Recibir tus datos en formato estructurado y de uso común, o que se transmitan a otro responsable.', 'Art. 20'],
            ['Oposición', 'Oponerte a un tratamiento basado en interés legítimo. Si es publicidad, cesaremos de inmediato y sin excepciones.', 'Art. 21'],
            ['No ser objeto de decisiones automatizadas', 'No verte sometido a decisiones basadas solo en algoritmos con efectos significativos.', 'Art. 22'],
            ['Retirar el consentimiento', 'Revocar en cualquier momento el consentimiento prestado, sin efectos retroactivos.', 'Art. 7.3'],
          ]}
        />

        <H3>11.1. Cómo ejercerlos</H3>
        <P>
          Puedes ejercerlos por <b>correo electrónico</b> a{' '}
          <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a> o por{' '}
          <b>correo postal</b> a {shown(TITULAR.domicilio)}, indicando:
        </P>
        <UL>
          <li>Tu <b>nombre y apellidos</b> y el derecho concreto que deseas ejercer.</li>
          <li><b>Copia de un documento acreditativo de tu identidad</b> (DNI, NIE o pasaporte), para evitar que un tercero se haga pasar por ti.</li>
          <li>La <b>petición concreta</b> y, si procede, los datos afectados.</li>
          <li>Una <b>dirección</b> a efectos de notificaciones.</li>
          <li>Si actúas mediante representante, <b>documento que acredite la representación</b>.</li>
        </UL>

        <H3>11.2. Modelo de solicitud (puedes copiarlo)</H3>
        <P>Para facilitártelo, tienes un modelo listo para copiar, rellenar y enviarnos:</P>
        <Plegable titulo="Ver modelo de solicitud">
        <Pre>{`Para: ${TITULAR.emailPrivacidad}
Asunto: Ejercicio de derechos en materia de protección de datos

D./Dña. ____________________________, con DNI/NIE ______________,
y dirección a efectos de notificaciones en ____________________________,

EXPONE que, conforme al Reglamento (UE) 2016/679, desea ejercer el
siguiente derecho ante ${TITULAR.nombre}:

  [ ] Acceso
  [ ] Rectificación
  [ ] Supresión
  [ ] Limitación
  [ ] Portabilidad
  [ ] Oposición
  [ ] Retirada del consentimiento

Detalle de la solicitud:
____________________________________________________________
____________________________________________________________

SOLICITA que se atienda su petición en el plazo máximo de un mes,
conforme al art. 12.3 del RGPD.

Adjunta: copia del documento de identidad.

En ______________, a ____ de ______________ de 20____.

Firma:`}</Pre>
        </Plegable>

        <H3>11.3. Plazos de respuesta</H3>
        <P>
          Responderemos en el plazo máximo de <b>un mes</b> desde la recepción de tu solicitud (art. 12.3 RGPD). Ese
          plazo puede prorrogarse <b>dos meses adicionales</b> si la solicitud es especialmente compleja o si recibimos un
          número elevado de solicitudes; en tal caso te informaremos de la prórroga y de sus motivos dentro del primer
          mes.
        </P>
        <P>
          El ejercicio es <b>gratuito</b>. Solo podríamos cobrar un canon razonable o negarnos a actuar si la solicitud
          fuera manifiestamente infundada o excesiva, especialmente por repetitiva, y en tal caso deberíamos justificarlo.
        </P>

        <H3>11.4. Reclamación ante la autoridad de control</H3>
        <P>
          Si consideras que no hemos atendido correctamente tu solicitud o que el tratamiento vulnera la normativa, puedes
          presentar una reclamación ante la <b>Agencia Española de Protección de Datos</b>, autoridad de control
          competente en España. Estos son sus datos reales de contacto:
        </P>
        <Table
          head={['Concepto', 'Dato']}
          rows={[
            ['Organismo', 'Agencia Española de Protección de Datos (AEPD)'],
            ['Dirección', 'C/ Jorge Juan, 6 — 28001 Madrid'],
            ['Teléfono', '901 100 099 / 91 266 35 17'],
            ['Sede electrónica', <A key="s" href="https://sedeagpd.gob.es">sedeagpd.gob.es</A>],
            ['Web informativa', <A key="w" href="https://www.aepd.es">www.aepd.es</A>],
            ['Coste', 'Gratuito'],
          ]}
        />
        <P>
          Antes de reclamar, puedes dirigirte a nosotros para intentar resolver la incidencia de forma directa y más
          rápida. La AEPD también ofrece un canal prioritario para solicitar la retirada urgente de contenidos sensibles.
        </P>
      </Seccion>

      <Seccion titulo="12. Medidas de seguridad">
        <P>
          Conforme al <b>art. 32 del RGPD</b>, aplicamos medidas técnicas y organizativas apropiadas al riesgo, teniendo
          en cuenta el estado de la técnica, los costes de aplicación y la naturaleza, alcance, contexto y fines del
          tratamiento:
        </P>
        <H3>12.1. Medidas técnicas</H3>
        <Table
          head={['Medida', 'En qué consiste']}
          rows={[
            ['Cifrado en tránsito', 'Todo el sitio se sirve mediante HTTPS con certificado TLS válido y renovación automática. No existe acceso por HTTP sin cifrar.'],
            ['Cifrado en reposo', 'La base de datos donde se almacenan las solicitudes cifra la información almacenada.'],
            ['Control de acceso a nivel de fila (RLS)', 'La clave pública que viaja al navegador solo permite crear solicitudes, nunca leerlas. Ni siquiera con el código de la web se pueden consultar los datos de otros usuarios.'],
            ['Separación de credenciales', 'Las claves con permisos de administración no se exponen nunca en el navegador ni en el código público.'],
            ['Autenticación del panel', 'El acceso al sistema de gestión de solicitudes exige credenciales individuales.'],
            ['Exclusión de buscadores', 'Las áreas privadas y la página de confirmación están excluidas de indexación mediante robots.txt y etiquetas noindex.'],
            ['Anonimización de IP', 'Google Analytics está configurado con anonimización de la dirección IP.'],
            ['Enmascarado de formularios', 'La herramienta de analítica de experiencia enmascara automáticamente lo que escribes, de modo que no registra tus datos personales.'],
            ['Consentimiento previo', 'Ningún script de analítica o publicidad se carga antes de que aceptes las cookies.'],
            ['Tests de salud', 'Los resultados se calculan en tu dispositivo. Si pides recibirlos por email, el servidor solo los envía a correos verificados en el registro y no los almacena.'],
            ['Copias de seguridad', 'Copias periódicas automatizadas con capacidad de restauración.'],
          ]}
        />
        <H3>12.2. Medidas organizativas</H3>
        <UL>
          <li>Acceso a los datos limitado al personal que lo necesita para desempeñar su función.</li>
          <li><b>Deber de confidencialidad</b> del personal, que subsiste incluso tras finalizar la relación (art. 5.1.f RGPD y art. 5 LOPDGDD).</li>
          <li>Contratos de encargado del tratamiento firmados con todos los proveedores.</li>
          <li><b>Registro de actividades de tratamiento</b> mantenido conforme al art. 30 del RGPD.</li>
          <li>Análisis de riesgos documentado y revisado periódicamente.</li>
          <li>Procedimiento escrito de actuación ante violaciones de seguridad.</li>
          <li>Registro de actividad del sistema de gestión para detectar accesos indebidos.</li>
        </UL>

        <H3>12.3. Violaciones de seguridad</H3>
        <P>
          Si se produjera una violación de la seguridad que afecte a tus datos, la notificaremos a la Agencia Española de
          Protección de Datos <b>en un plazo máximo de 72 horas</b> desde que tengamos constancia de ella (art. 33 RGPD),
          salvo que sea improbable que constituya un riesgo para tus derechos y libertades.
        </P>
        <P>
          Si dicha violación entrañara un <b>alto riesgo</b> para tus derechos y libertades, te la comunicaremos también a
          ti <b>sin dilación indebida</b> y en un lenguaje claro y sencillo, describiendo su naturaleza, las posibles
          consecuencias y las medidas adoptadas (art. 34 RGPD).
        </P>
        <P>
          En todo caso, documentamos internamente <b>cualquier</b> violación de seguridad, aunque no sea notificable, tal
          y como exige el art. 33.5 del RGPD.
        </P>
      </Seccion>

      <Seccion titulo="13. Comunicaciones comerciales">
        <P>
          Conforme al <b>art. 21 de la LSSI-CE</b>, solo te enviaremos comunicaciones comerciales por medios electrónicos
          si nos has autorizado expresamente o si existe una relación previa en la que facilitaste tus datos para
          productos similares (art. 21.2).
        </P>
        <P>En <b>todas</b> nuestras comunicaciones comerciales encontrarás:</P>
        <UL>
          <li>La identificación clara de <b>{shown(TITULAR.nombre)}</b> como remitente.</li>
          <li>La indicación de que se trata de una comunicación comercial.</li>
          <li>Un <b>medio sencillo y gratuito</b> para oponerte y darte de baja.</li>
        </UL>
        <P>
          También puedes darte de baja en cualquier momento escribiendo a{' '}
          <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>, y atenderemos tu
          solicitud de forma inmediata. Adicionalmente, puedes inscribirte en el fichero de exclusión publicitaria{' '}
          <A href="https://www.listarobinson.es">Lista Robinson</A>, gestionado por Adigital.
        </P>
      </Seccion>

      <Seccion titulo="14. Preguntas frecuentes sobre privacidad">
        <H3>¿Vais a vender mis datos?</H3>
        <P>No. Nunca vendemos, alquilamos ni cedemos datos a terceros con fines comerciales ajenos. Los datos se usan exclusivamente para asesorarte sobre tu seguro.</P>

        <H3>¿Cuántas veces me vais a llamar?</H3>
        <P>Un asesor te contactará para darte el presupuesto. Si no logramos hablar contigo, podremos intentarlo de nuevo. Si nos pides que no volvamos a llamarte, dejaremos de hacerlo de inmediato.</P>

        <H3>He rellenado el formulario por error. ¿Cómo lo borro?</H3>
        <P>Escríbenos a <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a> diciendo que quieres que eliminemos tus datos. Lo haremos y te lo confirmaremos por escrito.</P>

        <H3>¿Guardáis las conversaciones del chat?</H3>
        <P>No, salvo que dentro del chat nos pidas expresamente que te llamemos. En ese caso guardamos únicamente el nombre y el teléfono que nos facilites.</P>

        <H3>¿Por qué me pedís el código postal?</H3>
        <P>Porque el cuadro médico disponible y el precio del seguro varían según la provincia, y porque nos permite asignarte un asesor de tu zona. Sin él no podemos darte un precio ajustado.</P>

        <H3>¿Es obligatorio darme de alta o crear una cuenta?</H3>
        <P>No. Esta web no tiene registro de usuarios ni área privada para clientes. Solo un formulario de solicitud.</P>

        <H3>¿Qué pasa si acepto las cookies y luego me arrepiento?</H3>
        <P>Puedes retirarlo cuando quieras desde el botón habilitado en la <a href="/dkv/cookies" style={link}>Política de Cookies</a>. Es tan fácil como aceptarlas.</P>

        <H3>¿Tratáis datos de mi salud?</H3>
        <P>Solo si haces uno de nuestros tests de salud y pides recibir el resultado por email: lo usamos únicamente para enviártelo y no lo guardamos (sección 6). Si contratas una póliza y la aseguradora requiere un cuestionario médico, esos datos los tratará ella directamente, con sus propias garantías.</P>

        <H3>¿El asesor ve los resultados de mis tests? ¿Afectan al precio de mi seguro?</H3>
        <P>No. Tu resultado se calcula en tu móvil: en tu solicitud solo consta qué test has hecho. Los resultados nunca se usan para calcular precios ni se comunican a la aseguradora.</P>

        <H3>¿Dónde están guardados físicamente mis datos?</H3>
        <P>La base de datos con las solicitudes está alojada en la Unión Europea, concretamente en Fráncfort (Alemania).</P>

        <H3>¿Puedo pedir una copia de todo lo que tenéis sobre mí?</H3>
        <P>Sí, es tu derecho de acceso. Escríbenos con copia de tu DNI y te enviaremos toda la información en el plazo máximo de un mes.</P>
      </Seccion>

      <Seccion titulo="15. Redes sociales y enlaces a terceros">
        <P>
          Si interactúas con nosotros a través de redes sociales o servicios de mensajería (por ejemplo, WhatsApp), la
          plataforma correspondiente trata tus datos conforme a <b>sus propias políticas de privacidad</b>, sobre las que
          no tenemos control. En el caso de WhatsApp, el servicio lo presta WhatsApp Ireland Ltd. y te recomendamos
          consultar su política antes de usarlo.
        </P>
        <P>
          Este sitio puede contener enlaces a páginas de terceros. No nos hacemos responsables de sus contenidos, sus
          servicios ni sus políticas de privacidad; al acceder a ellos, sales del ámbito de aplicación de esta política.
        </P>
      </Seccion>

      <Seccion titulo="16. Veracidad de los datos y obligaciones del usuario">
        <P>
          Los datos que nos facilitas deben ser <b>veraces, exactos y estar actualizados</b>. Te comprometes a
          comunicarnos cualquier modificación para que podamos mantenerlos al día, conforme al principio de exactitud del
          art. 5.1.d del RGPD.
        </P>
        <P>
          Serás responsable de la falsedad o inexactitud de los datos que nos aportes y de los daños y perjuicios que ello
          pudiera causarnos a nosotros o a terceros. Garantizas asimismo ser mayor de edad y tener capacidad suficiente
          para solicitar el asesoramiento.
        </P>
      </Seccion>

      <Seccion titulo="17. Cookies">
        <P>
          El uso de cookies y tecnologías similares se detalla en nuestra{' '}
          <a href="/dkv/cookies" style={link}>Política de Cookies</a>, donde encontrarás la relación completa de cookies
          con su nombre, titular, finalidad y duración, así como el modo de aceptarlas, rechazarlas o retirar tu
          consentimiento en cualquier momento.
        </P>
      </Seccion>

      <Seccion titulo="18. Modificaciones de esta política">
        <P>
          Podemos actualizar esta política para adaptarla a novedades legislativas, a criterios de las autoridades de
          control o a cambios en nuestros servicios y proveedores. La versión vigente es siempre la publicada en esta
          página, con su fecha de última actualización indicada al inicio.
        </P>
        <P>
          Si los cambios fueran <b>sustanciales</b> y afectaran a tratamientos basados en tu consentimiento, te lo
          comunicaremos de forma individualizada y, cuando proceda, recabaremos un <b>nuevo consentimiento</b>. Los
          cambios menores o de mera redacción se publicarán directamente en esta página.
        </P>
        <P>Te recomendamos revisar esta política periódicamente.</P>
      </Seccion>
    </LegalShell>
  )
}
