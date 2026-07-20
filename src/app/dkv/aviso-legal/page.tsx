import type { Metadata } from 'next'
import LegalShell, { H2, P, UL } from '@/components/LegalShell'
import { TITULAR, shown } from '../legal-data'

export const metadata: Metadata = {
  title: 'Aviso Legal · DKV Seguros',
  description: 'Información legal del titular del sitio web conforme a la LSSI-CE y a la normativa de distribución de seguros.',
  robots: { index: true, follow: true },
}

const link = { color: '#095751', fontWeight: 600 }

export default function AvisoLegalPage() {
  return (
    <LegalShell
      title="Aviso Legal"
      intro="Información general sobre el titular de este sitio web, su condición de mediador de seguros y las condiciones de uso, conforme a la Ley 34/2002 (LSSI-CE) y al Real Decreto-ley 3/2020 de distribución de seguros."
    >
      <H2>1. Titular del sitio web</H2>
      <UL>
        <li><b>Titular:</b> {shown(TITULAR.nombre)}</li>
        <li><b>NIF:</b> {shown(TITULAR.nif)}</li>
        <li><b>Domicilio social:</b> {shown(TITULAR.domicilio)}</li>
        <li><b>Datos registrales:</b> {shown(TITULAR.registroMercantil)}</li>
        <li><b>Correo electrónico:</b> <a href={`mailto:${TITULAR.email}`} style={link}>{TITULAR.email}</a></li>
        <li><b>Teléfono:</b> {TITULAR.telefono}</li>
        <li><b>Sitio web:</b> {TITULAR.dominio}</li>
      </UL>

      <H2>2. Condición de mediador de seguros</H2>
      <P>
        {shown(TITULAR.nombre)} actúa como <b>{TITULAR.tipoMediador}</b> de la entidad aseguradora{' '}
        <b>{TITULAR.aseguradora}</b>, e interviene en la distribución de seguros conforme al Real Decreto-ley 3/2020.
      </P>
      <UL>
        <li><b>Clave de inscripción en el registro de la DGSFP:</b> {shown(TITULAR.dgsfp)}</li>
        <li>
          <b>Registro público:</b> puedes comprobar nuestra inscripción en el registro administrativo de distribuidores
          de seguros de la Dirección General de Seguros y Fondos de Pensiones (
          <a href="https://www.dgsfp.mineco.es" target="_blank" rel="noopener noreferrer" style={link}>www.dgsfp.mineco.es</a>).
        </li>
        <li>
          <b>Asesoramiento:</b> como agente exclusivo, ofrecemos información y asesoramiento sobre los productos de la
          entidad aseguradora indicada, no sobre la totalidad del mercado.
        </li>
        <li>
          <b>Participaciones:</b> no ostentamos participación directa o indirecta superior al 10 % en el capital de
          ninguna entidad aseguradora, ni ninguna entidad aseguradora ostenta tal participación en nuestro capital,
          salvo que se indique expresamente lo contrario.
        </li>
        <li>
          <b>Remuneración:</b> nuestra retribución consiste en las comisiones satisfechas por la entidad aseguradora,
          incluidas en la prima del seguro. No cobramos honorarios adicionales al cliente por el asesoramiento.
        </li>
      </UL>

      <H2>3. Objeto y actividad</H2>
      <P>
        Este sitio tiene por finalidad la {TITULAR.actividad}, poniendo en contacto a las personas interesadas con un
        asesor para informarles sobre seguros de salud. La contratación efectiva de cualquier póliza se formaliza
        directamente con la entidad aseguradora, conforme a sus propias condiciones generales y particulares, que
        prevalecen sobre la información divulgativa de esta web.
      </P>

      <H2>4. Marcas y propiedad intelectual</H2>
      <P>
        «DKV» y demás marcas, logotipos y nombres comerciales que aparecen son propiedad de sus respectivos titulares
        ({TITULAR.aseguradora}) y se utilizan a título informativo en el marco de la actividad de mediación autorizada.
        Los textos, el diseño y el código propios de este sitio están protegidos por los derechos de propiedad
        intelectual de su titular. Queda prohibida su reproducción o distribución sin autorización expresa.
      </P>

      <H2>5. Condiciones de uso</H2>
      <UL>
        <li>El usuario se compromete a hacer un uso lícito de la web y a facilitar información veraz y actualizada en los formularios.</li>
        <li>Los precios mostrados son <b>orientativos «desde»</b>, dependen del perfil de cada persona y no constituyen una oferta contractual vinculante.</li>
        <li>Las coberturas, carencias y condiciones definitivas son las recogidas en la póliza emitida por la aseguradora.</li>
        <li>El titular puede modificar o actualizar en cualquier momento el contenido y los servicios del sitio.</li>
      </UL>

      <H2>6. Responsabilidad</H2>
      <P>
        El titular no se responsabiliza de los daños derivados de un uso indebido del sitio ni de posibles
        interrupciones del servicio ajenas a su control. Los enlaces a sitios de terceros se ofrecen a título
        informativo, sin que el titular asuma responsabilidad sobre sus contenidos o políticas.
      </P>

      <H2>7. Protección de datos y cookies</H2>
      <P>
        El tratamiento de datos personales se rige por nuestra{' '}
        <a href="/dkv/privacidad" style={link}>Política de Privacidad</a> y el uso de cookies por nuestra{' '}
        <a href="/dkv/cookies" style={link}>Política de Cookies</a>.
      </P>

      <H2>8. Atención al cliente y reclamaciones</H2>
      <P>
        Puedes dirigir cualquier queja o reclamación a{' '}
        <a href={`mailto:${TITULAR.email}`} style={link}>{TITULAR.email}</a>. Si no obtienes respuesta satisfactoria en
        el plazo de un mes, puedes acudir al <b>Servicio de Reclamaciones de la Dirección General de Seguros y Fondos de
        Pensiones</b>. Asimismo, si eres consumidor, la Comisión Europea pone a tu disposición una plataforma de
        resolución de litigios en línea:{' '}
        <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" style={link}>ec.europa.eu/consumers/odr</a>.
      </P>

      <H2>9. Legislación aplicable</H2>
      <P>
        Estas condiciones se rigen por la legislación española. Para cualquier controversia, las partes se someten a los
        juzgados y tribunales que legalmente correspondan conforme a la normativa de consumidores y usuarios.
      </P>
    </LegalShell>
  )
}
