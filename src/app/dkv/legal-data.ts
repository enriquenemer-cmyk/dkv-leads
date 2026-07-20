/* ─────────────────────────────────────────────────────────────
   Datos del RESPONSABLE del sitio, usados en las páginas legales.
   ⚠️ COMPLETA/REVISA los campos marcados con «COMPLETAR» antes de
   dar difusión al sitio: son obligatorios por RGPD/LSSI-CE y por
   la normativa de distribución de seguros (RDL 3/2020).
   ───────────────────────────────────────────────────────────── */
export const TITULAR = {
  nombre: 'Kdental Excellent, S.L.',     // nombre fiscal de la empresa (CIF B86801594)
  nif: 'B-86801594',                     // CIF de la empresa
  domicilio: 'C/ Príncipe de Vergara 80, 28006 Madrid',
  email: 'info@dkv-ergo.es',             // revisa que esta cuenta exista o cámbiala
  telefono: '+34 699 66 96 03',
  dominio: 'ergopymes.com',
  actividad: 'mediación y asesoramiento en la contratación de seguros de salud',

  /* Datos de PROTECCIÓN DE DATOS ------------------------------ */
  // Correo para ejercer derechos RGPD (puede ser el mismo que el general)
  emailPrivacidad: 'info@dkv-ergo.es',

  /* Datos de MEDIACIÓN DE SEGUROS (RDL 3/2020) ---------------- */
  // ⚠️ OBLIGATORIO mostrarlos. Pídeselos a DKV si no los tienes a mano.
  tipoMediador: 'Agente de seguros exclusivo',
  aseguradora: 'DKV Seguros y Reaseguros, S.A.E.',
  // Clave de inscripción en el Registro de la DGSFP (p. ej. «C0109B86801594»)
  dgsfp: '[COMPLETAR: clave de inscripción en el registro de la DGSFP]',

  /* Datos REGISTRALES (obligatorios por LSSI-CE art. 10) ------- */
  // p. ej. «Registro Mercantil de Madrid, Tomo 1234, Folio 56, Hoja M-789012»
  registroMercantil: '[COMPLETAR: Registro Mercantil, tomo, folio y hoja]',
}

export const ACTUALIZADO = 'julio de 2026'

/* Muestra el valor solo si está completado; si sigue como placeholder,
   devuelve un texto neutro para que la web no muestre «[COMPLETAR...]». */
export const shown = (v: string) => (v.includes('[COMPLETAR') ? 'disponible a solicitud' : v)

/* true si el dato sigue pendiente de rellenar (para ocultar bloques enteros). */
export const pendiente = (v: string) => v.includes('[COMPLETAR')
