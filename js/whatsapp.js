// Funciones puras para armar el mensaje de reserva.
// Están separadas del DOM para poder probarlas con `node --test`.

export const TELEFONO_WHATSAPP = "51990789459";

/**
 * Valida los datos del formulario de reserva.
 * @param {{nombre?: string, perro?: string, servicio?: string}} datos
 * @returns {Record<string, string>} errores por campo (vacío si todo está bien)
 */
export function validarReserva(datos) {
  const errores = {};
  if (!datos.nombre || datos.nombre.trim().length < 2) {
    errores.nombre = "Escribe tu nombre.";
  }
  if (!datos.perro || datos.perro.trim().length < 1) {
    errores.perro = "Escribe el nombre de tu perro.";
  }
  if (!datos.servicio) {
    errores.servicio = "Elige un servicio.";
  }
  return errores;
}

/**
 * Arma el texto que se enviará por WhatsApp.
 * @param {{nombre: string, perro: string, servicio: string, horario?: string, mensaje?: string}} datos
 */
export function armarMensaje({ nombre, perro, servicio, horario, mensaje }) {
  const lineas = [
    `Hola Happy Can, soy ${nombre.trim()}.`,
    `Quiero reservar: ${servicio} para ${perro.trim()}.`,
  ];
  if (horario) lineas.push(`Horario preferido: ${horario}.`);
  if (mensaje && mensaje.trim()) lineas.push(`Sobre mi perro: ${mensaje.trim()}`);
  return lineas.join("\n");
}

/** Devuelve el enlace wa.me con el mensaje codificado. */
export function enlaceWhatsApp(texto, telefono = TELEFONO_WHATSAPP) {
  return `https://wa.me/${telefono}?text=${encodeURIComponent(texto)}`;
}
