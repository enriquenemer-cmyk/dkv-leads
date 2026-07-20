# Documentación interna de Protección de Datos
### Kdental Excellent, S.L. — NIF B-86801594

> ⚠️ **Este documento es INTERNO. No se publica en la web.**
> Es la documentación que acredita tu cumplimiento del RGPD. Guárdalo, mantenlo
> actualizado y ténlo disponible: es lo primero que pide la AEPD en una inspección.
>
> Última actualización: julio de 2026

---

## ÍNDICE

1. [Registro de Actividades de Tratamiento (RAT)](#1-registro-de-actividades-de-tratamiento-rat) — *obligatorio, art. 30 RGPD*
2. [Análisis de riesgos](#2-análisis-de-riesgos)
3. [Medidas de seguridad implantadas](#3-medidas-de-seguridad-implantadas)
4. [Procedimiento de ejercicio de derechos](#4-procedimiento-de-ejercicio-de-derechos)
5. [Procedimiento ante brechas de seguridad](#5-procedimiento-ante-brechas-de-seguridad)
6. [Encargados del tratamiento](#6-encargados-del-tratamiento)
7. [Cláusulas informativas para usar en el día a día](#7-cláusulas-informativas-para-usar-en-el-día-a-día)
8. [Compromiso de confidencialidad del personal](#8-compromiso-de-confidencialidad-del-personal)
9. [Checklist de cumplimiento](#9-checklist-de-cumplimiento)

---

# 1. REGISTRO DE ACTIVIDADES DE TRATAMIENTO (RAT)

> **Base legal:** art. 30 del RGPD. Es **obligatorio** para tu empresa porque tratas
> datos de forma no ocasional. Debe estar por escrito y a disposición de la AEPD.

## Datos del responsable

| Concepto | Dato |
|---|---|
| Responsable del tratamiento | Kdental Excellent, S.L. |
| NIF | B-86801594 |
| Domicilio | C/ Príncipe de Vergara 80, 28006 Madrid |
| Correo de contacto | miguel.gomez@kdentalx.es |
| Teléfono | 699 66 96 03 |
| Delegado de Protección de Datos | No procede (no concurren los supuestos del art. 37 RGPD) |
| Actividad | Mediación de seguros — agente exclusivo de DKV Seguros y Reaseguros, S.A.E. |

---

## Actividad 1 — CLIENTES POTENCIALES (LEADS)

| Campo | Contenido |
|---|---|
| **Nombre del tratamiento** | Gestión de solicitudes de asesoramiento y presupuestos de seguros |
| **Finalidad** | Atender la solicitud del interesado, contactarle telefónicamente y elaborar un presupuesto de seguro de salud |
| **Categorías de interesados** | Personas que solicitan información a través de la web, el chatbot, WhatsApp o teléfono |
| **Categorías de datos** | Identificativos: nombre y apellidos, teléfono, correo electrónico, código postal. Comerciales: producto de interés, origen de la campaña |
| **Categorías especiales** | **Ninguna.** No se recogen datos de salud en esta fase |
| **Base jurídica** | Art. 6.1.b (medidas precontractuales a petición del interesado) y art. 6.1.a (consentimiento) |
| **Destinatarios** | DKV Seguros y Reaseguros, S.A.E. |
| **Encargados** | Vercel Inc. (alojamiento), Supabase Inc. (base de datos), Google Ireland Ltd. (chatbot Gemini) |
| **Transferencias internacionales** | Sí — EE. UU., amparadas en el Data Privacy Framework y/o Cláusulas Contractuales Tipo |
| **Plazo de supresión** | 1 año desde el último contacto si no se convierte en contrato |
| **Medidas de seguridad** | Ver apartado 3 |

---

## Actividad 2 — CLIENTES CON PÓLIZA MEDIADA

| Campo | Contenido |
|---|---|
| **Nombre del tratamiento** | Gestión de la cartera de pólizas mediadas |
| **Finalidad** | Tramitar la contratación, gestionar la póliza, atender incidencias y renovaciones |
| **Categorías de interesados** | Tomadores y asegurados de las pólizas mediadas |
| **Categorías de datos** | Identificativos, de contacto, económicos (forma de pago) y datos de la póliza |
| **Categorías especiales** | Los datos de salud del cuestionario médico los trata **directamente la aseguradora** como responsable. Nosotros no los almacenamos |
| **Base jurídica** | Art. 6.1.b (ejecución contractual) y art. 6.1.c (obligación legal: RDL 3/2020, Ley 10/2010) |
| **Destinatarios** | Entidad aseguradora, Administración tributaria, DGSFP |
| **Transferencias internacionales** | No previstas |
| **Plazo de supresión** | Vigencia del contrato + 5 años (prescripción). Documentación contable: 6 años. PBC: 10 años |
| **Medidas de seguridad** | Ver apartado 3 |

---

## Actividad 3 — USUARIOS DE LA WEB (ANALÍTICA Y PUBLICIDAD)

| Campo | Contenido |
|---|---|
| **Nombre del tratamiento** | Analítica web y medición publicitaria |
| **Finalidad** | Medir el uso del sitio, generar estadísticas y mapas de calor, y medir la eficacia de las campañas |
| **Categorías de interesados** | Visitantes del sitio web que aceptan las cookies |
| **Categorías de datos** | Dirección IP (anonimizada en GA), identificadores de dispositivo y cookie, páginas visitadas, origen de la visita |
| **Categorías especiales** | Ninguna |
| **Base jurídica** | Art. 6.1.a — consentimiento (art. 22.2 LSSI) |
| **Encargados / responsables** | Google Ireland Ltd., Meta Platforms Ireland Ltd., Microsoft Ireland Operations Ltd. |
| **Transferencias internacionales** | Sí — EE. UU., Data Privacy Framework / Cláusulas Contractuales Tipo |
| **Plazo de supresión** | Según la duración de cada cookie (máximo 2 años) |
| **Medidas de seguridad** | Consentimiento previo, bloqueo de scripts hasta la aceptación, anonimización de IP |

---

## Actividad 4 — COMUNICACIONES COMERCIALES

| Campo | Contenido |
|---|---|
| **Nombre del tratamiento** | Envío de información comercial |
| **Finalidad** | Informar sobre productos aseguradores similares a los solicitados |
| **Categorías de interesados** | Clientes y clientes potenciales que no se han opuesto |
| **Categorías de datos** | Nombre, correo electrónico, teléfono, producto de interés |
| **Base jurídica** | Art. 6.1.f (interés legítimo, art. 21.2 LSSI) o art. 6.1.a (consentimiento) |
| **Destinatarios** | Ninguno |
| **Plazo de supresión** | Hasta que el interesado se oponga o retire el consentimiento |
| **Medidas** | Enlace de baja en todas las comunicaciones; registro de bajas |

---

# 2. ANÁLISIS DE RIESGOS

> No se requiere una Evaluación de Impacto (EIPD) completa porque no concurren los
> supuestos del art. 35.3 RGPD: no hay tratamiento a gran escala de categorías
> especiales, ni observación sistemática, ni elaboración de perfiles con efectos
> jurídicos. Este análisis simplificado documenta la diligencia debida.

| Riesgo identificado | Probabilidad | Impacto | Medidas de mitigación | Riesgo residual |
|---|---|---|---|---|
| Acceso no autorizado a la base de datos de leads | Baja | Alto | RLS activo (sin política de lectura pública), claves de servicio fuera del cliente, cifrado en reposo | **Bajo** |
| Interceptación de datos en tránsito | Muy baja | Alto | HTTPS/TLS obligatorio en todo el sitio | **Muy bajo** |
| Pérdida de datos | Baja | Medio | Copias de seguridad automáticas del proveedor con restauración | **Bajo** |
| Indexación pública de datos personales | Baja | Alto | robots.txt bloquea /panel/, /app/, /api/, /gracias + noindex en la página de gracias | **Muy bajo** |
| Recogida involuntaria de datos de salud en campos libres | Media | Alto | Aviso expreso en la política y en el chatbot pidiendo no incluir datos médicos | **Bajo** |
| Acceso indebido al CRM por pérdida de credenciales | Baja | Alto | Acceso con credenciales individuales; se recomienda activar doble factor | **Medio** ⚠️ |
| Transferencia internacional sin garantías | Baja | Medio | Proveedores adheridos al DPF o con CCT firmadas | **Bajo** |
| Envío de comunicaciones sin base legal | Media | Medio | Registro de consentimientos y de bajas | **Bajo** |

**Acción pendiente prioritaria:** activar la **verificación en dos pasos** en las cuentas
de acceso al CRM, a Supabase y a Vercel. Es la medida con mejor relación
esfuerzo/beneficio que queda por implantar.

---

# 3. MEDIDAS DE SEGURIDAD IMPLANTADAS

## 3.1. Técnicas

- **Cifrado en tránsito:** HTTPS/TLS en todo el sitio, con certificado válido y renovación automática.
- **Cifrado en reposo:** la base de datos del proveedor cifra los datos almacenados.
- **Row Level Security (RLS):** la clave pública que viaja al navegador **solo permite insertar**, nunca leer. Verificado: una consulta de lectura con dicha clave devuelve 0 filas.
- **Separación de claves:** la clave de servicio (acceso total) nunca se expone en el cliente y no está publicada.
- **Control de acceso:** el panel de gestión exige autenticación.
- **Exclusión de buscadores:** robots.txt bloquea `/panel/`, `/app/`, `/api/` y `/gracias`; la página de gracias incluye además `noindex, nofollow`.
- **Anonimización:** Google Analytics con `anonymize_ip` activado. Microsoft Clarity enmascara el contenido de los formularios.
- **Consentimiento previo:** ningún script de analítica o publicidad se carga antes de la aceptación.
- **Copias de seguridad:** automáticas del proveedor de base de datos.

## 3.2. Organizativas

- Acceso a los datos limitado al personal que lo necesita para su función.
- Deber de confidencialidad del personal, subsistente tras finalizar la relación (apartado 8).
- Contratos de encargado del tratamiento con todos los proveedores (apartado 6).
- Revisión periódica de esta documentación (recomendado: **anual**).
- Registro de actividad del panel para detectar accesos indebidos.

---

# 4. PROCEDIMIENTO DE EJERCICIO DE DERECHOS

## 4.1. Cómo actuar cuando alguien ejerce un derecho

1. **Recepción.** Los derechos se ejercen en `miguel.gomez@kdentalx.es`. Anota la fecha de entrada: el plazo corre desde ahí.
2. **Identificación.** Verifica la identidad del solicitante (copia de DNI/NIE/pasaporte). Si hay dudas razonables, puedes pedir información adicional, pero **no datos excesivos**.
3. **Plazo.** Responde en **1 mes**. Si la solicitud es compleja, puedes prorrogar **2 meses más**, comunicándolo dentro del primer mes con su motivo.
4. **Gratuidad.** El ejercicio es **gratuito**. Solo puedes cobrar (o negarte) si la solicitud es manifiestamente infundada o excesiva, y debes justificarlo.
5. **Respuesta.** Siempre por escrito, aunque la respuesta sea negativa, indicando el motivo y el derecho a reclamar ante la AEPD.
6. **Archivo.** Guarda copia de la solicitud y de la respuesta como prueba de cumplimiento.

## 4.2. Plantilla de respuesta — ACCESO

```
Estimado/a [NOMBRE]:

En respuesta a su solicitud de acceso recibida el [FECHA], le informamos de que
Kdental Excellent, S.L. trata los siguientes datos personales suyos:

- Datos identificativos: [nombre, teléfono, correo, código postal]
- Origen de los datos: formulario de solicitud de presupuesto de nuestra web
- Finalidad: atender su solicitud y elaborar un presupuesto de seguro de salud
- Base legal: medidas precontractuales solicitadas por usted y su consentimiento
- Destinatarios: DKV Seguros y Reaseguros, S.A.E.
- Plazo de conservación previsto: [PLAZO]

Puede ejercer sus derechos de rectificación, supresión, limitación, portabilidad y
oposición escribiendo a miguel.gomez@kdentalx.es, así como presentar una reclamación
ante la Agencia Española de Protección de Datos (www.aepd.es).

Atentamente,
Kdental Excellent, S.L.
```

## 4.3. Plantilla de respuesta — SUPRESIÓN

```
Estimado/a [NOMBRE]:

En respuesta a su solicitud recibida el [FECHA], le confirmamos que hemos suprimido
sus datos personales de nuestros sistemas con fecha [FECHA].

[Si procede:] Conservamos bloqueados determinados datos durante los plazos legalmente
exigibles ([indicar: obligaciones fiscales, contables o de prevención del blanqueo]),
a disposición exclusiva de jueces, tribunales y Administraciones Públicas. Transcurridos
dichos plazos, serán suprimidos definitivamente.

Puede presentar una reclamación ante la Agencia Española de Protección de Datos
(www.aepd.es) si lo considera oportuno.

Atentamente,
Kdental Excellent, S.L.
```

## 4.4. Plantilla de respuesta — OPOSICIÓN A PUBLICIDAD

```
Estimado/a [NOMBRE]:

Hemos registrado su oposición al tratamiento de sus datos con fines comerciales con
fecha [FECHA]. A partir de este momento no recibirá más comunicaciones comerciales
por nuestra parte.

Sus datos se mantendrán únicamente para la gestión [del presupuesto solicitado / de su
póliza] y para acreditar el cumplimiento de su solicitud.

Atentamente,
Kdental Excellent, S.L.
```

---

# 5. PROCEDIMIENTO ANTE BRECHAS DE SEGURIDAD

> **Base legal:** arts. 33 y 34 del RGPD. El plazo de 72 horas es **improrrogable**.

## 5.1. Qué se considera una brecha

Cualquier incidente que provoque destrucción, pérdida, alteración, comunicación o
acceso no autorizado a datos personales. Ejemplos reales en tu caso: robo del portátil
o del móvil con acceso al CRM, filtración de una contraseña, envío masivo de un correo
con destinatarios visibles en copia, o acceso no autorizado a la base de datos.

## 5.2. Actuación paso a paso

| Plazo | Acción |
|---|---|
| **Inmediato** | Contener: cambiar contraseñas, revocar accesos, aislar el sistema afectado |
| **Primeras horas** | Documentar: qué pasó, cuándo, qué datos y cuántas personas afectadas |
| **Evaluar** | ¿Hay riesgo para los derechos de los afectados? Considera volumen, tipo de dato y posibilidad de identificación |
| **≤ 72 horas** | Si hay riesgo → **notificar a la AEPD** en su sede electrónica (art. 33) |
| **Sin dilación** | Si el riesgo es **ALTO** → **comunicar también a los afectados** en lenguaje claro (art. 34) |
| **Posterior** | Registrar la brecha en el registro interno (obligatorio **aunque no se notifique**) y aplicar medidas correctoras |

## 5.3. Registro interno de brechas

| Fecha | Descripción | Datos afectados | Nº afectados | ¿Notificada AEPD? | Medidas adoptadas |
|---|---|---|---|---|---|
| — | *(sin incidencias a la fecha)* | — | — | — | — |

**Notificación a la AEPD:** https://sedeagpd.gob.es → "Notificación de brechas de seguridad"

---

# 6. ENCARGADOS DEL TRATAMIENTO

> Con todos ellos debe existir contrato conforme al **art. 28.3 RGPD**. En los servicios
> en la nube, ese contrato se acepta al aceptar sus condiciones (DPA). **Descarga y
> archiva** copia del DPA de cada proveedor.

| Proveedor | Servicio | Ubicación | Garantía de transferencia | DPA |
|---|---|---|---|---|
| Vercel Inc. | Alojamiento web | EE. UU. / CDN global | DPF / CCT | vercel.com/legal/dpa |
| Supabase Inc. | Base de datos | UE (Fráncfort) | No aplica (UE) | supabase.com/legal/dpa |
| Google Ireland Ltd. | Analytics, Ads, Gemini | UE / EE. UU. | DPF / CCT | business.safety.google/gdprprocessorterms |
| Meta Platforms Ireland Ltd. | Meta Pixel | UE / EE. UU. | DPF / CCT | facebook.com/legal/terms/dataprocessing |
| Microsoft Ireland Operations Ltd. | Clarity | UE / EE. UU. | DPF / CCT | microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum |

**Acción pendiente:** descargar y archivar los DPA de cada proveedor en una carpeta.

---

# 7. CLÁUSULAS INFORMATIVAS PARA USAR EN EL DÍA A DÍA

Estas son las que **faltan fuera de la web**. Cópialas y úsalas.

## 7.1. Pie de tus correos electrónicos

```
──────────────────────────────────────────────
Kdental Excellent, S.L. — NIF B-86801594
C/ Príncipe de Vergara 80, 28006 Madrid
miguel.gomez@kdentalx.es · 699 66 96 03

PROTECCIÓN DE DATOS: sus datos son tratados por Kdental Excellent, S.L. con la
finalidad de atender su solicitud y gestionar el asesoramiento en la contratación
de seguros. Base legal: su consentimiento y las medidas precontractuales
solicitadas. Puede ejercer sus derechos de acceso, rectificación, supresión,
limitación, portabilidad y oposición en miguel.gomez@kdentalx.es, así como
reclamar ante la AEPD (www.aepd.es). Más información:
https://ergopymes.com/dkv/privacidad

Este mensaje puede contener información confidencial. Si lo ha recibido por error,
notifíquelo al remitente y elimínelo.
──────────────────────────────────────────────
```

## 7.2. Aviso verbal al inicio de una llamada telefónica

> *"Le llamo de Kdental Excellent, agente de DKV Seguros, en respuesta a la solicitud
> de presupuesto que hizo en nuestra web. Usamos sus datos únicamente para
> asesorarle sobre el seguro. Puede pedirnos que los eliminemos cuando quiera. ¿Le
> viene bien hablar ahora?"*

**Si grabas las llamadas** (no consta que lo hagas), debes informarlo expresamente al
inicio y recabar consentimiento — y añadir una actividad nueva al RAT.

## 7.3. Primer mensaje de WhatsApp

```
Hola, soy Miguel, de Kdental Excellent (agente de DKV Seguros). Te escribo por
la solicitud de presupuesto que hiciste en ergopymes.com.

Trataré tus datos solo para asesorarte sobre tu seguro. Puedes pedirme que los
elimine cuando quieras. Más info: https://ergopymes.com/dkv/privacidad
```

## 7.4. Pie de las comunicaciones comerciales (obligatorio, art. 21-22 LSSI)

```
Recibes este correo porque solicitaste información sobre seguros de salud.
Si no deseas recibir más comunicaciones comerciales, responde con la palabra
BAJA o escríbenos a miguel.gomez@kdentalx.es y te daremos de baja de inmediato.
```

⚠️ **Importante:** enviar publicidad sin este mecanismo de baja es una **infracción de
la LSSI** sancionable con hasta 30.000 €, independientemente del RGPD.

---

# 8. COMPROMISO DE CONFIDENCIALIDAD DEL PERSONAL

> **Base legal:** art. 5.1.f RGPD y art. 5 LOPDGDD. Debe firmarlo **toda persona** que
> acceda a datos de clientes (empleados, colaboradores, becarios).

```
COMPROMISO DE CONFIDENCIALIDAD Y DEBER DE SECRETO

D./Dña. ______________________________, con DNI ______________, en su condición de
[empleado/colaborador] de KDENTAL EXCELLENT, S.L., DECLARA:

1. Que ha sido informado de que, en el ejercicio de sus funciones, accederá a datos
   personales de clientes y clientes potenciales.

2. Que se compromete a tratar dichos datos ÚNICAMENTE conforme a las instrucciones
   de la empresa y para las finalidades autorizadas, sin aplicarlos ni utilizarlos
   con fin distinto.

3. Que guardará SECRETO PROFESIONAL respecto de dichos datos, obligación que
   SUBSISTIRÁ incluso después de finalizar su relación con la empresa.

4. Que no comunicará, cederá ni permitirá el acceso a dichos datos a terceros no
   autorizados, ni siquiera para su conservación.

5. Que custodiará diligentemente las credenciales de acceso, que son personales e
   intransferibles, y comunicará de inmediato cualquier incidencia de seguridad.

6. Que conoce que el incumplimiento de estas obligaciones puede dar lugar a
   responsabilidad disciplinaria, civil y penal (art. 197 y ss. del Código Penal).

En ______________, a ____ de ________________ de 20____.

Firma del trabajador/colaborador:              Por la empresa:


_______________________________                _______________________________
```

---

# 9. CHECKLIST DE CUMPLIMIENTO

## ✅ Ya implantado y verificado

- [x] Política de Privacidad completa y publicada
- [x] Política de Cookies con detalle por cookie
- [x] Aviso Legal con datos de la LSSI y de mediación de seguros
- [x] Banner de cookies con "Aceptar" y "Rechazar" al mismo nivel
- [x] Ningún script de analítica carga antes del consentimiento
- [x] Mecanismo para retirar el consentimiento de cookies
- [x] Información básica RGPD en el formulario web (modelo de dos capas)
- [x] Información RGPD en el chatbot
- [x] Casilla de aceptación **no premarcada** en el formulario
- [x] HTTPS/TLS en todo el sitio
- [x] Base de datos con RLS: la clave pública no puede leer los leads
- [x] CRM y página de gracias excluidos de buscadores
- [x] Registro de Actividades de Tratamiento (este documento)
- [x] Análisis de riesgos documentado
- [x] Procedimiento de derechos y de brechas documentado

## ⏳ Pendiente — acciones concretas

- [ ] **Clave de inscripción en la DGSFP** → pedirla a DKV o consultar dgsfp.mineco.es
- [ ] **Datos del Registro Mercantil** → pedirlos a la gestoría o nota simple en registradores.org
- [ ] **Activar verificación en dos pasos** en Vercel, Supabase y el correo *(riesgo residual medio)*
- [ ] **Descargar y archivar los DPA** de los 5 proveedores
- [ ] **Añadir el pie de protección de datos** a la firma del correo (apartado 7.1)
- [ ] **Firmar el compromiso de confidencialidad** con cualquier persona que acceda al CRM
- [ ] **Revisión anual** de este documento *(próxima: julio de 2027)*

## 📌 Recordatorios operativos

- Los leads que no se conviertan en cliente deben **borrarse al año** del último contacto. Conviene hacer una limpieza periódica del CRM.
- Toda comunicación comercial debe llevar el **mecanismo de baja** del apartado 7.4.
- Si alguien pide que le borres, **hazlo y guarda la prueba** (plantilla 4.3).
- Ante cualquier brecha, el reloj de las **72 horas** empieza cuando te enteras.

---

*Documento elaborado como apoyo al cumplimiento. No sustituye el asesoramiento
jurídico profesional. Se recomienda su revisión por un asesor legal especializado,
especialmente por tratarse de un sector regulado y supervisado por la DGSFP.*
