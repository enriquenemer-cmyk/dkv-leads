// Permisos del Estudio, compartidos entre la página y la barra superior (layout).
// Correos que PUEDEN crear / editar / borrar contenido. Cualquier otro que entre
// (p. ej. el jefe) lo verá en modo SOLO LECTURA. Añade aquí más correos si hace falta.
// SOLO estas cuentas pueden crear/editar/borrar. Todas las demás entran en modo SOLO LECTURA.
// El jefe pidió que el editor sea únicamente él. Añade más correos aquí si algún día hace falta.
export const EDITORES = ['enriquenemer@gmail.com', 'marketing@kdentalx.es']

export const esEditor = (email: string | null | undefined): boolean =>
  !!email && EDITORES.map((e) => e.toLowerCase()).includes(email.toLowerCase())
