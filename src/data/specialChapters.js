/**
 * ✦ DATOS CENTRALIZADOS: Mes 7, Mes 8, Mes 9 y Especial Fin de Año 2026 → 2027
 *
 * Todas las fotos, videos y música se importan desde `./media.js`.
 * Para editar textos o cambiar fotos/canciones de un capítulo, solo modifica este archivo.
 */

import { PHOTOS, VIDEOS, MUSIC } from './media';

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
    image: PHOTOS.escapadaCarroSonrisa,
    icon: '💃',
    label: 'Bailar contigo',
    phrase: 'Entre risas, música y miradas, siempre pienso lo mismo: qué suerte la mía de tenerte cerca.',
  },
  {
    id: 'm8-2',
    image: PHOTOS.escapadaGlampingEspejo1,
    icon: '🏡',
    label: 'En mi familia',
    phrase: 'Ver lo bien que te quieren en mi familia y lo natural que encajas en mi vida me llena de alegría.',
  },
  {
    id: 'm8-3',
    image: PHOTOS.escapadaCarroBeso,
    icon: '😍',
    label: 'Tu sonrisa',
    phrase: 'Me encantas en cada detalle: tus ojos, tu carita y esa sonrisa tuya que me ilumina cualquier día.',
  },
  {
    id: 'm8-4',
    image: PHOTOS.escapadaAtardecer2,
    icon: '✨',
    label: 'Orgulloso de ti',
    phrase: 'Admiro tu constancia, tu inteligencia y las ganas que le pones a todo. Nunca dudes de lo increíble que eres.',
  },
  {
    id: 'm8-5',
    image: PHOTOS.escapadaMiradorBeso1,
    icon: '🌄',
    label: 'Contigo siempre',
    phrase: 'De verdad no me imagino mis días sin ti. Me das mucha fuerza y eres en quien siempre confío.',
  },
  {
    id: 'm8-6',
    image: PHOTOS.escapadaBrindis,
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
    image: PHOTOS.inicioCarroGraciosa,
  },
  {
    num: 2,
    x: 32,
    y: 72,
    monthLabel: 'Momento 2',
    title: 'Nuestras miradas',
    message: 'Hay miradas que dicen mucho más que mil palabras, y la tuya siempre me enamora.',
    image: PHOTOS.detalleOjosRecorte,
  },
  {
    num: 3,
    x: 17,
    y: 54,
    monthLabel: 'Momento 3',
    title: 'Primeras fotos',
    message: 'Cada pequeño detalle tuyo y tu forma de ser me fueron atrapando poco a poco.',
    image: PHOTOS.inicioBuzoMorado,
  },
  {
    num: 4,
    x: 12,
    y: 34,
    monthLabel: 'Momento 4',
    title: 'Ratos tranquilos',
    message: 'A tu lado no hace falta ningún plan grande; con estar contigo ya todo está bien.',
    image: PHOTOS.inicioTardeCalida,
  },
  {
    num: 5,
    x: 21,
    y: 16,
    monthLabel: 'Momento 5',
    title: 'Mi paz',
    message: 'Contigo encontré un lugar seguro donde puedo reír, descansar y ser yo mismo.',
    image: PHOTOS.inicioBlancoNegro,
  },
  {
    num: 6,
    x: 38,
    y: 16,
    monthLabel: 'Momento 6',
    title: 'Día de campo',
    message: 'Las horas pasan volando cuando estoy contigo, y siempre me quedo con ganas de más.',
    image: PHOTOS.campoAcostados,
  },
  {
    num: 7,
    x: 50,
    y: 31,
    monthLabel: 'Momento 7',
    title: 'Noche especial',
    message: 'Verte arreglada y sonriendo esa noche fue de esos recuerdos que no se olvidan.',
    image: PHOTOS.galaCorbatinMenta,
  },
  {
    num: 8,
    x: 62,
    y: 16,
    monthLabel: 'Momento 8',
    title: 'Escapada juntos',
    message: 'Compartir días diferentes contigo me recuerda lo feliz que soy a tu lado.',
    image: PHOTOS.escapadaGlampingEspejo2,
  },
  {
    num: 9,
    x: 79,
    y: 16,
    monthLabel: 'Momento 9',
    title: 'En el camino',
    message: 'No importa a dónde vayamos, si voy contigo cualquier trayecto es mi favorito.',
    image: PHOTOS.escapadaCarroBeso,
  },
  {
    num: 10,
    x: 88,
    y: 34,
    monthLabel: 'Momento 10',
    title: 'Nuestro mirador',
    message: 'Admiro todo lo que eres y me llena de orgullo verte tan parte de mi vida.',
    image: PHOTOS.escapadaMiradorAbrazo,
  },
  {
    num: 11,
    x: 83,
    y: 54,
    monthLabel: 'Momento 11',
    title: 'Luces de diciembre',
    message: 'Pasear bajo las luces contigo hizo que este diciembre brillara todavía más.',
    image: PHOTOS.dicNavidadArcoBeso,
  },
  {
    num: 12,
    x: 68,
    y: 72,
    monthLabel: 'Momento 12',
    title: 'Mi cumpleaños',
    message: 'Celebrar mi cumple y despedir el año juntos fue el mejor regalo de todos.',
    image: PHOTOS.dicCumple1,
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
// (Activarlo cambiando `enableYearRecap: true` en src/config/appConfig.js)
// =========================================================================
export const YEAR_RECAP_AUDIO = MUSIC.songForMyLove; // REEMPLAZAR cuando agregues la canción de Año Nuevo en media.js

export const YEAR_RECAP_SLIDES = [
  // Arranque suave
  { type: 'image', src: PHOTOS.inicioCarroGraciosa,      label: 'Inicio 2026',  caption: 'Donde todo comenzó' },
  { type: 'image', src: PHOTOS.inicioMiradasOjos,        label: 'Mes 1–2',      caption: 'Primeras sonrisas' },
  { type: 'image', src: PHOTOS.campoSelfieBesito,        label: 'Mes 3–4',      caption: 'Más cerca cada día' },
  // Ráfaga rápida estilo TikTok
  { type: 'image', src: PHOTOS.escapadaGlampingEspejo1,  label: 'Escapada',     caption: 'Un día inolvidable' },
  { type: 'image', src: PHOTOS.escapadaGlampingEspejo3,  label: 'Escapada',     caption: 'Risas y paz' },
  { type: 'image', src: PHOTOS.escapadaAtardecer1,       label: 'Atardecer',    caption: 'Tú y yo' },
  { type: 'image', src: PHOTOS.escapadaCarroBeso,        label: 'En camino',    caption: 'Besitos en el carro' },
  { type: 'image', src: PHOTOS.escapadaCarroSonrisa,     label: 'En camino',    caption: 'Mi lugar favorito' },
  { type: 'image', src: PHOTOS.escapadaCarroSelfie,      label: 'En camino',    caption: 'Siempre juntos' },
  { type: 'video', src: VIDEOS.recapClipCorto,           label: 'Video',        caption: 'Un instante contigo', durationMs: 1400 },
  { type: 'image', src: PHOTOS.escapadaMiradorBeso1,     label: 'Mirador',      caption: 'Contigo al infinito' },
  { type: 'image', src: PHOTOS.escapadaMiradorBeso2,     label: 'Mirador',      caption: 'Mi amor' },
  { type: 'image', src: PHOTOS.escapadaMiradorAbrazo,    label: 'Mirador',      caption: 'Mi equipo' },
  { type: 'image', src: PHOTOS.escapadaBrindis,          label: 'Brindis',      caption: 'Por nosotros 🥂' },
  { type: 'image', src: PHOTOS.dicNavidadOso1,           label: 'Diciembre',    caption: 'Luces de Navidad' },
  { type: 'image', src: PHOTOS.dicNavidadOso2,           label: 'Diciembre',    caption: 'Noche mágica' },
  { type: 'image', src: PHOTOS.dicNavidadTunel,          label: 'Diciembre',    caption: 'Brillando juntos' },
  { type: 'image', src: PHOTOS.dicNavidadArco1,          label: 'Diciembre',    caption: 'Bajo las luces' },
  { type: 'image', src: PHOTOS.dicNavidadArco2,          label: 'Diciembre',    caption: 'Contigo todo brilla' },
  { type: 'image', src: PHOTOS.dicNavidadArcoBeso,       label: 'Diciembre',    caption: 'Mi princesa' },
  { type: 'image', src: PHOTOS.dicNavidadArbolArriba,    label: 'Diciembre',    caption: 'Noches bonitas' },
  { type: 'image', src: PHOTOS.dicNavidadLuces1,         label: 'Diciembre',    caption: 'Paseos nocturnos' },
  { type: 'image', src: PHOTOS.dicNavidadLuces2,         label: 'Diciembre',    caption: 'Me encantas' },
  { type: 'image', src: PHOTOS.dicNavidadArbol1,         label: 'Diciembre',    caption: 'Nuestro árbol' },
  { type: 'image', src: PHOTOS.dicNavidadArbol2,         label: 'Diciembre',    caption: 'Más meses juntos' },
  { type: 'image', src: PHOTOS.dicAbrazados,             label: 'Diciembre',    caption: 'Abrazaditos' },
  { type: 'image', src: PHOTOS.dicNavidadSonrisas,       label: 'Diciembre',    caption: 'Tu sonrisa' },
  { type: 'image', src: PHOTOS.dicCumple1,               label: 'Mi cumple',    caption: 'Celebrando mi cumple contigo 🎂' },
  { type: 'image', src: PHOTOS.dicCumple2,               label: 'Mi cumple',    caption: 'Gracias por hacerlo tan especial' },
  { type: 'video', src: VIDEOS.recapClipDestacado,       label: 'Video',        caption: 'Nuestro 2026 en movimiento', durationMs: 3200 },
  // Cierre emotivo y lento
  { type: 'image', src: PHOTOS.escapadaBrindis,          label: 'Brindis 2027', caption: 'Por todo lo que viene' },
  { type: 'image', src: PHOTOS.dicPostalNavidad,         label: '2026 → 2027',  caption: 'Feliz Navidad y Feliz Año Nuevo ❤️', fit: 'contain' },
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
