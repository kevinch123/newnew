/**
 * ✦ CONFIGURACIÓN GLOBAL DE LA APP
 *
 * Cambia aquí las opciones generales sin tener que buscar en varios archivos.
 */

export const APP_CONFIG = {
  /** Día del mes en que celebran aniversario (usado por el contador en Months) */
  anniversaryDay: 14,

  /** Nombre/firma principal */
  authorName: 'Kevin Chachinoy',
  shortAuthor: 'Tu Kevin ❤️',

  /** Número de WhatsApp con código de país (Colombia: 57) para compartir deseos opcionalmente */
  whatsappNumber: '573235087561',

  /** Clave de localStorage para recordar que ya vio el inicio actual (Fin de Año 2026 → 2027) */
  onboardingStorageKey: 'para_ti_seen_v2027',

  /** Feature flags: activa/desactiva pantallas especiales en 1 línea */
  features: {
    /** Especial Fin de Año 2026 → 2027 activo */
    enableYearRecap: true,
    /** Mostrar siempre el Especial Fin de Año al abrir la app (ignora localStorage) */
    alwaysShowEntryRecap: true,
  },
};
