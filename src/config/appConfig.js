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

  /** Clave de localStorage para recordar que ya completó el recorrido inicial */
  onboardingStorageKey: 'para_ti_seen_v9',

  /** Feature flags: activa/desactiva pantallas especiales en 1 línea */
  features: {
    /** Cambiar a true cuando quieras publicar el Especial Fin de Año 2026 → 2027 */
    enableYearRecap: false,
  },
};
