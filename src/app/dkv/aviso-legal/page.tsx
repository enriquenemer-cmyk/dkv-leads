import type { Metadata } from 'next'
import LegalShell, { Seccion, H3, P, UL, Table, Nota } from '@/components/LegalShell'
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
        condiciones generales y particulares.
      </Nota>

      <Seccion titulo="1. Marco normativo aplicable">
        <P>Este Aviso Legal se rige por las siguientes normas:</P>
        <Table
          head={['Norma', 'Denominación completa', 'Qué regula aquí']}
          rows={[
            ['LSSI-CE', 'Ley 34/2002, de 11 de julio, de servicios de la sociedad de la información y de comercio electrónico', 'La obligación de publicar los datos identificativos del titular (art. 10) y las comunicaciones comerciales (art. 21)'],
            ['RDL 3/2020', 'Real Decreto-ley 3/2020, de 4 de febrero, de distribución de seguros y reaseguros privados', 'Nuestra condición de agente de seguros y la información precontractual obligatoria'],
            ['TRLGDCU', 'Real Decreto Legislativo 1/2007, texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios', 'Los derechos que te asisten como consumidor'],
            ['LPI', 'Real Decreto Legislativo 1/1996, texto refundido de la Ley de Propiedad Intelectual', 'La protección de los contenidos de este sitio'],
            ['Ley de Marcas', 'Ley 17/2001, de 7 de diciembre, de Marcas', 'El uso de las marcas y signos distintivos que aparecen'],
            ['Ley 50/1980', 'Ley 50/1980, de 8 de octubre, de Contrato de Seguro', 'La relación contractual del seguro que se medie'],
          ]}
        />
      </Seccion>

      <Seccion titulo="2. Glosario: entiende los términos" >
        <Table
          head={['Término', 'Qué significa']}
          rows={[
            ['Distribuidor de seguros', 'Cualquier persona o entidad que realiza la actividad de distribución de seguros: mediadores, aseguradoras que venden directamente y distribuidores auxiliares.'],
            ['Agente de seguros exclusivo', 'Mediador que trabaja para UNA sola entidad aseguradora, con la que tiene firmado un contrato de agencia. Es nuestro caso.'],
            ['Corredor de seguros', 'Mediador independiente que trabaja con varias aseguradoras y ofrece un análisis objetivo del mercado. NO es nuestro caso.'],
            ['DGSFP', 'Dirección General de Seguros y Fondos de Pensiones. El organismo del Ministerio de Economía que supervisa el sector asegurador español.'],
            ['Tomador', 'La persona que contrata la póliza y paga la prima. Puede coincidir o no con el asegurado.'],
            ['Asegurado', 'La persona cuya salud queda cubierta por la póliza.'],
            ['Prima', 'El precio del seguro que paga el tomador.'],
            ['Carencia', 'Periodo inicial durante el cual determinadas coberturas todavía no están disponibles.'],
            ['Copago', 'Pequeña cantidad que abona el asegurado cada vez que utiliza un servicio médico, en las modalidades que lo incluyen.'],
            ['Cuadro médico', 'Relación de profesionales y centros concertados a los que puede acudir el asegurado.'],
            ['Condiciones generales', 'El clausulado común a todas las pólizas de un mismo producto.'],
            ['Condiciones particulares', 'El documento que recoge tus datos concretos: coberturas contratadas, prima y fechas.'],
          ]}
        />
      </Seccion>

      <Seccion titulo="3. Datos identificativos del titular" abierto>
        <P>
          En cumplimiento del deber de información general del <b>art. 10 de la LSSI-CE</b>, se hacen constar los
          siguientes datos:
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
            ['Horario de atención', 'Lunes a viernes, de 9:00 a 19:00 (hora peninsular española)'],
          ]}
        />
      </Seccion>

      <Seccion titulo="4. Condición de mediador de seguros" abierto>
        <P>
          {shown(TITULAR.nombre)} actúa como <b>{TITULAR.tipoMediador}</b> de la entidad aseguradora{' '}
          <b>{TITULAR.aseguradora}</b>, e interviene en la distribución de seguros conforme al <b>Real Decreto-ley
          3/2020</b>, de 4 de febrero, de distribución de seguros y reaseguros privados.
        </P>

        <H3>4.1. Inscripción registral</H3>
        <UL>
          <li><b>Clave de inscripción en el registro de la DGSFP:</b> {shown(TITULAR.dgsfp)}</li>
          <li>
            <b>Registro público:</b> puedes comprobar nuestra inscripción en el registro administrativo especial de
            distribuidores de seguros de la Dirección General de Seguros y Fondos de Pensiones (
            <A href="https://www.dgsfp.mineco.es">www.dgsfp.mineco.es</A>), que es de acceso público y gratuito.
          </li>
        </UL>

        <H3>4.2. Alcance del asesoramiento</H3>
        <P>
          Como <b>agente de seguros exclusivo</b>, ofrecemos información y asesoramiento sobre los productos de la
          entidad aseguradora indicada, y <b>no sobre la totalidad de los productos disponibles en el mercado</b>. Esto
          significa que:
        </P>
        <UL>
          <li><b>No</b> realizamos un análisis objetivo y personalizado de la oferta de todo el mercado, cosa que sí hace un corredor de seguros.</li>
          <li>El asesoramiento se presta <b>sobre la base de un análisis de tus necesidades y exigencias</b>, que quedarán reflejadas por escrito con carácter previo a la contratación.</li>
          <li>Antes de contratar recibirás el <b>documento de información sobre el producto de seguro (IPID)</b> y la información precontractual exigida por la normativa.</li>
        </UL>

        <H3>4.3. Participaciones y vinculaciones</H3>
        <P>
          Conforme al art. 173 del RDL 3/2020, informamos de que <b>no ostentamos participación directa o indirecta
          superior al 10 %</b> en el capital social o en los derechos de voto de ninguna entidad aseguradora, ni ninguna
          entidad aseguradora o su empresa matriz ostenta tal participación en nuestro capital social o derechos de voto,
          salvo que se indique expresamente lo contrario.
        </P>

        <H3>4.4. Remuneración</H3>
        <P>
          Nuestra retribución consiste en las <b>comisiones</b> satisfechas por la entidad aseguradora, que están
          incluidas en la prima del seguro. <b>No percibimos honorarios adicionales del cliente</b> por el asesoramiento
          prestado: el servicio de asesoramiento y cálculo de presupuesto es <b>gratuito y sin compromiso</b>.
        </P>
        <P>
          Puedes solicitarnos información sobre la naturaleza de la remuneración recibida en relación con tu contrato
          escribiendo a <a href={`mailto:${TITULAR.email}`} style={link}>{TITULAR.email}</a>.
        </P>

        <H3>4.5. Garantías de responsabilidad y capacidad financiera</H3>
        <P>
          Como distribuidor de seguros, disponemos de la cobertura de <b>responsabilidad civil profesional</b> y de la{' '}
          <b>capacidad financiera</b> exigidas por el art. 135 del RDL 3/2020, en los términos y cuantías establecidos
          reglamentariamente. En el caso de los agentes exclusivos, dicha responsabilidad es asumida por la entidad
          aseguradora para la que se media.
        </P>

        <H3>4.6. Formación y honorabilidad</H3>
        <P>
          El personal que participa en la distribución de seguros cumple los requisitos de <b>formación continua</b> (al
          menos 15 horas anuales) y de <b>honorabilidad comercial y profesional</b> exigidos por los arts. 133 y 134 del
          RDL 3/2020.
        </P>
      </Seccion>

      <Seccion titulo="5. Objeto y finalidad del sitio web">
        <P>
          Este sitio tiene por finalidad la {TITULAR.actividad}, poniendo en contacto a las personas interesadas con un
          asesor que les informe sobre seguros de salud y les elabore un presupuesto sin compromiso.
        </P>
        <P>
          La información publicada tiene <b>carácter divulgativo y orientativo</b>. La contratación efectiva de cualquier
          póliza se formaliza directamente con la entidad aseguradora, conforme a sus condiciones generales, particulares
          y especiales, que <b>prevalecen</b> sobre cualquier información contenida en esta web.
        </P>
        <Nota>
          <b>Sobre los precios mostrados:</b> las cantidades que aparecen como «desde X€/mes» son{' '}
          <b>orientativas y no vinculantes</b>. El precio real depende de la edad, la provincia, la modalidad elegida, el
          número de asegurados y la aceptación del riesgo por parte de la aseguradora.
        </Nota>
      </Seccion>

      <Seccion titulo="6. Usuarios y condiciones de acceso">
        <P>
          El acceso al sitio atribuye la condición de <b>usuario</b> e implica la aceptación plena de este Aviso Legal
          desde el momento del acceso. Si no estás de acuerdo con estas condiciones, abstente de utilizar el sitio.
        </P>

        <H3>6.1. Obligaciones del usuario</H3>
        <P>El usuario se compromete a:</P>
        <UL>
          <li>Hacer un <b>uso lícito, diligente y correcto</b> del sitio y de sus contenidos.</li>
          <li>Facilitar información <b>veraz, exacta y actualizada</b> en los formularios, y a mantenerla al día.</li>
          <li><b>Ser mayor de edad</b> y tener capacidad suficiente para solicitar el asesoramiento.</li>
          <li>No realizar actividades que puedan dañar, sobrecargar, deteriorar o impedir el normal funcionamiento del sitio.</li>
          <li>No intentar acceder a áreas restringidas ni a los sistemas informáticos del titular o de terceros.</li>
          <li>No introducir ni difundir virus, código malicioso o cualquier elemento susceptible de causar daños.</li>
          <li>No emplear los contenidos con fines comerciales no autorizados ni realizar extracciones masivas de datos (<i>scraping</i>).</li>
          <li>No suplantar la identidad de otras personas ni facilitar datos de terceros sin su autorización.</li>
          <li>No utilizar el asistente virtual para fines distintos de la consulta sobre seguros.</li>
        </UL>

        <H3>6.2. Consecuencias del incumplimiento</H3>
        <P>
          El titular podrá <b>denegar o retirar el acceso</b> al sitio, sin necesidad de preaviso, a los usuarios que
          incumplan estas condiciones, y ejercitar las acciones legales que correspondan por los daños causados.
        </P>
      </Seccion>

      <Seccion titulo="7. Propiedad intelectual e industrial">
        <H3>7.1. Marcas de terceros</H3>
        <P>
          «DKV» y demás marcas, logotipos, nombres comerciales y signos distintivos que aparecen en este sitio son{' '}
          <b>propiedad de sus respectivos titulares</b> ({TITULAR.aseguradora}) y se utilizan a título informativo en el
          marco de la <b>actividad de mediación autorizada</b>, al amparo del contrato de agencia suscrito.
        </P>
        <P>
          Su uso no implica cesión de derecho alguno sobre dichas marcas ni vinculación distinta de la propia de la
          relación de agencia, ni debe interpretarse como que este sitio sea la web corporativa oficial de la entidad
          aseguradora.
        </P>

        <H3>7.2. Contenidos propios</H3>
        <P>
          Los textos, el diseño gráfico, la selección y estructura de contenidos, la navegación, el código fuente y demás
          elementos originales de este sitio son titularidad de {shown(TITULAR.nombre)} o cuenta con licencia suficiente
          para su uso, y están protegidos por la <b>normativa de propiedad intelectual e industrial</b>.
        </P>
        <P>Queda <b>prohibida</b> sin autorización expresa y por escrito del titular:</P>
        <UL>
          <li>La reproducción, distribución o comunicación pública, total o parcial.</li>
          <li>La transformación o modificación de los contenidos.</li>
          <li>La extracción o reutilización sustancial del contenido del sitio.</li>
          <li>Su uso con fines comerciales o publicitarios.</li>
        </UL>
        <P>
          El acceso al sitio <b>no otorga</b> al usuario ningún derecho de propiedad sobre sus contenidos. Se autoriza
          únicamente la visualización y la descarga para uso personal y privado.
        </P>

        <H3>7.3. Enlaces hacia este sitio</H3>
        <P>
          Se permite enlazar a la página principal de este sitio siempre que se haga de forma leal, sin reproducir su
          contenido, sin crear marcos (<i>frames</i>) y sin sugerir una relación o aprobación inexistente. El titular
          podrá solicitar la retirada de cualquier enlace que no cumpla estas condiciones.
        </P>
      </Seccion>

      <Seccion titulo="8. Exención y limitación de responsabilidad">
        <H3>8.1. Sobre los contenidos</H3>
        <P>
          El titular procura que la información publicada sea exacta y esté actualizada, pero <b>no garantiza la
          ausencia de errores</b> ni que los precios orientativos mostrados se correspondan con el precio final. Las
          coberturas, carencias, exclusiones y condiciones definitivas son <b>exclusivamente</b> las recogidas en la
          póliza emitida por la aseguradora.
        </P>
        <P>
          Las respuestas del <b>asistente virtual</b> son orientativas, se generan automáticamente y pueden contener
          imprecisiones. No constituyen asesoramiento vinculante ni oferta contractual.
        </P>

        <H3>8.2. Sobre la disponibilidad técnica</H3>
        <P>
          El titular no se responsabiliza de las interrupciones, retrasos, errores o fallos del servicio derivados de
          causas ajenas a su control (fallos de la red, del proveedor de alojamiento, ataques informáticos o fuerza
          mayor), ni de los daños producidos por virus o elementos lesivos en el dispositivo del usuario, siempre que
          haya adoptado las medidas de seguridad razonablemente exigibles.
        </P>
        <P>
          El titular se reserva el derecho a <b>suspender temporalmente</b> el acceso por motivos de mantenimiento,
          actualización o mejora.
        </P>

        <H3>8.3. Sobre los enlaces a terceros</H3>
        <P>
          Los enlaces a sitios de terceros se ofrecen a título informativo. El titular <b>no controla ni asume
          responsabilidad</b> sobre sus contenidos, servicios, disponibilidad o políticas de privacidad. La existencia de
          un enlace no implica recomendación, patrocinio ni relación alguna con el sitio enlazado.
        </P>

        <H3>8.4. Límite general</H3>
        <P>
          En ningún caso se excluye o limita la responsabilidad del titular por <b>dolo o negligencia grave</b>, ni
          aquella que resulte inderogable conforme a la normativa de consumidores y usuarios.
        </P>
      </Seccion>

      <Seccion titulo="9. Protección de datos y cookies">
        <P>
          El tratamiento de los datos personales se rige por nuestra{' '}
          <a href="/dkv/privacidad" style={link}>Política de Privacidad</a>, y el uso de cookies y tecnologías similares
          por nuestra <a href="/dkv/cookies" style={link}>Política de Cookies</a>. Ambos documentos forman parte
          integrante de este Aviso Legal y se entienden aceptados con él.
        </P>
      </Seccion>

      <Seccion titulo="10. Atención al cliente y resolución de conflictos" abierto>
        <H3>10.1. Quejas y reclamaciones ante nosotros</H3>
        <P>
          Puedes dirigir cualquier queja o reclamación a{' '}
          <a href={`mailto:${TITULAR.email}`} style={link}>{TITULAR.email}</a> o por correo postal a nuestro domicilio
          social. Nos comprometemos a acusar recibo y a resolverla en el plazo máximo de <b>un mes</b>.
        </P>

        <H3>10.2. Servicio de Reclamaciones de la DGSFP</H3>
        <P>
          Si no obtienes respuesta satisfactoria en el plazo de un mes, puedes acudir al <b>Servicio de Reclamaciones de
          la Dirección General de Seguros y Fondos de Pensiones</b>:
        </P>
        <Table
          head={['Concepto', 'Dato']}
          rows={[
            ['Organismo', 'Servicio de Reclamaciones — DGSFP'],
            ['Dirección', 'Paseo de la Castellana, 44 — 28046 Madrid'],
            ['Web', <A key="d" href="https://www.dgsfp.mineco.es">www.dgsfp.mineco.es</A>],
            ['Requisito previo', 'Haber reclamado antes ante el distribuidor y que haya transcurrido un mes sin respuesta satisfactoria'],
            ['Coste', 'Gratuito'],
          ]}
        />

        <H3>10.3. Resolución de litigios en línea (consumidores)</H3>
        <P>
          Si eres consumidor, la Comisión Europea pone a tu disposición una plataforma de resolución de litigios en
          línea, conforme al Reglamento (UE) 524/2013:{' '}
          <A href="https://ec.europa.eu/consumers/odr">ec.europa.eu/consumers/odr</A>.
        </P>

        <H3>10.4. Protección de datos</H3>
        <P>
          Para cuestiones relativas a tus datos personales, la autoridad competente es la <b>Agencia Española de
          Protección de Datos</b> (C/ Jorge Juan 6, 28001 Madrid ·{' '}
          <A href="https://www.aepd.es">www.aepd.es</A>).
        </P>

        <H3>10.5. Consumo</H3>
        <P>
          Como consumidor, también puedes dirigirte a las <b>Oficinas Municipales de Información al Consumidor
          (OMIC)</b> de tu localidad o a la Dirección General de Consumo de tu comunidad autónoma.
        </P>
      </Seccion>

      <Seccion titulo="11. Preguntas frecuentes">
        <H3>¿Esta web es la web oficial de DKV?</H3>
        <P>No. Es la web de {shown(TITULAR.nombre)}, agente de seguros exclusivo autorizado para distribuir productos de DKV. La web corporativa de la aseguradora es distinta.</P>

        <H3>¿Cobráis algo por el asesoramiento?</H3>
        <P>No. El asesoramiento y el cálculo del presupuesto son gratuitos y sin compromiso. Nos retribuye la aseguradora mediante comisiones ya incluidas en la prima.</P>

        <H3>¿Los precios que veo son los definitivos?</H3>
        <P>No. Son precios «desde», orientativos. El definitivo depende de tu edad, provincia, modalidad y número de asegurados, y lo confirma la aseguradora.</P>

        <H3>¿Con quién firmo el contrato?</H3>
        <P>Con la entidad aseguradora, no con nosotros. Nosotros mediamos, asesoramos y tramitamos, pero la póliza la emite y la asume la aseguradora.</P>

        <H3>¿Trabajáis con varias aseguradoras?</H3>
        <P>No. Somos agente exclusivo, lo que significa que trabajamos con una sola entidad. Un corredor sí compara varias, pero esa figura es distinta a la nuestra.</P>

        <H3>¿Dónde compruebo que estáis autorizados?</H3>
        <P>En el registro público de distribuidores de seguros de la DGSFP (www.dgsfp.mineco.es), que es gratuito y de libre consulta.</P>

        <H3>¿Puedo usar vuestros textos o imágenes en mi web?</H3>
        <P>No sin autorización expresa y por escrito. Los contenidos están protegidos por propiedad intelectual.</P>
      </Seccion>

      <Seccion titulo="12. Modificación del aviso legal y del sitio">
        <P>
          El titular se reserva el derecho a <b>modificar en cualquier momento</b> y sin previo aviso el presente Aviso
          Legal, así como la presentación, configuración y contenidos del sitio, e incluso a suspender temporal o
          definitivamente su prestación.
        </P>
        <P>
          La versión vigente es siempre la publicada en esta página, con su fecha de última actualización indicada al
          inicio. Se recomienda su consulta periódica.
        </P>
      </Seccion>

      <Seccion titulo="13. Nulidad parcial">
        <P>
          Si cualquier cláusula de este Aviso Legal fuera declarada nula o ineficaz, total o parcialmente, por una
          autoridad competente, dicha nulidad <b>no afectará a la validez del resto</b> de las cláusulas, que mantendrán
          su plena eficacia. La cláusula afectada se sustituirá por otra que, siendo válida, persiga la misma finalidad.
        </P>
      </Seccion>

      <Seccion titulo="14. Legislación aplicable y jurisdicción">
        <P>
          Las presentes condiciones se rigen por la <b>legislación española</b>.
        </P>
        <P>
          Para la resolución de cualquier controversia derivada del acceso o uso de este sitio, las partes se someten a
          los juzgados y tribunales que legalmente correspondan. Cuando el usuario tenga la condición de{' '}
          <b>consumidor</b>, será competente el juzgado correspondiente a su domicilio, conforme al fuero imperativo que
          le reconoce la normativa de defensa de consumidores y usuarios, sin que dicho fuero pueda ser alterado por este
          Aviso Legal.
        </P>
      </Seccion>
    </LegalShell>
  )
}
