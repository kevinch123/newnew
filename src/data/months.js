/**
 * ✦ FUENTE ÚNICA DE DATOS PARA NUESTROS MESES
 *
 * Cada mes desbloqueado aquí aparece automáticamente en:
 *   - `Nuestros Meses` (src/components/sections/Months.jsx)
 *   - `Cartas` (src/components/sections/Letters.jsx)
 *
 * Cuando llegue el Mes 10, 11 o 12, solo agrega su información aquí.
 */

import { MONTH_7_TEXT, MONTH_8_LETTER, MONTH_9_LETTER } from './specialChapters';

export const MONTHS_DATA = [
  {
    num: 1,
    status: 'completed',
    icon: '✨',
    title: 'El Primer Mes',
    short: 'El comienzo de todo.',
    accent: 'rgba(201,168,76,0.6)',
    accentSoft: 'rgba(201,168,76,0.12)',
    message:
      'Parece que fue ayer cuando empezamos esta aventura. Ese primer mes estuvo lleno de mariposas, de descubrirnos y de darnos cuenta de que había algo muy especial entre los dos. Gracias por dar el primer paso conmigo.',
  },
  {
    num: 2,
    status: 'completed',
    icon: '💫',
    title: 'Dos Meses',
    short: 'Conociéndonos más.',
    accent: 'rgba(123,94,167,0.6)',
    accentSoft: 'rgba(123,94,167,0.12)',
    message:
      'El segundo mes fue para confirmar lo que ya sentía. Empezamos a conocer nuestras costumbres, nuestras risas y a sentirnos cada vez más cómodos. Cada día a tu lado se volvía mi parte favorita de la rutina.',
  },
  {
    num: 3,
    status: 'completed',
    icon: '🌸',
    title: 'Tres Meses',
    short: 'Momentos inolvidables.',
    accent: 'rgba(192,56,85,0.6)',
    accentSoft: 'rgba(192,56,85,0.12)',
    message:
      'Llegar a los tres meses me hizo darme cuenta de lo rápido que pasa el tiempo cuando eres feliz. Ya teníamos nuestras propias bromas, nuestros lugares y una conexión que no cambiaría por nada.',
  },
  {
    num: 4,
    status: 'completed',
    icon: '💞',
    title: 'Cuatro Meses',
    short: 'Creciendo juntos.',
    accent: 'rgba(220,70,95,0.6)',
    accentSoft: 'rgba(220,70,95,0.12)',
    message:
      'Cuatro meses de apoyarnos, de escucharnos y de estar ahí el uno para el otro. Me encanta cómo hemos construido una confianza tan bonita. Eres mi lugar seguro.',
  },
  {
    num: 5,
    status: 'completed',
    icon: '🥂',
    title: 'Cinco Meses',
    short: 'Un amor sólido.',
    accent: 'rgba(201,168,76,0.6)',
    accentSoft: 'rgba(201,168,76,0.12)',
    message:
      'Casi medio año... y mi amor por ti solo sigue creciendo. Me has demostrado lo hermoso que es tener a alguien que te valora y te cuida. Gracias por estos cinco meses de pura felicidad.',
  },
  {
    num: 6,
    status: 'completed',
    icon: '💖',
    title: '¡Medio Año!',
    short: 'Nuestro primer gran hito.',
    accent: 'rgba(192,56,85,0.6)',
    accentSoft: 'rgba(192,56,85,0.12)',
    message:
      '¡Felices 6 meses, mi amor! Medio año a tu lado y siento que te conozco de toda la vida, pero al mismo tiempo me emocionan todos los días que nos faltan por vivir. Has traído tanta luz, paz y alegría a mi vida. Eres increíble, inteligente y hermosa. Prometo seguir cuidando esto tan bonito que tenemos. ¡Vamos por muchos meses y años más! Te amo.',
  },
  {
    num: 7,
    status: 'completed',
    icon: '🌹',
    title: '¡Siete Meses!',
    short: 'Más unidos que nunca.',
    accent: 'rgba(201,168,76,0.6)',
    accentSoft: 'rgba(201,168,76,0.12)',
    message: MONTH_7_TEXT,
  },
  {
    num: 8,
    status: 'completed',
    icon: '🃏',
    title: '¡Ocho Meses!',
    short: MONTH_8_LETTER.subtitle,
    accent: 'rgba(192,56,85,0.6)',
    accentSoft: 'rgba(192,56,85,0.12)',
    message: MONTH_8_LETTER.message,
  },
  {
    num: 9,
    status: 'special',
    icon: '🌟',
    title: '¡Nueve Meses!',
    short: MONTH_9_LETTER.subtitle,
    accent: 'rgba(201,168,76,0.6)',
    accentSoft: 'rgba(201,168,76,0.12)',
    message: MONTH_9_LETTER.message,
  },
  { num: 10, status: 'locked' },
  { num: 11, status: 'locked' },
  { num: 12, status: 'locked' },
];
