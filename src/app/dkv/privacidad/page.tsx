import type { Metadata } from 'next'
import LegalShell, { H2, P, UL, Table } from '@/components/LegalShell'
import { TITULAR, shown } from '../legal-data'

export const metadata: Metadata = {
  title: 'Política de Privacidad · DKV Seguros',
  description: 'Cómo tratamos y protegemos tus datos personales conforme al RGPD (UE) 2016/679 y la LOPDGDD 3/2018.',
  robots: { index: true, follow: true },
}

const link = { color: '#095751', fontWeight: 600 }

export default function PrivacidadPage() {
  return (
    <LegalShell
      title="Política de Privacidad"
      intro="Protegemos tus datos personales y solo los usamos para poder asesorarte sobre tu seguro de salud. Aquí te explicamos con detalle qué datos recogemos, para qué, con qué base legal, cuánto los guardamos, quién puede acceder a ellos y cuáles son tus derechos."
    >
      <H2>1. Responsable del tratamiento</H2>
      <UL>
        <li><b>Identidad:</b> {shown(TITULAR.nombre)}</li>
        <li><b>NIF:</b> {shown(TITULAR.nif)}</li>
        <li><b>Domicilio:</b> {shown(TITULAR.domicilio)}</li>
        <li><b>Actividad:</b> {TITULAR.actividad} ({TITULAR.tipoMediador} de {TITULAR.aseguradora})</li>
        <li><b>Correo para privacidad:</b> <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a></li>
        <li><b>Sitio web:</b> {TITULAR.dominio}</li>
      </UL>
      <P>
        No estamos obligados a designar un Delegado de Protección de Datos (DPD), pero puedes dirigir cualquier
        consulta sobre privacidad al correo indicado arriba.
      </P>

      <H2>2. ¿Qué datos tratamos y de dónde proceden?</H2>
      <P>Todos los datos proceden <b>directamente de ti</b>. No obtenemos datos de terceros ni de fuentes de acceso público.</P>
      <Table
        head={['Vía de recogida', 'Datos que tratamos']}
        rows={[
          ['Formulario «Calcula tu seguro»', 'Nombre y apellidos, teléfono, código postal y, opcionalmente, correo electrónico. También el tipo de seguro que te interesa.'],
          ['Asistente virtual (chatbot)', 'Nombre y teléfono si decides solicitar que te llamemos, y el contenido de la conversación.'],
          ['WhatsApp o llamada telefónica', 'Tu número de teléfono y el contenido de la comunicación.'],
          ['Navegación por la web', 'Datos técnicos (dirección IP, tipo de dispositivo y navegador, páginas visitadas) y origen de la visita. Solo si aceptas las cookies analíticas.'],
        ]}
      />
      <P>
        <b>No tratamos datos de categorías especiales</b> (datos de salud, entre otros) a través de esta web. Te pedimos
        expresamente que <b>no incluyas información médica ni de salud</b> en los campos libres ni en el chat. Si necesitas
        aportar ese tipo de información para contratar una póliza, se recogerá más adelante y directamente por la entidad
        aseguradora, con sus propias garantías.
      </P>
      <P>
        Los datos marcados como obligatorios son necesarios para poder atenderte; si no los facilitas, no podremos
        tramitar tu solicitud de asesoramiento.
      </P>

      <H2>3. Finalidades y base legal</H2>
      <Table
        head={['Para qué usamos tus datos', 'Base legal (RGPD)']}
        rows={[
          ['Atender tu solicitud y que un asesor te contacte por teléfono, correo o WhatsApp para informarte y elaborar un presupuesto de seguro de salud.', 'Aplicación de medidas precontractuales a petición tuya (art. 6.1.b) y tu consentimiento (art. 6.1.a).'],
          ['Gestionar la mediación del seguro y, en su caso, tramitar la contratación con la aseguradora.', 'Ejecución de la relación precontractual/contractual (art. 6.1.b).'],
          ['Enviarte información comercial sobre productos aseguradores similares a los que has solicitado.', 'Interés legítimo (art. 6.1.f) o tu consentimiento (art. 6.1.a). Puedes oponerte en cualquier momento.'],
          ['Analizar el uso de la web (estadísticas, mapas de calor) y medir la eficacia de nuestra publicidad.', 'Tu consentimiento al aceptar cookies (art. 6.1.a).'],
          ['Cumplir obligaciones legales (fiscales, contables y de distribución de seguros).', 'Obligación legal (art. 6.1.c).'],
        ]}
      />
      <P>
        <b>No tomamos decisiones automatizadas</b> que produzcan efectos jurídicos sobre ti, ni realizamos elaboración
        de perfiles con esa finalidad.
      </P>

      <H2>4. ¿Cuánto tiempo conservamos tus datos?</H2>
      <Table
        head={['Situación', 'Plazo de conservación']}
        rows={[
          ['Solicitud que no llega a convertirse en contrato', 'Hasta 1 año desde el último contacto, salvo que solicites antes la supresión.'],
          ['Relación contractual (póliza mediada)', 'Durante la vigencia y, después, el plazo de prescripción de acciones (con carácter general, 5 años).'],
          ['Obligaciones fiscales y contables', '6 años (Código de Comercio) y los plazos que exija la normativa tributaria.'],
          ['Normativa de distribución de seguros y prevención del blanqueo', 'Hasta 10 años cuando resulte aplicable.'],
          ['Datos de navegación (cookies)', 'Según la duración de cada cookie, detallada en la Política de Cookies.'],
        ]}
      />
      <P>Transcurridos esos plazos, tus datos se suprimen de forma segura o se anonimizan.</P>

      <H2>5. ¿Quién puede acceder a tus datos?</H2>
      <P>Comunicamos tus datos únicamente cuando es necesario para prestarte el servicio o por obligación legal:</P>
      <UL>
        <li><b>{TITULAR.aseguradora}</b> y, en su caso, otros mediadores colaboradores, para poder elaborar tu presupuesto y tramitar la póliza.</li>
        <li><b>Administraciones públicas y organismos supervisores</b> (entre otros, la Dirección General de Seguros y Fondos de Pensiones) cuando exista obligación legal.</li>
      </UL>
      <P>Además, contamos con proveedores que acceden a los datos como <b>encargados del tratamiento</b>, con contrato firmado conforme al art. 28 del RGPD:</P>
      <Table
        head={['Proveedor', 'Servicio', 'Ubicación']}
        rows={[
          ['Vercel Inc.', 'Alojamiento del sitio web', 'EE. UU. / UE'],
          ['Supabase Inc.', 'Base de datos donde se guardan las solicitudes', 'UE (Fráncfort)'],
          ['Google Ireland Ltd.', 'Analítica (Google Analytics) y publicidad (Google Ads)', 'UE / EE. UU.'],
          ['Meta Platforms Ireland Ltd.', 'Medición publicitaria (Meta Pixel)', 'UE / EE. UU.'],
          ['Microsoft Ireland Operations Ltd.', 'Analítica de experiencia (Clarity)', 'UE / EE. UU.'],
        ]}
      />
      <P>
        <b>No vendemos ni cedemos tus datos</b> a terceros con fines comerciales ajenos a la finalidad para la que nos los facilitaste.
      </P>

      <H2>6. Transferencias internacionales</H2>
      <P>
        Algunos de los proveedores anteriores pueden tratar datos <b>fuera del Espacio Económico Europeo</b>, principalmente
        en Estados Unidos. En esos casos, las transferencias se amparan en alguna de estas garantías previstas en el
        Capítulo V del RGPD: la <b>decisión de adecuación</b> del Marco de Privacidad de Datos UE-EE. UU. (Data Privacy
        Framework), cuando el proveedor está adherido, o bien la firma de <b>Cláusulas Contractuales Tipo</b> aprobadas por
        la Comisión Europea, junto con medidas complementarias. Puedes solicitarnos copia de dichas garantías escribiendo
        a <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>.
      </P>

      <H2>7. Tus derechos</H2>
      <P>Puedes ejercer gratuitamente, en cualquier momento, los siguientes derechos:</P>
      <UL>
        <li><b>Acceso:</b> saber qué datos tuyos tratamos.</li>
        <li><b>Rectificación:</b> corregir datos inexactos o incompletos.</li>
        <li><b>Supresión:</b> pedir que eliminemos tus datos («derecho al olvido»).</li>
        <li><b>Oposición:</b> oponerte a un tratamiento, incluida la publicidad.</li>
        <li><b>Limitación:</b> pedir que suspendamos el tratamiento mientras se verifica una reclamación.</li>
        <li><b>Portabilidad:</b> recibir tus datos en un formato estructurado y de uso común.</li>
        <li><b>Retirar el consentimiento</b> en cualquier momento, sin que ello afecte a la licitud del tratamiento previo.</li>
      </UL>
      <P>
        Para ejercerlos, escríbenos a <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a> indicando
        el derecho que deseas ejercer y adjuntando copia de un documento que acredite tu identidad. Responderemos en el
        plazo máximo de <b>un mes</b>, ampliable a dos si la solicitud es compleja.
      </P>
      <P>
        Si consideras que no hemos atendido correctamente tu solicitud, puedes presentar una reclamación ante la{' '}
        <b>Agencia Española de Protección de Datos</b> (C/ Jorge Juan 6, 28001 Madrid —{' '}
        <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" style={link}>www.aepd.es</a>).
      </P>

      <H2>8. Seguridad de tus datos</H2>
      <P>
        Aplicamos medidas técnicas y organizativas apropiadas para proteger tus datos frente a accesos no autorizados,
        pérdida, alteración o divulgación: cifrado del sitio mediante certificado <b>HTTPS/TLS</b>, control de acceso por
        credenciales al panel de gestión, copias de seguridad y contratos de encargado con todos los proveedores.
      </P>

      <H2>9. Veracidad de los datos</H2>
      <P>
        Los datos que nos facilitas deben ser veraces y estar actualizados. Al enviarlos, garantizas que eres mayor de
        14 años y que, si aportas datos de otra persona, cuentas con su autorización para hacerlo.
      </P>

      <H2>10. Cambios en esta política</H2>
      <P>
        Podemos actualizar esta política para adaptarla a cambios normativos o a nuevos servicios. La versión vigente es
        siempre la publicada en esta página, con su fecha de última actualización indicada arriba.
      </P>
    </LegalShell>
  )
}
