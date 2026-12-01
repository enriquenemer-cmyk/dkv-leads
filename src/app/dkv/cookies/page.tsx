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
        <b>Resumen rápido:</b> si rechazas las cookies, la web funciona exactamente igual. Solo dejaremos de medir
        estadísticas anónimas. Ninguna cookie no necesaria se instala sin tu permiso previo.
      </Nota>

      <Seccion titulo="1. Marco normativo">
        <P>
          El uso de cookies en España está regulado por una combinación de normativa europea y española, además de los
          criterios interpretativos de la autoridad de control:
        </P>
        <Table
          head={['Norma o criterio', 'Referencia', 'Qué establece']}
          rows={[
            ['LSSI-CE', 'Ley 34/2002, art. 22.2', 'Exige consentimiento informado previo para instalar cookies que no sean estrictamente necesarias.'],
            ['RGPD', 'Reglamento (UE) 2016/679', 'Regula el tratamiento de los datos personales obtenidos mediante cookies y define cómo debe ser un consentimiento válido (art. 4.11 y 7).'],
            ['LOPDGDD', 'Ley Orgánica 3/2018', 'Adapta el RGPD al ordenamiento español.'],
            ['Guía de cookies de la AEPD', 'Versión vigente (actualizada en 2023)', 'Establece los criterios prácticos: botón de rechazo al mismo nivel que el de aceptar, prohibición de los muros de cookies abusivos y de considerar el scroll como aceptación.'],
            ['Directrices 05/2020 del CEPD', 'Comité Europeo de Protección de Datos', 'Aclara que seguir navegando no constituye consentimiento válido.'],
          ]}
        />
      </Seccion>

      <Seccion titulo="2. Glosario: entiende los términos">
        <Table
          head={['Término', 'Qué significa']}
          rows={[
            ['Cookie', 'Pequeño archivo de texto que una web guarda en tu dispositivo para recordar información entre visitas.'],
            ['localStorage', 'Almacenamiento del navegador similar a las cookies, pero que no se envía al servidor en cada petición. Persiste hasta que se borra.'],
            ['sessionStorage', 'Igual que el anterior, pero se borra automáticamente al cerrar la pestaña.'],
            ['Cookie propia (first-party)', 'La instala el dominio que estás visitando. En este caso, ergopymes.com.'],
            ['Cookie de tercero (third-party)', 'La instala un dominio distinto al que visitas (Google, Meta, Microsoft).'],
            ['Cookie de sesión', 'Se elimina automáticamente al cerrar el navegador.'],
            ['Cookie persistente', 'Permanece en el dispositivo durante un plazo determinado, incluso tras cerrar el navegador.'],
            ['Píxel de seguimiento', 'Imagen invisible o fragmento de código que permite registrar que has visitado una página. Funciona de forma similar a una cookie.'],
            ['Identificador de dispositivo', 'Código aleatorio que distingue tu navegador de otros, sin revelar tu identidad.'],
            ['Mapa de calor', 'Representación visual de las zonas de una página donde más se hace clic o se pasa el ratón, generada de forma agregada y anónima.'],
            ['Conversión', 'Acción que consideramos un objetivo cumplido, como enviar el formulario de presupuesto.'],
          ]}
        />
      </Seccion>

      <Seccion titulo="3. ¿Qué son las cookies y para qué sirven?">
        <P>
          Las cookies son pequeños archivos de texto que se descargan en tu dispositivo (ordenador, móvil o tableta) al
          visitar determinadas páginas web. Permiten al sitio almacenar y recuperar información sobre tu navegación:
          recordar tus preferencias, mantener la sesión iniciada o elaborar estadísticas de uso.
        </P>
        <P>
          Junto a las cookies propiamente dichas, esta política se aplica igualmente a <b>tecnologías equivalentes</b> de
          almacenamiento y recuperación de datos en el dispositivo, como el <b>almacenamiento local</b> (localStorage y
          sessionStorage), los <b>píxeles de seguimiento</b> y las <b>etiquetas de medición</b>. La normativa las trata
          exactamente igual.
        </P>
        <P>
          Una cookie <b>no puede</b> leer datos de tu disco duro, ni acceder a tus contraseñas, ni transmitir virus, ni
          identificarte por tu nombre salvo que tú nos lo hayas facilitado previamente.
        </P>
      </Seccion>

      <Seccion titulo="4. Titular responsable">
        <Table
          head={['Concepto', 'Dato']}
          rows={[
            ['Responsable de las cookies propias', shown(TITULAR.nombre)],
            ['NIF', shown(TITULAR.nif)],
            ['Domicilio', shown(TITULAR.domicilio)],
            ['Dominio afectado', TITULAR.dominio],
            ['Contacto para cookies y privacidad', <a key="e" href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>],
          ]}
        />
        <P>
          Las cookies de terceros son instaladas y gestionadas por sus respectivos proveedores, que actúan como
          responsables independientes conforme a sus propias políticas (apartado 10).
        </P>
      </Seccion>

      <Seccion titulo="5. Tipos de cookies">
        <P>Las cookies se clasifican según tres criterios. Estas son las categorías que utilizamos:</P>

        <H3>5.1. Según quién las gestiona</H3>
        <UL>
          <li><b>Propias:</b> enviadas desde nuestro propio dominio y gestionadas por nosotros.</li>
          <li><b>De terceros:</b> enviadas desde un dominio ajeno (Google, Meta, Microsoft) y gestionadas por ellos.</li>
        </UL>

        <H3>5.2. Según cuánto duran</H3>
        <UL>
          <li><b>De sesión:</b> se eliminan al cerrar el navegador.</li>
          <li><b>Persistentes:</b> permanecen durante el plazo indicado en cada tabla, salvo que las borres antes.</li>
        </UL>

        <H3>5.3. Según su finalidad</H3>
        <UL>
          <li><b>Técnicas o necesarias:</b> imprescindibles para que la web funcione. <b>Exentas de consentimiento</b> conforme al art. 22.2 LSSI.</li>
          <li><b>Analíticas o de medición:</b> permiten cuantificar y analizar el uso del sitio para mejorarlo. <b>Requieren tu consentimiento.</b></li>
          <li><b>Publicitarias y de medición de campañas:</b> permiten medir la eficacia de nuestros anuncios y atribuir conversiones. <b>Requieren tu consentimiento.</b></li>
        </UL>

        <H3>5.4. Categorías que NO utilizamos</H3>
        <P>Dejamos constancia expresa de lo que esta web <b>no</b> hace:</P>
        <UL>
          <li><b>No</b> usamos cookies de personalización de contenidos según tu perfil.</li>
          <li><b>No</b> hacemos publicidad comportamental que elabore perfiles detallados de tus hábitos de navegación.</li>
          <li><b>No</b> compartimos identificadores con redes de intercambio publicitario ni con «brokers de datos».</li>
          <li><b>No</b> usamos técnicas de rastreo encubierto como el <i>fingerprinting</i> de dispositivo.</li>
          <li><b>No</b> instalamos cookies antes de que des tu consentimiento.</li>
        </UL>
      </Seccion>

      <Seccion titulo="6. Relación detallada de cookies">
        <H3>6.1. Cookies técnicas o necesarias (no requieren consentimiento)</H3>
        <Table
          head={['Nombre', 'Titular', 'Finalidad', 'Duración']}
          rows={[
            ['dkv-cookie-consent', 'Propia (localStorage)', 'Recordar si has aceptado o rechazado las cookies, para no volver a mostrarte el aviso en cada visita.', 'Hasta que la borres'],
            ['dkv-attrib', 'Propia (sessionStorage)', 'Recordar durante la sesión desde qué campaña o enlace llegaste, para poder atender mejor tu solicitud.', 'Sesión'],
            ['dkvTestsLead', 'Propia (localStorage)', 'En los tests de salud: recordar que ya te has registrado (tu nombre y, si pediste recibir tus resultados por email, tu correo y su código de verificación) para no pedirte los datos en cada test.', 'Hasta que la borres'],
            ['dkvTestsHechos', 'Propia (localStorage)', 'En los tests de salud: recordar qué tests has hecho para marcarlos como «Hecho».', 'Hasta que la borres'],
            ['Cookies de infraestructura', 'Vercel Inc.', 'Balanceo de carga, seguridad frente a ataques y correcto enrutado de las peticiones.', 'Sesión'],
          ]}
        />
        <Nota>
          Estas cookies <b>no pueden desactivarse</b> desde el aviso, porque sin ellas el sitio no funcionaría
          correctamente. La normativa las exime de consentimiento precisamente por eso. Aun así, puedes bloquearlas desde
          tu navegador (apartado 8.3).
        </Nota>

        <H3>6.2. Cookies analíticas (requieren tu consentimiento)</H3>
        <Table
          head={['Nombre', 'Titular', 'Finalidad', 'Duración']}
          rows={[
            ['_ga', 'Google Analytics', 'Distinguir usuarios de forma estadística y calcular visitas, sesiones y campañas.', '2 años'],
            ['_ga_<ID>', 'Google Analytics', 'Mantener el estado de la sesión para la propiedad de medición.', '2 años'],
            ['_clck', 'Microsoft Clarity', 'Conservar un identificador para asociar las visitas del mismo usuario.', '1 año'],
            ['_clsk', 'Microsoft Clarity', 'Agrupar las páginas vistas de una misma sesión para generar mapas de calor y grabaciones anónimas.', '1 día'],
            ['CLID', 'Microsoft Clarity', 'Identificar la primera vez que Clarity registró al usuario en el sitio.', '1 año'],
            ['ANONCHK', 'Microsoft', 'Verificar si es necesario aplicar medición anónima.', '10 minutos'],
            ['MUID', 'Microsoft', 'Identificar navegadores únicos y detectar fraude.', '1 año'],
            ['SM', 'Microsoft', 'Sincronizar el identificador entre dominios de Microsoft.', 'Sesión'],
          ]}
        />
        <Nota>
          Las grabaciones de Microsoft Clarity son <b>anónimas</b>: la herramienta <b>enmascara automáticamente</b> el
          contenido que escribes en los formularios, de modo que <b>no se registran tus datos personales</b> (nombre,
          teléfono o correo). Solo vemos los movimientos y clics de forma agregada.
        </Nota>

        <H3>6.3. Cookies publicitarias y de medición (requieren tu consentimiento)</H3>
        <Table
          head={['Nombre', 'Titular', 'Finalidad', 'Duración']}
          rows={[
            ['_gcl_au', 'Google Ads', 'Medir y atribuir las conversiones procedentes de nuestros anuncios.', '90 días'],
            ['_gcl_aw', 'Google Ads', 'Registrar la llegada desde un anuncio concreto para atribuir la conversión.', '90 días'],
            ['_fbp', 'Meta (Facebook) Pixel', 'Medir la eficacia de la publicidad y atribuir conversiones a las campañas.', '90 días'],
            ['fr', 'Meta', 'Entrega de publicidad y medición, cuando resulte aplicable.', '90 días'],
          ]}
        />
        <P>
          Los nombres y plazos son los declarados por cada proveedor y <b>pueden variar</b> si estos modifican sus
          servicios. Consulta el detalle siempre actualizado en sus políticas (apartado 10). Revisamos periódicamente
          esta relación para mantenerla al día.
        </P>
      </Seccion>

      <Seccion titulo="7. Qué ocurre exactamente si rechazas">
        <P>
          Para que decidas con información completa, esto es lo que cambia según tu elección:
        </P>
        <Table
          head={['Aspecto', 'Si ACEPTAS', 'Si RECHAZAS']}
          rows={[
            ['Navegar por la web', 'Funciona normal', 'Funciona exactamente igual'],
            ['Enviar el formulario de presupuesto', 'Funciona', 'Funciona igual'],
            ['Usar el asistente virtual (chat)', 'Funciona', 'Funciona igual'],
            ['Contactar por teléfono o WhatsApp', 'Funciona', 'Funciona igual'],
            ['Google Analytics', 'Se carga', 'No se carga'],
            ['Microsoft Clarity (mapas de calor)', 'Se carga', 'No se carga'],
            ['Google Ads y Meta Pixel', 'Se cargan', 'No se cargan'],
            ['Publicidad que veas en otras webs', 'No cambia (no hacemos remarketing personalizado)', 'No cambia'],
          ]}
        />
        <Nota>
          <b>No usamos «muros de cookies»:</b> rechazar no te impide acceder a ningún contenido ni servicio de esta web.
          La AEPD considera abusivo condicionar el acceso a la aceptación cuando existe alternativa, y nosotros no lo
          hacemos.
        </Nota>
      </Seccion>

      <Seccion titulo="8. Consentimiento: cómo lo pedimos y cómo lo retiras">
        <H3>8.1. Cómo obtenemos tu consentimiento</H3>
        <P>
          La primera vez que entras te mostramos un aviso con información clara sobre el uso de cookies y dos opciones
          igual de accesibles: <b>«Aceptar cookies»</b> y <b>«Rechazar»</b>, presentadas al mismo nivel visual, tal y
          como exige la guía de la AEPD. Hasta que elijas:
        </P>
        <UL>
          <li><b>No se instala ninguna cookie analítica ni publicitaria.</b> El bloqueo es técnico y real: los scripts ni siquiera se descargan.</li>
          <li>Solo funcionan las cookies técnicas estrictamente necesarias.</li>
          <li>Seguir navegando o desplazarte por la página <b>no se interpreta como aceptación</b>.</li>
          <li>Cerrar el aviso sin elegir <b>tampoco</b> equivale a aceptar.</li>
        </UL>
        <P>
          Si rechazas, no cargamos Google Analytics, Google Ads, Meta Pixel ni Microsoft Clarity. Tu decisión se guarda
          en tu propio navegador para no molestarte en cada visita.
        </P>

        <H3>8.2. Cómo retirar o cambiar tu consentimiento</H3>
        <P>
          Puedes <b>cambiar o retirar tu consentimiento en cualquier momento</b>, con la misma facilidad con la que lo
          diste y sin que ello afecte a la licitud del tratamiento realizado previamente (art. 7.3 RGPD). Pulsa este
          botón y volverá a aparecer el aviso para que elijas de nuevo:
        </P>
        <BotonCookies />

        <H3>8.3. Gestión desde tu navegador</H3>
        <P>También puedes configurar, bloquear o eliminar las cookies ya instaladas desde los ajustes de tu navegador:</P>
        <UL>
          <li><A href="https://support.google.com/chrome/answer/95647">Google Chrome</A></li>
          <li><A href="https://support.apple.com/es-es/guide/safari/sfri11471/mac">Safari</A></li>
          <li><A href="https://support.mozilla.org/es/kb/Borrar%20cookies">Mozilla Firefox</A></li>
          <li><A href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09">Microsoft Edge</A></li>
          <li><A href="https://help.opera.com/en/latest/web-preferences/">Opera</A></li>
        </UL>
        <P>
          La mayoría de navegadores permiten además la <b>navegación privada</b> o de incógnito, que elimina todas las
          cookies al cerrar la ventana.
        </P>

        <H3>8.4. Herramientas de exclusión de cada proveedor</H3>
        <Table
          head={['Servicio', 'Cómo excluirte']}
          rows={[
            ['Google Analytics', <A key="ga" href="https://tools.google.com/dlpage/gaoptout">Complemento de inhabilitación para navegadores</A>],
            ['Google Ads', <A key="gads" href="https://adssettings.google.com">Configuración de anuncios de Google</A>],
            ['Microsoft Clarity', <A key="cl" href="https://choice.microsoft.com/es-ES/opt-out">Página de exclusión de Microsoft</A>],
            ['Meta / Facebook', <A key="fb" href="https://www.facebook.com/settings?tab=ads">Preferencias de anuncios de Meta</A>],
            ['Publicidad en general (sector)', <A key="yoa" href="https://www.youronlinechoices.com/es/">Your Online Choices</A>],
          ]}
        />
        <Nota>
          Si bloqueas <b>todas</b> las cookies desde el navegador, algunas funciones podrían no comportarse
          correctamente, como recordar tu elección sobre cookies (volvería a aparecerte el aviso en cada visita).
        </Nota>
      </Seccion>

      <Seccion titulo="9. Datos personales obtenidos mediante cookies">
        <P>
          Las cookies analíticas y publicitarias pueden tratar los siguientes datos, siempre <b>previo consentimiento</b>:
        </P>
        <Table
          head={['Dato', 'Uso', 'Observaciones']}
          rows={[
            ['Dirección IP', 'Determinar el país o región de procedencia de forma aproximada.', 'Google Analytics está configurado con anonimización de IP.'],
            ['Identificador de cookie', 'Distinguir visitas del mismo navegador.', 'Es un código aleatorio: no revela tu identidad.'],
            ['Páginas visitadas y tiempo', 'Saber qué contenidos interesan más.', 'Se analiza de forma agregada.'],
            ['Dispositivo y navegador', 'Adaptar y mejorar la web.', 'Datos técnicos genéricos.'],
            ['Origen de la visita', 'Saber qué anuncio o enlace te trajo.', 'Permite medir la eficacia de campañas.'],
            ['Clics y movimiento del ratón', 'Generar mapas de calor para mejorar el diseño.', 'Los formularios están enmascarados: no se registra lo que escribes.'],
          ]}
        />
        <P>
          La base legal es <b>tu consentimiento</b> (art. 6.1.a RGPD), que otorgas al pulsar «Aceptar cookies». Estos
          datos se conservan durante la duración indicada en cada cookie y se tratan conforme a nuestra{' '}
          <a href="/dkv/privacidad" style={link}>Política de Privacidad</a>, donde se detallan tus derechos de acceso,
          rectificación, supresión, limitación, portabilidad y oposición.
        </P>
      </Seccion>

      <Seccion titulo="10. Cookies de terceros y transferencias internacionales">
        <P>
          Google, Meta y Microsoft tratan los datos recogidos mediante sus cookies como <b>responsables independientes</b>,
          conforme a sus propias políticas. Pueden transferir datos <b>fuera del Espacio Económico Europeo</b>,
          principalmente a Estados Unidos, amparándose en el <b>Marco de Privacidad de Datos UE-EE. UU.</b> (Decisión de
          Ejecución (UE) 2023/1795, de 10 de julio de 2023) o en <b>Cláusulas Contractuales Tipo</b> (Decisión (UE)
          2021/914).
        </P>
        <Table
          head={['Proveedor', 'Entidad responsable', 'Política de privacidad']}
          rows={[
            ['Google Analytics / Google Ads', 'Google Ireland Ltd. (Gordon House, Barrow Street, Dublín 4, Irlanda)', <A key="g" href="https://policies.google.com/privacy">policies.google.com/privacy</A>],
            ['Meta Pixel', 'Meta Platforms Ireland Ltd. (Merrion Road, Dublín 4, Irlanda)', <A key="m" href="https://www.facebook.com/privacy/policy">facebook.com/privacy/policy</A>],
            ['Microsoft Clarity', 'Microsoft Ireland Operations Ltd. (One Microsoft Place, Dublín 18, Irlanda)', <A key="ms" href="https://privacy.microsoft.com/es-es/privacystatement">privacy.microsoft.com</A>],
            ['Alojamiento web', 'Vercel Inc. (San Francisco, California, EE. UU.)', <A key="v" href="https://vercel.com/legal/privacy-policy">vercel.com/legal/privacy-policy</A>],
          ]}
        />
        <P>
          Puedes verificar si un proveedor está adherido al Data Privacy Framework en el registro oficial del
          Departamento de Comercio de EE. UU.:{' '}
          <A href="https://www.dataprivacyframework.gov/list">dataprivacyframework.gov/list</A>.
        </P>
      </Seccion>

      <Seccion titulo="11. Preguntas frecuentes sobre cookies">
        <H3>Si rechazo, ¿podré usar la web igual?</H3>
        <P>Sí, exactamente igual. No usamos muros de cookies: todo el contenido y todos los formularios funcionan sin aceptar nada.</P>

        <H3>¿Las cookies pueden ver mis archivos o mis contraseñas?</H3>
        <P>No. Una cookie es un archivo de texto sin capacidad de ejecución. No puede leer tu disco duro, acceder a tus contraseñas ni transmitir virus.</P>

        <H3>¿Me vais a perseguir con anuncios por internet?</H3>
        <P>No hacemos remarketing personalizado. Las cookies publicitarias que usamos sirven para medir si nuestros anuncios funcionan, no para perseguirte con ellos.</P>

        <H3>¿Grabáis lo que escribo en el formulario?</H3>
        <P>No. La herramienta de mapas de calor enmascara automáticamente el contenido de los formularios, por lo que tu nombre, teléfono o correo nunca se registran en las grabaciones.</P>

        <H3>Acepté sin querer. ¿Cómo lo deshago?</H3>
        <P>Pulsa el botón «Cambiar o retirar mi consentimiento» del apartado 8.2 y elige de nuevo. Es inmediato.</P>

        <H3>¿Cuánto duran las cookies?</H3>
        <P>Depende de cada una: desde una sesión (se borran al cerrar el navegador) hasta un máximo de 2 años. El detalle exacto está en el apartado 6.</P>

        <H3>¿Por qué me vuelve a salir el aviso si ya elegí?</H3>
        <P>Porque tu decisión se guarda en tu navegador. Si borras los datos de navegación, cambias de navegador o usas modo incógnito, volveremos a preguntarte.</P>

        <H3>¿Usáis cookies para decidir mi precio del seguro?</H3>
        <P>No. El precio lo calcula un asesor según tu perfil (edad, provincia, cobertura), nunca en función de tu navegación.</P>
      </Seccion>

      <Seccion titulo="12. Actualizaciones de esta política">
        <P>
          Podemos modificar esta política cuando cambien las cookies utilizadas, los proveedores contratados o la
          normativa aplicable. La versión vigente es siempre la publicada en esta página, con su fecha de última
          actualización indicada al inicio.
        </P>
        <P>
          Si incorporásemos <b>nuevas cookies que requieran consentimiento</b>, volveríamos a solicitártelo antes de
          instalarlas. Te recomendamos revisar esta política periódicamente.
        </P>
      </Seccion>

      <Seccion titulo="13. Contacto y reclamaciones">
        <P>
          Si tienes cualquier duda sobre esta política, escríbenos a{' '}
          <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a> y te responderemos lo
          antes posible.
        </P>
        <P>
          También puedes presentar una reclamación ante la <b>Agencia Española de Protección de Datos</b> (C/ Jorge Juan
          6, 28001 Madrid · <A href="https://www.aepd.es">www.aepd.es</A> ·{' '}
          <A href="https://sedeagpd.gob.es">sedeagpd.gob.es</A>) si consideras que no hemos atendido adecuadamente tu
          solicitud. La reclamación es gratuita.
        </P>
      </Seccion>
    </LegalShell>
  )
}
