/**
 * ✦ DATOS CENTRALIZADOS: Mes 8, Mes 9 y Especial Fin de Año 2026 → 2027
 *
 * Todas las fotos y clips ya están organizados y optimizados en:
 * - src/assets/mes8/       (fiesta, glamping, carro, mirador, brindis)
 * - src/assets/mes9/       (diciembre, alumbrado navideño, postal)
 * - src/assets/recap2026/  (clips cortos para el recap estilo TikTok)
 *
 * Si subes más fotos, música nueva o textos adicionales, solo actualízalos aquí.
 */

// ── Fotos de meses anteriores (todas de fechas y momentos distintos) ──
import foto1 from '../assets/photos/foto1.jpg';
import foto2 from '../assets/photos/foto2.jpeg';
import foto3 from '../assets/photos/foto3.jpeg';
import foto5 from '../assets/photos/foto5.jpeg';
import foto7 from '../assets/photos/foto7.jpeg';
import foto11 from '../assets/photos/foto11.jpeg';
import foto15 from '../assets/photos/foto15.jpeg';
import fotoOjos from '../assets/recortes/fotoojos.jpeg';
import galaFoto from '../assets/photosPuzzle/foto2.jpeg';

// ── Fotos nuevas organizadas: Mes 8 (glamping, carro, mirador, brindis) ──
import glampingEspejo1 from '../assets/mes8/glamping_espejo_1.jpg';
import glampingEspejo2 from '../assets/mes8/glamping_espejo_2.jpg';
import glampingEspejo3 from '../assets/mes8/glamping_espejo_3.jpg';
import glampingAtardecer1 from '../assets/mes8/glamping_atardecer_1.jpg';
import glampingAtardecer2 from '../assets/mes8/glamping_atardecer_2.jpg';
import glampingBrindis from '../assets/mes8/glamping_brindis.jpg';
import carroBeso from '../assets/mes8/carro_beso.jpg';
import carroSonrisa from '../assets/mes8/carro_sonrisa.jpg';
import carroSelfie from '../assets/mes8/carro_selfie.jpg';
import miradorBeso1 from '../assets/mes8/mirador_beso_1.jpg';
import miradorBeso2 from '../assets/mes8/mirador_beso_2.jpg';
import miradorAbrazo from '../assets/mes8/mirador_abrazo.jpg';

// ── Fotos nuevas organizadas: Mes 9 (diciembre: cumpleaños, luces navideñas y postal) ──
import cumple1 from '../assets/mes9/cumple_1.jpg';
import cumple2 from '../assets/mes9/cumple_2.jpg';
import navidadLuces1 from '../assets/mes9/navidad_luces_1.jpg';
import navidadLuces2 from '../assets/mes9/navidad_luces_2.jpg';
import navidadOso1 from '../assets/mes9/navidad_oso_1.jpg';
import navidadOso2 from '../assets/mes9/navidad_oso_2.jpg';
import navidadTunel1 from '../assets/mes9/navidad_tunel_1.jpg';
import navidadArco1 from '../assets/mes9/navidad_arco_1.jpg';
import navidadArco2 from '../assets/mes9/navidad_arco_2.jpg';
import navidadArcoBeso from '../assets/mes9/navidad_arco_beso.jpg';
import navidadArbolArriba from '../assets/mes9/navidad_arbol_arriba.jpg';
import navidadArbol1 from '../assets/mes9/navidad_arbol_1.jpg';
import navidadArbol2 from '../assets/mes9/navidad_arbol_2.jpg';
import diciembreAbrazados from '../assets/mes9/diciembre_abrazados.jpg';
import navidadSonrisas from '../assets/mes9/navidad_sonrisas.jpg';
import postalNavidad from '../assets/mes9/postal_navidad.jpg';

// ── Clips cortos para el Recap estilo TikTok ──
import clipCorto1 from '../assets/recap2026/clip_corto_1.mp4';
import clipCorto2 from '../assets/recap2026/clip_corto_2.mp4';

// ── Música del Recap (cámbiala aquí cuando subas una canción nueva) ──
import recapSong from '../assets/music/SongForMyLove.mp3';

// =========================================================================
// 🌹 MES 7 — Texto pulido
// =========================================================================
export const MONTH_7_TEXT =
  'Amor linda, ¡felices 7 meses! Cada día contigo me confirma cuánto te amo y lo feliz que me haces. Estos meses han sido de aprender juntos, de valorarte, respetarte y querer ser mejor cada día para ti. Amo cada parte de ti y quiero seguir construyendo esta historia a tu lado. Te amo muchísimo.';

// =========================================================================
// 🃏 MES 8 — MEMORAMA DEL AMOR (6 parejas = 12 cartas)
// =========================================================================
export const MEMORY_PAIRS = [
  {
    id: 'm8-1',
    image: carroSonrisa,
    icon: '💃',
    label: 'Bailar contigo',
    phrase: 'Entre risas, música y miradas, siempre pienso lo mismo: qué suerte la mía de tenerte cerca.',
  },
  {
    id: 'm8-2',
    image: glampingEspejo1,
    icon: '🏡',
    label: 'En mi familia',
    phrase: 'Ver lo bien que te quieren en mi familia y lo natural que encajas en mi vida me llena de alegría.',
  },
  {
    id: 'm8-3',
    image: carroBeso,
    icon: '😍',
    label: 'Tu sonrisa',
    phrase: 'Me encantas en cada detalle: tus ojos, tu carita y esa sonrisa tuya que me ilumina cualquier día.',
  },
  {
    id: 'm8-4',
    image: glampingAtardecer2,
    icon: '✨',
    label: 'Orgulloso de ti',
    phrase: 'Admiro tu constancia, tu inteligencia y las ganas que le pones a todo. Nunca dudes de lo increíble que eres.',
  },
  {
    id: 'm8-5',
    image: miradorBeso1,
    icon: '🌄',
    label: 'Contigo siempre',
    phrase: 'De verdad no me imagino mis días sin ti. Me das mucha fuerza y eres en quien siempre confío.',
  },
  {
    id: 'm8-6',
    image: glampingBrindis,
    icon: '🥂',
    label: 'Por nosotros',
    phrase: 'Me haces tan feliz que solo deseo cuidarte, enamorarte cada día y brindar por muchos momentos más juntos.',
  },
];

export const MONTH_8_LETTER = {
  title: '¡Felices 8 Meses!',
  subtitle: 'Ocho meses eligiéndonos',
  message:
    'Amor de mi vida, ocho meses contigo y cada uno me ha dado más motivos para quererte. Pasar tiempo a tu lado se ha vuelto mi parte favorita: las salidas, las risas, los abrazos y hasta los ratos más sencillos.\n\nDe verdad no me imagino mi vida sin ti. Me das mucha fuerza, contigo puedo ser yo mismo y cada día me dan más ganas de dar lo mejor de mí por ti y por nosotros. Me hace muy feliz ver cómo te has vuelto parte de mi vida y de mi familia.\n\nMe encantas en cada detalle y nunca quiero dejar de enamorarte. Gracias por estos ocho meses tan bonitos; vamos por muchísimo más, siempre juntos. Te amo con todo mi corazón.',
  author: 'Tu Kevin ❤️',
};

// =========================================================================
// ✨ MES 9 — CONSTELACIÓN DE 12 ESTRELLAS (en forma de corazón)
// Cada estrella usa una foto de un día o momento completamente distinto
// =========================================================================
export const CONSTELLATION_STARS = [
  {
    num: 1,
    x: 50,
    y: 88,
    monthLabel: 'Momento 1',
    title: 'El inicio',
    message: 'Desde que llegaste, mis días tienen una luz distinta y motivos de sobra para sonreír.',
    image: foto1,
  },
  {
    num: 2,
    x: 32,
    y: 72,
    monthLabel: 'Momento 2',
    title: 'Nuestras miradas',
    message: 'Hay miradas que dicen mucho más que mil palabras, y la tuya siempre me enamora.',
    image: fotoOjos,
  },
  {
    num: 3,
    x: 17,
    y: 54,
    monthLabel: 'Momento 3',
    title: 'Primeras fotos',
    message: 'Cada pequeño detalle tuyo y tu forma de ser me fueron atrapando poco a poco.',
    image: foto3,
  },
  {
    num: 4,
    x: 12,
    y: 34,
    monthLabel: 'Momento 4',
    title: 'Ratos tranquilos',
    message: 'A tu lado no hace falta ningún plan grande; con estar contigo ya todo está bien.',
    image: foto15,
  },
  {
    num: 5,
    x: 21,
    y: 16,
    monthLabel: 'Momento 5',
    title: 'Mi paz',
    message: 'Contigo encontré un lugar seguro donde puedo reír, descansar y ser yo mismo.',
    image: foto11,
  },
  {
    num: 6,
    x: 38,
    y: 16,
    monthLabel: 'Momento 6',
    title: 'Día de campo',
    message: 'Las horas pasan volando cuando estoy contigo, y siempre me quedo con ganas de más.',
    image: foto7,
  },
  {
    num: 7,
    x: 50,
    y: 31,
    monthLabel: 'Momento 7',
    title: 'Noche especial',
    message: 'Verte arreglada y sonriendo esa noche fue de esos recuerdos que no se olvidan.',
    image: galaFoto,
  },
  {
    num: 8,
    x: 62,
    y: 16,
    monthLabel: 'Momento 8',
    title: 'Escapada juntos',
    message: 'Compartir días diferentes contigo me recuerda lo feliz que soy a tu lado.',
    image: glampingEspejo2,
  },
  {
    num: 9,
    x: 79,
    y: 16,
    monthLabel: 'Momento 9',
    title: 'En el camino',
    message: 'No importa a dónde vayamos, si voy contigo cualquier trayecto es mi favorito.',
    image: carroBeso,
  },
  {
    num: 10,
    x: 88,
    y: 34,
    monthLabel: 'Momento 10',
    title: 'Nuestro mirador',
    message: 'Admiro todo lo que eres y me llena de orgullo verte tan parte de mi vida.',
    image: miradorAbrazo,
  },
  {
    num: 11,
    x: 83,
    y: 54,
    monthLabel: 'Momento 11',
    title: 'Luces de diciembre',
    message: 'Pasear bajo las luces contigo hizo que este diciembre brillara todavía más.',
    image: navidadArcoBeso,
  },
  {
    num: 12,
    x: 68,
    y: 72,
    monthLabel: 'Momento 12',
    title: 'Mi cumpleaños',
    message: 'Celebrar mi cumple y despedir el año juntos fue el mejor regalo de todos.',
    image: cumple1,
  },
];

export const MONTH_9_LETTER = {
  title: '¡Felices 9 Meses!',
  subtitle: 'Nueve meses iluminando mi vida',
  message:
    'Mi princesa hermosa, ya son nueve meses juntos y además cerrando un diciembre inolvidable. Gracias por estar en mi vida, por celebrar conmigo mi cumpleaños, por cada paseo bajo las luces y por hacer que este año fuera tan bonito.\n\nAdmiro muchísimo la mujer que eres: lo inteligente, dedicada y linda que eres en todo lo que haces. Confío mucho en ti y sé que vas a cumplir todo lo que te propongas, llenando de orgullo a tu mamá y a todos los que te queremos.\n\nNunca olvides que siempre cuentas conmigo. Pase lo que pase, aquí estoy para apoyarte, cuidarte y celebrar contigo. Te amo con todo mi corazón y ojalá sigamos sumando muchísimos meses y años más.',
  author: 'Tu Kevin ❤️',
};

// =========================================================================
// 🎆 ESPECIAL FIN DE AÑO (2026 → 2027) — RECAP ESTILO TIKTOK
// =========================================================================
export const YEAR_RECAP_AUDIO = recapSong; // REEMPLAZAR si subes una canción nueva

export const YEAR_RECAP_SLIDES = [
  // Arranque suave
  { type: 'image', src: foto1,              label: 'Inicio 2026', caption: 'Donde todo comenzó' },
  { type: 'image', src: foto2,              label: 'Mes 1–2',     caption: 'Primeras sonrisas' },
  { type: 'image', src: foto5,              label: 'Mes 3–4',     caption: 'Más cerca cada día' },
  // Ráfaga rápida estilo TikTok (glamping -> carro -> mirador -> brindis -> diciembre: luces + mi cumple)
  { type: 'image', src: glampingEspejo1,    label: 'Escapada',    caption: 'Un día inolvidable' },
  { type: 'image', src: glampingEspejo3,    label: 'Escapada',    caption: 'Risas y paz' },
  { type: 'image', src: glampingAtardecer1, label: 'Atardecer',   caption: 'Tú y yo' },
  { type: 'image', src: carroBeso,          label: 'En camino',   caption: 'Besitos en el carro' },
  { type: 'image', src: carroSonrisa,       label: 'En camino',   caption: 'Mi lugar favorito' },
  { type: 'image', src: carroSelfie,        label: 'En camino',   caption: 'Siempre juntos' },
  { type: 'video', src: clipCorto1,         label: 'Video',       caption: 'Un instante contigo', durationMs: 1400 },
  { type: 'image', src: miradorBeso1,       label: 'Mirador',     caption: 'Contigo al infinito' },
  { type: 'image', src: miradorBeso2,       label: 'Mirador',     caption: 'Mi amor' },
  { type: 'image', src: miradorAbrazo,      label: 'Mirador',     caption: 'Mi equipo' },
  { type: 'image', src: glampingBrindis,    label: 'Brindis',     caption: 'Por nosotros 🥂' },
  { type: 'image', src: navidadOso1,        label: 'Diciembre',   caption: 'Luces de Navidad' },
  { type: 'image', src: navidadOso2,        label: 'Diciembre',   caption: 'Noche mágica' },
  { type: 'image', src: navidadTunel1,      label: 'Diciembre',   caption: 'Brillando juntos' },
  { type: 'image', src: navidadArco1,       label: 'Diciembre',   caption: 'Bajo las luces' },
  { type: 'image', src: navidadArco2,       label: 'Diciembre',   caption: 'Contigo todo brilla' },
  { type: 'image', src: navidadArcoBeso,    label: 'Diciembre',   caption: 'Mi princesa' },
  { type: 'image', src: navidadArbolArriba, label: 'Diciembre',   caption: 'Noches bonitas' },
  { type: 'image', src: navidadLuces1,      label: 'Diciembre',   caption: 'Paseos nocturnos' },
  { type: 'image', src: navidadLuces2,      label: 'Diciembre',   caption: 'Me encantas' },
  { type: 'image', src: navidadArbol1,      label: 'Diciembre',   caption: 'Nuestro árbol' },
  { type: 'image', src: navidadArbol2,      label: 'Diciembre',   caption: 'Más meses juntos' },
  { type: 'image', src: diciembreAbrazados, label: 'Diciembre',   caption: 'Abrazaditos' },
  { type: 'image', src: navidadSonrisas,    label: 'Diciembre',   caption: 'Tu sonrisa' },
  { type: 'image', src: cumple1,            label: 'Mi cumple',   caption: 'Celebrando mi cumple contigo 🎂' },
  { type: 'image', src: cumple2,            label: 'Mi cumple',   caption: 'Gracias por hacerlo tan especial' },
  { type: 'video', src: clipCorto2,         label: 'Video',       caption: 'Nuestro 2026 en movimiento', durationMs: 3200 },
  // Cierre emotivo y lento
  { type: 'image', src: glampingBrindis,    label: 'Brindis 2027', caption: 'Por todo lo que viene' },
  { type: 'image', src: postalNavidad,      label: '2026 → 2027',  caption: 'Feliz Navidad y Feliz Año Nuevo ❤️', fit: 'contain' },
];

export const NEW_YEAR_WISHES = [
  {
    icon: '🙏',
    title: 'Salud y paz para ti y los tuyos',
    text: 'Que Dios te llene de salud, tranquilidad y bendiciones junto a tu mamá durante todo el 2027.',
  },
  {
    icon: '✨',
    title: 'Cumplir cada meta',
    text: 'Tienes talento, fuerza y un corazón enorme. Sé que este nuevo año vas a alcanzar todo lo que te propongas.',
  },
  {
    icon: '💖',
    title: 'Muchos más capítulos juntos',
    text: 'Que el 2027 nos siga regalando abrazos, risas, viajes y muchos meses más construyendo nuestra historia.',
  },
];

export const NEW_YEAR_LETTER = {
  title: 'Feliz Año Nuevo 2027',
  subtitle: 'Gracias por mi mejor 2026',
  message:
    'Mi amor hermosa, se nos va el 2026 y sin duda lo mejor de todo el año fuiste tú. Gracias por cada sonrisa, cada abrazo, cada paseo y por compartir conmigo tantos momentos bonitos.\n\nPara este 2027 te deseo mucha salud, tranquilidad y ganas para seguir cumpliendo todo lo que sueñas. Que Dios te bendiga a ti y a tu mamá, y que les regale un año lleno de cosas buenas. Tú sabes que eres capaz de lograr todo, y yo siempre voy a estar aquí para apoyarte en lo que necesites.\n\nOjalá este nuevo año nos siga regalando muchos momentos felices juntos y pueda seguir viéndote sonreír muchos meses y años más. Feliz Año Nuevo, mi vida. Te amo con todo mi corazón.',
  author: 'Con todo mi amor, Kevin ❤️',
};
