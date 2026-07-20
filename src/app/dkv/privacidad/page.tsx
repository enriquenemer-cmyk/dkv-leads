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
      </Nota>

      <Seccion titulo="1. Marco normativo aplicable">
        <P>Esta política se ha elaborado conforme a la siguiente normativa, que es la que nos resulta aplicable:</P>
        <UL>
          <li><b>RGPD:</b> Reglamento (UE) 2016/679, General de Protección de Datos.</li>
          <li><b>LOPDGDD:</b> Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales.</li>
          <li><b>LSSI-CE:</b> Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico.</li>
          <li><b>Distribución de seguros:</b> Real Decreto-ley 3/2020, que regula la actividad de los mediadores de seguros.</li>
          <li><b>Prevención del blanqueo:</b> Ley 10/2010, en lo que resulte de aplicación a la actividad aseguradora.</li>
        </UL>
      </Seccion>

      <Seccion titulo="2. Responsable del tratamiento" abierto>
        <P>El responsable de decidir para qué y cómo se tratan tus datos personales es:</P>
        <Table
          head={['Concepto', 'Dato']}
          rows={[
            ['Identidad', shown(TITULAR.nombre)],
            ['NIF', shown(TITULAR.nif)],
            ['Domicilio social', shown(TITULAR.domicilio)],
            ['Actividad', `${TITULAR.actividad} (${TITULAR.tipoMediador} de ${TITULAR.aseguradora})`],
            ['Correo de contacto', <a key="e" href={`mailto:${TITULAR.email}`} style={link}>{TITULAR.email}</a>],
            ['Correo para privacidad y ejercicio de derechos', <a key="p" href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>],
            ['Teléfono', TITULAR.telefono],
            ['Sitio web', TITULAR.dominio],
          ]}
        />
        <H3>2.1. Delegado de Protección de Datos (DPD)</H3>
        <P>
          Por el volumen y la naturaleza de nuestra actividad, <b>no estamos obligados</b> a designar un Delegado de
          Protección de Datos conforme al art. 37 del RGPD ni al art. 34 de la LOPDGDD. No obstante, puedes dirigir
          cualquier consulta relacionada con la privacidad al correo indicado arriba, y será atendida por el responsable
          del tratamiento.
        </P>
      </Seccion>

      <Seccion titulo="3. Qué datos tratamos y de dónde proceden">
        <P>
          Todos los datos que tratamos proceden <b>directamente de ti</b>, facilitados de forma voluntaria. No compramos
          bases de datos, no obtenemos información de terceros ni de fuentes de acceso público.
        </P>

        <H3>3.1. Datos según la vía por la que contactas</H3>
        <Table
          head={['Vía de recogida', 'Datos tratados', 'Obligatorio']}
          rows={[
            ['Formulario «Calcula tu seguro»', 'Nombre y apellidos, teléfono, código postal, tipo de seguro de interés.', 'Sí'],
            ['Formulario «Calcula tu seguro» (opcional)', 'Correo electrónico.', 'No'],
            ['Asistente virtual (chatbot)', 'Nombre y teléfono si pides que te llamemos, y el contenido de la conversación.', 'Solo si lo usas'],
            ['WhatsApp', 'Número de teléfono, nombre de perfil y contenido de los mensajes.', 'Solo si lo usas'],
            ['Llamada telefónica', 'Número de teléfono y datos que nos facilites verbalmente.', 'Solo si lo usas'],
            ['Navegación por la web', 'Dirección IP, tipo de dispositivo y navegador, páginas visitadas, tiempo de permanencia y origen de la visita.', 'Solo con tu consentimiento de cookies'],
          ]}
        />
        <P>
          Los campos marcados como obligatorios son <b>necesarios</b> para poder atenderte. Si no los facilitas, no
          podremos tramitar tu solicitud de asesoramiento ni elaborar un presupuesto.
        </P>

        <H3>3.2. Categorías especiales de datos (datos de salud)</H3>
        <Nota>
          <b>Importante:</b> a través de esta web <b>no recogemos datos de salud</b> ni ninguna otra categoría especial
          del art. 9 del RGPD. Te pedimos expresamente que <b>no escribas información médica</b> en los campos libres del
          formulario ni en el chat.
        </Nota>
        <P>
          Si para contratar una póliza fuera necesario aportar información de salud (por ejemplo, un cuestionario médico),
          esos datos se recogerán en una fase posterior y <b>directamente por la entidad aseguradora</b>, que actuará como
          responsable con su propia política de privacidad, su base legal específica (art. 9.2.a RGPD, consentimiento
          explícito) y sus propias medidas de seguridad reforzadas.
        </P>

        <H3>3.3. Datos de terceras personas</H3>
        <P>
          Si nos facilitas datos de otra persona (por ejemplo, para incluir a tu cónyuge o a tus hijos en un seguro
          familiar), garantizas que cuentas con su <b>autorización previa</b> y que le has informado del contenido de esta
          política. Serás responsable de haber obtenido dicho consentimiento.
        </P>

        <H3>3.4. Menores de edad</H3>
        <P>
          Este sitio está dirigido a mayores de edad. Conforme al art. 7 de la LOPDGDD, los menores de <b>14 años</b> no
          pueden facilitarnos sus datos sin el consentimiento de sus padres o tutores. Si detectamos que hemos recogido
          datos de un menor de 14 años sin dicha autorización, los suprimiremos de inmediato.
        </P>
      </Seccion>

      <Seccion titulo="4. Finalidades y bases legales del tratamiento">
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
          ]}
        />

        <H3>4.1. Sobre el interés legítimo</H3>
        <P>
          Cuando nos basamos en el interés legítimo (art. 6.1.f) para enviarte información comercial de productos
          similares, hemos realizado previamente una <b>ponderación</b> entre ese interés y tus derechos y libertades,
          concluyendo que el tratamiento es proporcionado porque: (i) existe una relación previa iniciada por ti, (ii) la
          información se limita a productos del mismo tipo que ya solicitaste, y (iii) puedes oponerte de forma sencilla y
          gratuita en cualquier momento. Puedes solicitarnos información sobre dicha ponderación escribiéndonos.
        </P>

        <H3>4.2. Decisiones automatizadas y elaboración de perfiles</H3>
        <P>
          <b>No adoptamos decisiones basadas únicamente en tratamientos automatizados</b> que produzcan efectos jurídicos
          sobre ti o te afecten significativamente de modo similar, en el sentido del art. 22 del RGPD. Tampoco elaboramos
          perfiles con esa finalidad. El precio final de un seguro lo calcula siempre un asesor con intervención humana.
        </P>
      </Seccion>

      <Seccion titulo="5. Plazos de conservación">
        <P>
          Conservamos tus datos únicamente durante el tiempo necesario para cumplir la finalidad para la que se
          recogieron y, después, bloqueados durante los plazos de prescripción legal, a disposición exclusiva de jueces,
          tribunales y administraciones públicas:
        </P>
        <Table
          head={['Situación', 'Plazo', 'Fundamento']}
          rows={[
            ['Solicitud que no se convierte en contrato', 'Hasta 1 año desde el último contacto', 'Principio de limitación del plazo de conservación (art. 5.1.e RGPD)'],
            ['Relación contractual (póliza mediada)', 'Vigencia del contrato + 5 años', 'Prescripción de acciones personales (art. 1964 Código Civil)'],
            ['Documentación contable y fiscal', '6 años', 'Art. 30 Código de Comercio'],
            ['Obligaciones tributarias', '4 años desde el fin del plazo de declaración', 'Art. 66 Ley General Tributaria'],
            ['Documentación de prevención del blanqueo', '10 años', 'Art. 25 Ley 10/2010'],
            ['Prueba del consentimiento y ejercicio de derechos', 'Mientras pueda exigirse responsabilidad', 'Principio de responsabilidad proactiva (art. 5.2 RGPD)'],
            ['Datos de navegación (cookies)', 'Según la duración de cada cookie', 'Ver Política de Cookies'],
          ]}
        />
        <P>Superados esos plazos, los datos se suprimen de forma segura e irreversible, o bien se anonimizan por completo.</P>
      </Seccion>

      <Seccion titulo="6. Destinatarios de tus datos">
        <H3>6.1. Cesiones y comunicaciones</H3>
        <P>Comunicamos tus datos únicamente cuando es imprescindible para prestarte el servicio o por imperativo legal:</P>
        <Table
          head={['Destinatario', 'Motivo', 'Base legal']}
          rows={[
            [TITULAR.aseguradora, 'Elaborar el presupuesto y, en su caso, emitir la póliza.', 'Art. 6.1.b — ejecución precontractual/contractual'],
            ['Otros mediadores colaboradores', 'Cuando sea necesario para completar el asesoramiento.', 'Art. 6.1.b'],
            ['Administración tributaria y organismos públicos', 'Cumplimiento de obligaciones fiscales y legales.', 'Art. 6.1.c'],
            ['Dirección General de Seguros y Fondos de Pensiones (DGSFP)', 'Supervisión de la actividad de distribución de seguros.', 'Art. 6.1.c'],
            ['Juzgados, tribunales y Fuerzas y Cuerpos de Seguridad', 'Cuando exista requerimiento legal.', 'Art. 6.1.c'],
            ['Entidades bancarias', 'Gestión de cobros y pagos, si procede.', 'Art. 6.1.b'],
          ]}
        />
        <Nota><b>No vendemos ni cedemos tus datos</b> a terceros con fines comerciales ajenos a la finalidad para la que nos los facilitaste. Nunca.</Nota>

        <H3>6.2. Encargados del tratamiento</H3>
        <P>
          Contamos con proveedores tecnológicos que acceden a los datos por cuenta nuestra, actuando como{' '}
          <b>encargados del tratamiento</b>. Con todos ellos tenemos suscrito el contrato exigido por el <b>art. 28 del
          RGPD</b>, que les obliga a tratar los datos solo bajo nuestras instrucciones y a aplicar medidas de seguridad
          adecuadas:
        </P>
        <Table
          head={['Proveedor', 'Servicio prestado', 'Ubicación del tratamiento']}
          rows={[
            ['Vercel Inc.', 'Alojamiento y entrega del sitio web', 'EE. UU. / red global (CDN)'],
            ['Supabase Inc.', 'Base de datos donde se almacenan las solicitudes', 'Unión Europea (Fráncfort, Alemania)'],
            ['Google Ireland Ltd.', 'Analítica web (Google Analytics) y publicidad (Google Ads)', 'Unión Europea / EE. UU.'],
            ['Meta Platforms Ireland Ltd.', 'Medición publicitaria (Meta Pixel)', 'Unión Europea / EE. UU.'],
            ['Microsoft Ireland Operations Ltd.', 'Analítica de experiencia de usuario (Clarity)', 'Unión Europea / EE. UU.'],
            ['Google Ireland Ltd. (Gemini API)', 'Motor del asistente virtual (chatbot)', 'Unión Europea / EE. UU.'],
          ]}
        />
      </Seccion>

      <Seccion titulo="7. Transferencias internacionales de datos">
        <P>
          Algunos de los proveedores anteriores pueden tratar datos <b>fuera del Espacio Económico Europeo (EEE)</b>,
          principalmente en Estados Unidos. Toda transferencia internacional se realiza con alguna de las garantías
          previstas en el <b>Capítulo V del RGPD</b> (arts. 44 a 50):
        </P>
        <UL>
          <li>
            <b>Decisión de adecuación (art. 45):</b> el <b>Marco de Privacidad de Datos UE-EE. UU.</b> (EU-US Data Privacy
            Framework), aprobado por la Comisión Europea el 10 de julio de 2023, cuando el proveedor está adherido a él.
          </li>
          <li>
            <b>Cláusulas Contractuales Tipo (art. 46.2.c):</b> las aprobadas por la Comisión Europea mediante Decisión
            de Ejecución (UE) 2021/914, cuando no resulte aplicable la decisión de adecuación.
          </li>
          <li>
            <b>Medidas complementarias:</b> cifrado en tránsito y en reposo, seudonimización cuando es posible y políticas
            de respuesta a requerimientos de autoridades de terceros países.
          </li>
        </UL>
        <P>
          Puedes solicitarnos <b>copia de las garantías aplicadas</b> escribiendo a{' '}
          <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>.
        </P>
      </Seccion>

      <Seccion titulo="8. Tus derechos" abierto>
        <P>
          El RGPD te reconoce los siguientes derechos, que puedes ejercer de forma <b>gratuita</b> y en cualquier momento:
        </P>
        <Table
          head={['Derecho', 'En qué consiste', 'Artículo']}
          rows={[
            ['Acceso', 'Saber si tratamos datos tuyos, cuáles son, con qué finalidad y a quién se comunican; obtener una copia.', 'Art. 15'],
            ['Rectificación', 'Corregir datos inexactos o completar los que estén incompletos.', 'Art. 16'],
            ['Supresión («derecho al olvido»)', 'Pedir que eliminemos tus datos cuando ya no sean necesarios o retires el consentimiento.', 'Art. 17'],
            ['Limitación del tratamiento', 'Pedir que suspendamos el uso de tus datos mientras se verifica una reclamación.', 'Art. 18'],
            ['Portabilidad', 'Recibir tus datos en formato estructurado y de uso común, o que se transmitan a otro responsable.', 'Art. 20'],
            ['Oposición', 'Oponerte a un tratamiento basado en interés legítimo, incluida la publicidad, en cuyo caso cesaremos de inmediato.', 'Art. 21'],
            ['No ser objeto de decisiones automatizadas', 'No verte sometido a decisiones basadas solo en algoritmos con efectos significativos.', 'Art. 22'],
            ['Retirar el consentimiento', 'Revocar en cualquier momento el consentimiento prestado, sin efectos retroactivos.', 'Art. 7.3'],
          ]}
        />

        <H3>8.1. Cómo ejercerlos</H3>
        <P>Escríbenos a <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a> o por correo postal a {shown(TITULAR.domicilio)}, indicando:</P>
        <UL>
          <li>Tu <b>nombre y apellidos</b> y el derecho que deseas ejercer.</li>
          <li><b>Copia de un documento acreditativo de tu identidad</b> (DNI, NIE o pasaporte), para evitar que un tercero se haga pasar por ti.</li>
          <li>La <b>petición concreta</b> y, si procede, los datos afectados.</li>
          <li>Una <b>dirección</b> a efectos de notificaciones.</li>
        </UL>

        <H3>8.2. Plazos de respuesta</H3>
        <P>
          Responderemos en el plazo máximo de <b>un mes</b> desde la recepción de tu solicitud. Ese plazo puede
          prorrogarse <b>dos meses adicionales</b> si la solicitud es especialmente compleja o si recibimos un número
          elevado de solicitudes; en tal caso te informaremos de la prórroga y de sus motivos dentro del primer mes.
        </P>

        <H3>8.3. Reclamación ante la autoridad de control</H3>
        <P>
          Si consideras que no hemos atendido correctamente tu solicitud o que el tratamiento vulnera la normativa, puedes
          presentar una reclamación ante la <b>Agencia Española de Protección de Datos</b>, autoridad de control
          competente en España:
        </P>
        <UL>
          <li><b>Dirección:</b> C/ Jorge Juan 6, 28001 Madrid</li>
          <li><b>Teléfono:</b> 901 100 099 / 91 266 35 17</li>
          <li><b>Sede electrónica:</b> <A href="https://www.aepd.es">www.aepd.es</A></li>
        </UL>
        <P>
          Antes de reclamar, puedes dirigirte a nosotros para intentar resolver la incidencia de forma directa y más
          rápida.
        </P>
      </Seccion>

      <Seccion titulo="9. Medidas de seguridad">
        <P>
          Conforme al <b>art. 32 del RGPD</b>, aplicamos medidas técnicas y organizativas apropiadas al riesgo, teniendo
          en cuenta el estado de la técnica y la naturaleza de los datos tratados:
        </P>
        <H3>9.1. Medidas técnicas</H3>
        <UL>
          <li><b>Cifrado en tránsito</b> mediante certificado HTTPS/TLS en todo el sitio web.</li>
          <li><b>Cifrado en reposo</b> de la base de datos donde se almacenan las solicitudes.</li>
          <li><b>Control de acceso</b> al panel de gestión mediante credenciales individuales.</li>
          <li><b>Políticas de seguridad a nivel de fila</b> en la base de datos, que impiden la lectura no autorizada.</li>
          <li><b>Copias de seguridad</b> periódicas con capacidad de restauración.</li>
          <li>Registro de actividad para detectar accesos indebidos.</li>
        </UL>
        <H3>9.2. Medidas organizativas</H3>
        <UL>
          <li>Acceso a los datos limitado al personal que lo necesita para su función.</li>
          <li><b>Deber de confidencialidad</b> del personal, que se mantiene incluso tras finalizar la relación (art. 5.1.f RGPD y art. 5 LOPDGDD).</li>
          <li>Contratos de encargado del tratamiento firmados con todos los proveedores.</li>
          <li>Revisión periódica de las medidas y de los proveedores contratados.</li>
        </UL>

        <H3>9.3. Violaciones de seguridad</H3>
        <P>
          Si se produjera una violación de la seguridad que afecte a tus datos, la notificaremos a la Agencia Española de
          Protección de Datos <b>en un plazo máximo de 72 horas</b> desde que tengamos constancia (art. 33 RGPD). Si dicha
          violación entrañara un <b>alto riesgo</b> para tus derechos y libertades, te lo comunicaremos también a ti sin
          dilación indebida (art. 34 RGPD).
        </P>
      </Seccion>

      <Seccion titulo="10. Comunicaciones comerciales">
        <P>
          Conforme al <b>art. 21 de la LSSI-CE</b>, solo te enviaremos comunicaciones comerciales por medios electrónicos
          si nos has autorizado expresamente o si existe una relación previa en la que facilitaste tus datos para
          productos similares. En <b>todas</b> nuestras comunicaciones encontrarás un medio sencillo y gratuito para darte
          de baja, y también puedes solicitarlo escribiendo a{' '}
          <a href={`mailto:${TITULAR.emailPrivacidad}`} style={link}>{TITULAR.emailPrivacidad}</a>.
        </P>
      </Seccion>

      <Seccion titulo="11. Redes sociales y enlaces a terceros">
        <P>
          Si interactúas con nosotros a través de redes sociales o servicios de mensajería (por ejemplo, WhatsApp), debes
          saber que la plataforma correspondiente trata tus datos conforme a <b>sus propias políticas de privacidad</b>,
          sobre las que no tenemos control. Te recomendamos revisarlas.
        </P>
        <P>
          Este sitio puede contener enlaces a páginas de terceros. No nos hacemos responsables de sus contenidos ni de sus
          políticas de privacidad; al acceder a ellos, sales del ámbito de aplicación de esta política.
        </P>
      </Seccion>

      <Seccion titulo="12. Veracidad de los datos">
        <P>
          Los datos que nos facilitas deben ser <b>veraces, exactos y estar actualizados</b>. Te comprometes a
          comunicarnos cualquier modificación para que podamos mantenerlos al día. Serás responsable de la falsedad o
          inexactitud de los datos que nos aportes y de los daños que ello pudiera causar.
        </P>
      </Seccion>

      <Seccion titulo="13. Cookies">
        <P>
          El uso de cookies y tecnologías similares se detalla en nuestra{' '}
          <a href="/dkv/cookies" style={link}>Política de Cookies</a>, donde encontrarás la relación completa de cookies,
          su finalidad, su duración y cómo aceptarlas, rechazarlas o retirar tu consentimiento.
        </P>
      </Seccion>

      <Seccion titulo="14. Modificaciones de esta política">
        <P>
          Podemos actualizar esta política para adaptarla a novedades legislativas, criterios de las autoridades de
          control o cambios en nuestros servicios. La versión vigente es siempre la publicada en esta página, con su fecha
          de última actualización indicada al inicio. Si los cambios fueran sustanciales y afectaran a tratamientos
          basados en tu consentimiento, te lo comunicaremos y, cuando proceda, recabaremos un nuevo consentimiento.
        </P>
      </Seccion>
    </LegalShell>
  )
}
