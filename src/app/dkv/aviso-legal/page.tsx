import type { Metadata } from 'next'
import LegalShell, { H2, H3, P, UL, Table, Nota } from '@/components/LegalShell'
import { TITULAR, shown } from '../legal-data'

export const metadata: Metadata = {
  title: 'Aviso Legal · DKV Seguros',
  description: 'Información legal del titular del sitio, su condición de mediador de seguros y las condiciones de uso, conforme a la LSSI-CE y al RDL 3/2020.',
  robots: { index: true, follow: true },
}

const link = { color: '#095751', fontWeight: 600 }
const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={link}>{children}</a>
)

export default function AvisoLegalPage() {
  return (
    <LegalShell
      title="Aviso Legal"
      intro="Información general sobre el titular de este sitio web, su condición de mediador de seguros y las condiciones que regulan el acceso y uso del portal, conforme a la Ley 34/2002 (LSSI-CE) y al Real Decreto-ley 3/2020 de distribución de seguros."
    >
      <Nota>
        <b>Importante:</b> este sitio pertenece a un <b>agente de seguros</b>, no a la entidad aseguradora. La
        contratación de cualquier póliza se formaliza directamente con la aseguradora conforme a sus propias
        condiciones.
      </Nota>

      {/* ─────────────────────────────────────────── */}
      <H2>1. Datos identificativos del titular</H2>
      <P>
        En cumplimiento del deber de información del <b>art. 10 de la LSSI-CE</b>, se hacen constar los siguientes
        datos:
      </P>
      <Table
        head={['Concepto', 'Dato']}
        rows={[
          ['Denominación social', shown(TITULAR.nombre)],
          ['NIF', shown(TITULAR.nif)],
          ['Domicilio social', shown(TITULAR.domicilio)],
          ['Datos registrales', shown(TITULAR.registroMercantil)],
          ['Correo electrónico', <a key="e" href={`mailto:${TITULAR.email}`} style={link}>{TITULAR.email}</a>],
          ['Teléfono', TITULAR.telefono],
          ['Nombre de dominio', TITULAR.dominio],
          ['Actividad', TITULAR.actividad],
        ]}
      />

      {/* ─────────────────────────────────────────── */}
      <H2>2. Condición de mediador de seguros</H2>
      <P>
        {shown(TITULAR.nombre)} actúa como <b>{TITULAR.tipoMediador}</b> de la entidad aseguradora{' '}
        <b>{TITULAR.aseguradora}</b>, e interviene en la distribución de seguros conforme al <b>Real Decreto-ley
        3/2020</b>, de 4 de febrero, de distribución de seguros y reaseguros privados.
      </P>

      <H3>2.1. Inscripción registral</H3>
      <UL>
        <li><b>Clave de inscripción en el registro de la DGSFP:</b> {shown(TITULAR.dgsfp)}</li>
        <li>
          <b>Registro público:</b> puedes comprobar nuestra inscripción en el registro administrativo especial de
          distribuidores de seguros de la Dirección General de Seguros y Fondos de Pensiones (
          <A href="https://www.dgsfp.mineco.es">www.dgsfp.mineco.es</A>).
        </li>
      </UL>

      <H3>2.2. Alcance del asesoramiento</H3>
      <P>
        Como <b>agente de seguros exclusivo</b>, ofrecemos información y asesoramiento sobre los productos de la entidad
        aseguradora indicada, y <b>no sobre la totalidad de los productos disponibles en el mercado</b>. El
        asesoramiento se presta sobre la base de un análisis de tus necesidades y exigencias, que quedarán reflejadas
        con carácter previo a la contratación.
      </P>

      <H3>2.3. Participaciones y vinculaciones</H3>
      <P>
        No ostentamos participación directa o indirecta superior al <b>10 %</b> en el capital social o en los derechos
        de voto de ninguna entidad aseguradora, ni ninguna entidad aseguradora o su empresa matriz ostenta tal
        participación en nuestro capital social o derechos de voto, salvo que se indique expresamente lo contrario.
      </P>

      <H3>2.4. Remuneración</H3>
      <P>
        Nuestra retribución consiste en las <b>comisiones</b> satisfechas por la entidad aseguradora, que están incluidas
        en la prima del seguro. <b>No percibimos honorarios adicionales del cliente</b> por el asesoramiento prestado.
        Puedes solicitarnos información sobre la naturaleza de la remuneración recibida en relación con tu contrato.
      </P>

      <H3>2.5. Garantías de responsabilidad y capacidad financiera</H3>
      <P>
        Como distribuidor de seguros, disponemos de la cobertura de responsabilidad civil profesional y de la capacidad
        financiera exigidas por el art. 135 del RDL 3/2020, en los términos y cuantías establecidos reglamentariamente.
      </P>

      {/* ─────────────────────────────────────────── */}
      <H2>3. Objeto y finalidad del sitio web</H2>
      <P>
        Este sitio tiene por finalidad la {TITULAR.actividad}, poniendo en contacto a las personas interesadas con un
        asesor que les informe sobre seguros de salud y les elabore un presupuesto sin compromiso.
      </P>
      <P>
        La información publicada tiene <b>carácter divulgativo y orientativo</b>. La contratación efectiva de cualquier
        póliza se formaliza directamente con la entidad aseguradora, conforme a sus condiciones generales, particulares
        y especiales, que <b>prevalecen</b> sobre cualquier información contenida en esta web.
      </P>

      {/* ─────────────────────────────────────────── */}
      <H2>4. Usuarios y condiciones de acceso</H2>
      <P>
        El acceso al sitio atribuye la condición de <b>usuario</b> e implica la aceptación plena de este Aviso Legal
        desde el momento del acceso. El usuario se compromete a:
      </P>
      <UL>
        <li>Hacer un <b>uso lícito, diligente y correcto</b> del sitio y de sus contenidos.</li>
        <li>Facilitar información <b>veraz, exacta y actualizada</b> en los formularios.</li>
        <li>No realizar actividades que puedan dañar, sobrecargar o deteriorar el sitio o impedir su normal uso.</li>
        <li>No intentar acceder a áreas restringidas ni a los sistemas informáticos del titular o de terceros.</li>
        <li>No introducir ni difundir virus, código malicioso o cualquier elemento susceptible de causar daños.</li>
        <li>No emplear los contenidos con fines comerciales no autorizados ni realizar extracciones masivas de datos.</li>
      </UL>
      <P>Ser mayor de edad es requisito para solicitar el asesoramiento a través de los formularios de este sitio.</P>

      {/* ─────────────────────────────────────────── */}
      <H2>5. Propiedad intelectual e industrial</H2>
      <H3>5.1. Marcas de terceros</H3>
      <P>
        «DKV» y demás marcas, logotipos, nombres comerciales y signos distintivos que aparecen en este sitio son
        <b> propiedad de sus respectivos titulares</b> ({TITULAR.aseguradora}) y se utilizan a título informativo en el
        marco de la actividad de mediación autorizada, sin que su uso implique cesión de derecho alguno sobre ellos ni
        vinculación distinta de la propia de la relación de agencia.
      </P>
      <H3>5.2. Contenidos propios</H3>
      <P>
        Los textos, el diseño gráfico, la estructura de navegación, el código fuente y demás elementos originales de
        este sitio son titularidad de {shown(TITULAR.nombre)} o cuenta con licencia para su uso, y están protegidos por
        la normativa de propiedad intelectual e industrial.
      </P>
      <P>
        Queda <b>prohibida</b> la reproducción, distribución, comunicación pública, transformación o cualquier otra
        forma de explotación, total o parcial, sin autorización expresa y por escrito del titular. El acceso al sitio no
        otorga al usuario ningún derecho de propiedad sobre sus contenidos.
      </P>

      {/* ─────────────────────────────────────────── */}
      <H2>6. Exención y limitación de responsabilidad</H2>
      <H3>6.1. Sobre los contenidos</H3>
      <P>
        El titular procura que la información publicada sea exacta y esté actualizada, pero <b>no garantiza la ausencia
        de errores</b> ni que los precios orientativos mostrados se correspondan con el precio final, que dependerá del
        perfil de cada persona y de la aceptación del riesgo por la aseguradora. Las coberturas, carencias, exclusiones
        y condiciones definitivas son exclusivamente las recogidas en la póliza emitida.
      </P>
      <H3>6.2. Sobre la disponibilidad técnica</H3>
      <P>
        El titular no se responsabiliza de las interrupciones, retrasos, errores o fallos del servicio derivados de
        causas ajenas a su control, ni de los daños producidos por virus o elementos lesivos en el dispositivo del
        usuario, siempre que haya adoptado las medidas de seguridad razonablemente exigibles.
      </P>
      <H3>6.3. Sobre los enlaces a terceros</H3>
      <P>
        Los enlaces a sitios de terceros se ofrecen a título informativo. El titular <b>no controla ni asume
        responsabilidad</b> sobre sus contenidos, servicios o políticas de privacidad. La existencia de un enlace no
        implica recomendación ni relación alguna con el sitio enlazado.
      </P>

      {/* ─────────────────────────────────────────── */}
      <H2>7. Protección de datos y cookies</H2>
      <P>
        El tratamiento de los datos personales se rige por nuestra{' '}
        <a href="/dkv/privacidad" style={link}>Política de Privacidad</a>, y el uso de cookies y tecnologías similares
        por nuestra <a href="/dkv/cookies" style={link}>Política de Cookies</a>, que forman parte integrante de este
        Aviso Legal.
      </P>

      {/* ─────────────────────────────────────────── */}
      <H2>8. Atención al cliente y resolución de conflictos</H2>
      <H3>8.1. Quejas y reclamaciones</H3>
      <P>
        Puedes dirigir cualquier queja o reclamación a{' '}
        <a href={`mailto:${TITULAR.email}`} style={link}>{TITULAR.email}</a> o por correo postal a nuestro domicilio
        social. Nos comprometemos a resolverla en el plazo máximo de <b>un mes</b>.
      </P>
      <H3>8.2. Instancias externas</H3>
      <UL>
        <li>
          <b>Servicio de Reclamaciones de la DGSFP:</b> si no obtienes respuesta satisfactoria en el plazo de un mes,
          puedes acudir al Servicio de Reclamaciones de la Dirección General de Seguros y Fondos de Pensiones (
          <A href="https://www.dgsfp.mineco.es">www.dgsfp.mineco.es</A>).
        </li>
        <li>
          <b>Plataforma europea de resolución de litigios en línea:</b> si eres consumidor, la Comisión Europea pone a
          tu disposición la plataforma ODR (<A href="https://ec.europa.eu/consumers/odr">ec.europa.eu/consumers/odr</A>).
        </li>
        <li>
          <b>Protección de datos:</b> para cuestiones relativas a tus datos personales, la autoridad competente es la
          Agencia Española de Protección de Datos (<A href="https://www.aepd.es">www.aepd.es</A>).
        </li>
      </UL>

      {/* ─────────────────────────────────────────── */}
      <H2>9. Modificación del aviso legal y del sitio</H2>
      <P>
        El titular se reserva el derecho a <b>modificar en cualquier momento</b> y sin previo aviso el presente Aviso
        Legal, así como la presentación, configuración y contenidos del sitio, e incluso a suspender temporal o
        definitivamente su prestación. La versión vigente es siempre la publicada en esta página, con su fecha de última
        actualización indicada al inicio.
      </P>

      {/* ─────────────────────────────────────────── */}
      <H2>10. Nulidad parcial</H2>
      <P>
        Si cualquier cláusula de este Aviso Legal fuera declarada nula o ineficaz, total o parcialmente, por una
        autoridad competente, dicha nulidad <b>no afectará a la validez del resto</b> de las cláusulas, que mantendrán
        su plena eficacia.
      </P>

      {/* ─────────────────────────────────────────── */}
      <H2>11. Legislación aplicable y jurisdicción</H2>
      <P>
        Las presentes condiciones se rigen por la <b>legislación española</b>. Para la resolución de cualquier
        controversia derivada del acceso o uso de este sitio, las partes se someten a los juzgados y tribunales que
        legalmente correspondan conforme a la normativa aplicable, respetando en todo caso el fuero que la normativa de
        consumidores y usuarios reconoce al consumidor.
      </P>
    </LegalShell>
  )
}
