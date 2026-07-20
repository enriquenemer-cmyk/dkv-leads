import type { Metadata } from 'next'
import LegalShell, { H2, P, UL, Table } from '@/components/LegalShell'
import BotonCookies from '@/components/BotonCookies'
import { TITULAR } from '../legal-data'

export const metadata: Metadata = {
  title: 'Política de Cookies · DKV Seguros',
  description: 'Qué cookies usamos, con qué finalidad, cuánto duran y cómo puedes aceptarlas, rechazarlas o retirar tu consentimiento.',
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
      intro="Usamos cookies para que la web funcione y, solo con tu permiso, para entender cómo se usa y medir nuestra publicidad. Puedes aceptarlas o rechazarlas libremente, y cambiar de opinión cuando quieras."
    >
      <H2>1. ¿Qué son las cookies?</H2>
      <P>
        Las cookies son pequeños archivos que se descargan en tu dispositivo al visitar una web. Permiten recordar
        información sobre tu navegación. Junto a ellas, usamos tecnologías equivalentes como el <b>almacenamiento local</b>
        (localStorage) del navegador, a las que se aplica esta misma política.
      </P>

      <H2>2. ¿Quién usa las cookies de esta web?</H2>
      <P>
        El responsable es <b>{TITULAR.nombre}</b> (NIF {TITULAR.nif}). Además de nuestras propias cookies técnicas,
        usamos cookies de terceros (Google, Meta y Microsoft) que solo se activan si das tu consentimiento.
      </P>

      <H2>3. Cookies que utilizamos</H2>

      <P><b>a) Cookies técnicas o necesarias</b> — imprescindibles para que el sitio funcione. No requieren tu consentimiento.</P>
      <Table
        head={['Nombre', 'Titular', 'Finalidad', 'Duración']}
        rows={[
          ['dkv-cookie-consent', 'Propia (localStorage)', 'Recordar si has aceptado o rechazado las cookies para no volver a preguntarte.', 'Hasta que la borres'],
          ['Cookies de sesión del alojamiento', 'Vercel', 'Balanceo de carga, seguridad y correcto funcionamiento del sitio.', 'Sesión'],
        ]}
      />

      <P><b>b) Cookies analíticas</b> — nos ayudan a entender cómo se usa la web para mejorarla. <b>Solo se activan si las aceptas.</b></P>
      <Table
        head={['Nombre', 'Titular', 'Finalidad', 'Duración']}
        rows={[
          ['_ga, _ga_*', 'Google Analytics', 'Distinguir usuarios de forma estadística y medir visitas y comportamiento en la web.', '2 años'],
          ['_clck', 'Microsoft Clarity', 'Conservar un identificador para asociar las visitas del mismo usuario.', '1 año'],
          ['_clsk', 'Microsoft Clarity', 'Agrupar las páginas vistas de una misma sesión (mapas de calor y grabaciones anónimas).', '1 día'],
          ['CLID', 'Microsoft Clarity', 'Identificar la primera vez que Clarity vio al usuario.', '1 año'],
        ]}
      />

      <P><b>c) Cookies publicitarias y de medición</b> — permiten medir la eficacia de nuestras campañas. <b>Solo se activan si las aceptas.</b></P>
      <Table
        head={['Nombre', 'Titular', 'Finalidad', 'Duración']}
        rows={[
          ['_gcl_au', 'Google Ads', 'Medir las conversiones procedentes de nuestros anuncios.', '90 días'],
          ['_fbp', 'Meta (Facebook) Pixel', 'Medir la eficacia de la publicidad y atribuir conversiones.', '90 días'],
        ]}
      />
      <P>
        Los plazos son orientativos y los fija cada proveedor, que puede modificarlos. Puedes consultar el detalle
        actualizado en sus propias políticas (enlaces en el apartado 6).
      </P>

      <H2>4. Cómo aceptar, rechazar o retirar tu consentimiento</H2>
      <P>
        Al entrar por primera vez te mostramos un aviso donde puedes <b>aceptar</b> o <b>rechazar</b> las cookies no
        necesarias, con la misma facilidad en ambos casos. Si las rechazas, <b>no cargamos ninguna cookie analítica ni
        publicitaria</b>.
      </P>
      <P>
        Puedes <b>cambiar o retirar tu consentimiento en cualquier momento</b>, sin que ello afecte a la licitud del
        tratamiento previo. Pulsa aquí y volverá a aparecerte el aviso para elegir de nuevo:
      </P>
      <BotonCookies />

      <H2>5. Cómo gestionarlas desde tu navegador</H2>
      <P>También puedes configurar, bloquear o eliminar las cookies desde los ajustes de tu navegador:</P>
      <UL>
        <li><A href="https://support.google.com/chrome/answer/95647">Google Chrome</A></li>
        <li><A href="https://support.apple.com/es-es/guide/safari/sfri11471/mac">Safari</A></li>
        <li><A href="https://support.mozilla.org/es/kb/Borrar%20cookies">Mozilla Firefox</A></li>
        <li><A href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09">Microsoft Edge</A></li>
      </UL>
      <P>
        Ten en cuenta que si bloqueas todas las cookies desde el navegador, algunas funciones del sitio podrían no
        comportarse correctamente.
      </P>

      <H2>6. Cookies de terceros y transferencias internacionales</H2>
      <P>
        Google, Meta y Microsoft tratan los datos recogidos mediante sus cookies como responsables propios y pueden
        transferirlos fuera del Espacio Económico Europeo, amparándose en el Marco de Privacidad de Datos UE-EE. UU.
        o en Cláusulas Contractuales Tipo. Consulta sus políticas:
      </P>
      <UL>
        <li><A href="https://policies.google.com/privacy">Política de privacidad de Google</A></li>
        <li><A href="https://www.facebook.com/privacy/policy">Política de privacidad de Meta</A></li>
        <li><A href="https://privacy.microsoft.com/es-es/privacystatement">Declaración de privacidad de Microsoft</A></li>
      </UL>

      <H2>7. Más información y contacto</H2>
      <P>
        Puedes consultar cómo tratamos tus datos en nuestra <a href="/dkv/privacidad" style={link}>Política de Privacidad</a>.
        Si tienes dudas sobre esta política, escríbenos a{' '}
        <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>. También puedes presentar
        una reclamación ante la <A href="https://www.aepd.es">Agencia Española de Protección de Datos</A>.
      </P>
    </LegalShell>
  )
}
