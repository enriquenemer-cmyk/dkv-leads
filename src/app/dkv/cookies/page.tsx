import type { Metadata } from 'next'
import LegalShell, { Seccion, H3, P, UL, Table, Nota } from '@/components/LegalShell'
import BotonCookies from '@/components/BotonCookies'
import { TITULAR, shown } from '../legal-data'

export const metadata: Metadata = {
  title: 'Política de Cookies · DKV Seguros',
  description: 'Detalle completo de las cookies que usamos: finalidad, titular, duración y cómo aceptarlas, rechazarlas o retirar tu consentimiento.',
  robots: { index: true, follow: true },
}

const link = { color: '#095751', fontWeight: 600 }
const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={link}>{children}</a>
)

export default function CookiesPage() {
  return (
    <LegalShell
      title="Política de Cookies"
      intro="Usamos cookies para que la web funcione y, solo con tu permiso, para entender cómo se usa y medir nuestra publicidad. Aquí tienes el detalle completo de cada una: quién la instala, para qué sirve y cuánto dura. Puedes aceptarlas o rechazarlas libremente, y cambiar de opinión cuando quieras."
    >
      <Nota>
        <b>Resumen rápido:</b> si rechazas las cookies, la web funciona igual. Solo dejaremos de medir estadísticas
        anónimas. Ninguna cookie no necesaria se instala sin tu permiso previo.
      </Nota>

      <Seccion titulo="1. Marco normativo">
        <P>Esta política se rige por:</P>
        <UL>
          <li><b>Art. 22.2 de la LSSI-CE</b> (Ley 34/2002), que exige tu consentimiento informado para instalar cookies no necesarias.</li>
          <li><b>RGPD</b> (UE) 2016/679 y <b>LOPDGDD</b> 3/2018, en cuanto al tratamiento de los datos personales obtenidos.</li>
          <li><b>Guía sobre el uso de las cookies</b> de la Agencia Española de Protección de Datos (AEPD), en su versión vigente.</li>
        </UL>
      </Seccion>

      <Seccion titulo="2. ¿Qué son las cookies?">
        <P>
          Las cookies son pequeños archivos de texto que se descargan en tu dispositivo (ordenador, móvil o tableta) al
          visitar determinadas páginas web. Permiten al sitio almacenar y recuperar información sobre tu navegación:
          recordar tus preferencias, mantener la sesión iniciada o elaborar estadísticas de uso.
        </P>
        <P>
          Junto a las cookies propiamente dichas, esta política se aplica igualmente a <b>tecnologías equivalentes</b> de
          almacenamiento y recuperación de datos en el dispositivo, como el <b>almacenamiento local</b> (localStorage y
          sessionStorage), los <b>píxeles de seguimiento</b> y las <b>etiquetas de medición</b>.
        </P>
      </Seccion>

      <Seccion titulo="3. Titular responsable">
        <P>
          El responsable de las cookies propias de este sitio es <b>{shown(TITULAR.nombre)}</b> (NIF {shown(TITULAR.nif)}),
          con domicilio en {shown(TITULAR.domicilio)}. Las cookies de terceros son instaladas y gestionadas por sus
          respectivos proveedores, que actúan como responsables independientes (apartado 8).
        </P>
      </Seccion>

      <Seccion titulo="4. Tipos de cookies">
        <P>Las cookies se clasifican habitualmente según tres criterios. Estas son las categorías que utilizamos:</P>

        <H3>4.1. Según quién las gestiona</H3>
        <UL>
          <li><b>Propias:</b> enviadas desde nuestro propio dominio y gestionadas por nosotros.</li>
          <li><b>De terceros:</b> enviadas desde un dominio ajeno (Google, Meta, Microsoft) y gestionadas por ellos.</li>
        </UL>

        <H3>4.2. Según cuánto duran</H3>
        <UL>
          <li><b>De sesión:</b> se eliminan al cerrar el navegador.</li>
          <li><b>Persistentes:</b> permanecen almacenadas durante el plazo indicado en cada tabla, salvo que las borres antes.</li>
        </UL>

        <H3>4.3. Según su finalidad</H3>
        <UL>
          <li><b>Técnicas o necesarias:</b> imprescindibles para que la web funcione. <b>Están exentas de consentimiento</b> conforme al art. 22.2 LSSI.</li>
          <li><b>Analíticas o de medición:</b> permiten cuantificar y analizar el uso del sitio para mejorarlo. <b>Requieren tu consentimiento.</b></li>
          <li><b>Publicitarias y de comportamiento:</b> permiten medir la eficacia de nuestros anuncios y atribuir conversiones. <b>Requieren tu consentimiento.</b></li>
        </UL>
        <P><b>No utilizamos</b> cookies de personalización de contenidos ni de publicidad comportamental que elaboren perfiles detallados sobre tus hábitos.</P>
      </Seccion>

      <Seccion titulo="5. Relación detallada de cookies" abierto>
        <H3>5.1. Cookies técnicas o necesarias (no requieren consentimiento)</H3>
        <Table
          head={['Nombre', 'Titular', 'Tipo', 'Finalidad', 'Duración']}
          rows={[
            ['dkv-cookie-consent', 'Propia (localStorage)', 'Técnica', 'Recordar si has aceptado o rechazado las cookies, para no volver a mostrarte el aviso en cada visita.', 'Hasta que la borres'],
            ['dkv-attrib', 'Propia (sessionStorage)', 'Técnica', 'Recordar durante la sesión desde qué campaña o enlace llegaste, para poder atender mejor tu solicitud.', 'Sesión'],
            ['Cookies de infraestructura', 'Vercel', 'Técnica', 'Balanceo de carga, seguridad frente a ataques y correcto enrutado de las peticiones.', 'Sesión'],
          ]}
        />

        <H3>5.2. Cookies analíticas (requieren tu consentimiento)</H3>
        <Table
          head={['Nombre', 'Titular', 'Finalidad', 'Duración']}
          rows={[
            ['_ga', 'Google Analytics', 'Distinguir usuarios de forma estadística y calcular visitas, sesiones y campañas.', '2 años'],
            ['_ga_<ID>', 'Google Analytics', 'Mantener el estado de la sesión para la propiedad de medición.', '2 años'],
            ['_clck', 'Microsoft Clarity', 'Conservar un identificador para asociar las visitas del mismo usuario.', '1 año'],
            ['_clsk', 'Microsoft Clarity', 'Agrupar las páginas vistas de una misma sesión para generar mapas de calor y grabaciones anónimas.', '1 día'],
            ['CLID', 'Microsoft Clarity', 'Identificar la primera vez que Clarity registró al usuario en el sitio.', '1 año'],
            ['ANONCHK / MUID', 'Microsoft', 'Detectar fraude y medir el uso de forma agregada.', '10 min / 1 año'],
          ]}
        />
        <Nota>
          Las grabaciones de Microsoft Clarity son <b>anónimas</b>: la herramienta enmascara automáticamente el contenido
          que escribes en los formularios, de modo que <b>no se registran tus datos personales</b> (nombre, teléfono o
          correo).
        </Nota>

        <H3>5.3. Cookies publicitarias y de medición (requieren tu consentimiento)</H3>
        <Table
          head={['Nombre', 'Titular', 'Finalidad', 'Duración']}
          rows={[
            ['_gcl_au', 'Google Ads', 'Medir y atribuir las conversiones procedentes de nuestros anuncios.', '90 días'],
            ['_fbp', 'Meta (Facebook) Pixel', 'Medir la eficacia de la publicidad y atribuir conversiones a las campañas.', '90 días'],
            ['fr', 'Meta', 'Entrega de publicidad y medición, cuando resulte aplicable.', '90 días'],
          ]}
        />
        <P>
          Los nombres y plazos son los declarados por cada proveedor y <b>pueden variar</b> si estos modifican sus
          servicios. Puedes consultar el detalle siempre actualizado en sus políticas (apartado 8). Revisamos
          periódicamente esta relación para mantenerla al día.
        </P>
      </Seccion>

      <Seccion titulo="6. Consentimiento: cómo lo pedimos y cómo lo retiras" abierto>
        <H3>6.1. Cómo obtenemos tu consentimiento</H3>
        <P>
          La primera vez que entras te mostramos un aviso con información clara sobre el uso de cookies y dos opciones
          igual de accesibles: <b>«Aceptar cookies»</b> y <b>«Rechazar»</b>, presentadas al mismo nivel, tal y como exige
          la guía de la AEPD. Hasta que elijas:
        </P>
        <UL>
          <li><b>No se instala ninguna cookie analítica ni publicitaria.</b></li>
          <li>Solo funcionan las cookies técnicas estrictamente necesarias.</li>
          <li>Seguir navegando o desplazarte por la página <b>no se interpreta como aceptación</b>.</li>
        </UL>
        <P>
          Si rechazas, no cargamos Google Analytics, Google Ads, Meta Pixel ni Microsoft Clarity. Tu decisión se guarda
          para no molestarte en cada visita.
        </P>

        <H3>6.2. Cómo retirar o cambiar tu consentimiento</H3>
        <P>
          Puedes <b>cambiar o retirar tu consentimiento en cualquier momento</b>, con la misma facilidad con la que lo
          diste y sin que ello afecte a la licitud del tratamiento realizado previamente (art. 7.3 RGPD). Pulsa este botón
          y volverá a aparecer el aviso para que elijas de nuevo:
        </P>
        <BotonCookies />

        <H3>6.3. Gestión desde tu navegador</H3>
        <P>También puedes configurar, bloquear o eliminar las cookies ya instaladas desde los ajustes de tu navegador:</P>
        <UL>
          <li><A href="https://support.google.com/chrome/answer/95647">Google Chrome</A></li>
          <li><A href="https://support.apple.com/es-es/guide/safari/sfri11471/mac">Safari</A></li>
          <li><A href="https://support.mozilla.org/es/kb/Borrar%20cookies">Mozilla Firefox</A></li>
          <li><A href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09">Microsoft Edge</A></li>
          <li><A href="https://help.opera.com/en/latest/web-preferences/">Opera</A></li>
        </UL>
        <P>
          Además, puedes inhabilitar específicamente Google Analytics instalando el{' '}
          <A href="https://tools.google.com/dlpage/gaoptout">complemento de inhabilitación de Google</A>, y desactivar
          Microsoft Clarity mediante la <A href="https://choice.microsoft.com/es-ES/opt-out">página de exclusión de Microsoft</A>.
        </P>
        <Nota>
          Si bloqueas <b>todas</b> las cookies desde el navegador, algunas funciones del sitio podrían no comportarse
          correctamente, como recordar tu elección sobre cookies.
        </Nota>
      </Seccion>

      <Seccion titulo="7. Datos personales obtenidos mediante cookies">
        <P>
          Las cookies analíticas y publicitarias pueden tratar datos como tu <b>dirección IP</b> (que Google Analytics
          anonimiza), identificadores de dispositivo, páginas visitadas, tiempo de permanencia y origen de la visita.
        </P>
        <P>
          La base legal de este tratamiento es <b>tu consentimiento</b> (art. 6.1.a RGPD), que otorgas al pulsar «Aceptar
          cookies». Estos datos se conservan durante la duración indicada en cada cookie y se tratan conforme a nuestra{' '}
          <a href="/dkv/privacidad" style={link}>Política de Privacidad</a>, donde también se detallan tus derechos de
          acceso, rectificación, supresión, limitación, portabilidad y oposición.
        </P>
      </Seccion>

      <Seccion titulo="8. Cookies de terceros y transferencias internacionales">
        <P>
          Google, Meta y Microsoft tratan los datos recogidos mediante sus cookies como <b>responsables independientes</b>,
          conforme a sus propias políticas. Pueden transferir datos <b>fuera del Espacio Económico Europeo</b>,
          principalmente a Estados Unidos, amparándose en el <b>Marco de Privacidad de Datos UE-EE. UU.</b> (decisión de
          adecuación de la Comisión Europea de 10 de julio de 2023) o en <b>Cláusulas Contractuales Tipo</b>.
        </P>
        <Table
          head={['Proveedor', 'Entidad responsable', 'Política de privacidad']}
          rows={[
            ['Google Analytics / Google Ads', 'Google Ireland Ltd.', <A key="g" href="https://policies.google.com/privacy">policies.google.com/privacy</A>],
            ['Meta Pixel', 'Meta Platforms Ireland Ltd.', <A key="m" href="https://www.facebook.com/privacy/policy">facebook.com/privacy/policy</A>],
            ['Microsoft Clarity', 'Microsoft Ireland Operations Ltd.', <A key="ms" href="https://privacy.microsoft.com/es-es/privacystatement">privacy.microsoft.com</A>],
            ['Alojamiento web', 'Vercel Inc.', <A key="v" href="https://vercel.com/legal/privacy-policy">vercel.com/legal/privacy-policy</A>],
          ]}
        />
      </Seccion>

      <Seccion titulo="9. Actualizaciones de esta política">
        <P>
          Podemos modificar esta política cuando cambien las cookies utilizadas, los proveedores contratados o la
          normativa aplicable. La versión vigente es siempre la publicada en esta página, con su fecha de última
          actualización indicada al inicio. Te recomendamos revisarla periódicamente.
        </P>
      </Seccion>

      <Seccion titulo="10. Contacto">
        <P>
          Si tienes cualquier duda sobre esta política, escríbenos a{' '}
          <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>. También puedes
          presentar una reclamación ante la <A href="https://www.aepd.es">Agencia Española de Protección de Datos</A> si
          consideras que no hemos atendido adecuadamente tu solicitud.
        </P>
      </Seccion>
    </LegalShell>
  )
}
