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
// 🎆 ESPECIAL FIN DE AÑO (2026 → 2027) — RECAP ESTILO TIKTOK CON "JVKE - her"
// Duración de la canción: 02:52 (172s)
// Total del recorrido: ~02:40 (160s) con TODAS las 49 fotos + 7 videos
// (Activarlo cambiando `enableYearRecap: true` en src/config/appConfig.js)
// =========================================================================
export const YEAR_RECAP_AUDIO = MUSIC.jvkeHer;
export const YEAR_RECAP_SONG_LABEL = 'JVKE — her';

export const YEAR_RECAP_SLIDES = [
  // ── Acto 1: Intro suave y nostálgico (~21s) ──
  { type: 'image', src: PHOTOS.inicioCarroGraciosa,      label: 'Inicio 2026',  caption: 'Así empezó todo…',                  durationMs: 3600, motion: 'zoom-in' },
  { type: 'image', src: PHOTOS.inicioMiradasOjos,        label: 'Inicio 2026',  caption: 'Esas miradas que lo cambiaron todo', durationMs: 3200, motion: 'pan-left' },
  { type: 'image', src: PHOTOS.detalleOjosRecorte,       label: 'Inicio 2026',  caption: 'Tus ojitos',                        durationMs: 3000, motion: 'zoom-out' },
  { type: 'image', src: PHOTOS.inicioBuzoMorado,         label: 'Primeros días', caption: 'Primeras fotos juntos',            durationMs: 3200, motion: 'pan-right' },
  { type: 'image', src: PHOTOS.inicioCollageImportante,  label: 'Primeros días', caption: 'Desde el inicio fuiste importante', durationMs: 3400, motion: 'zoom-in' },
  { type: 'image', src: PHOTOS.inicioBlancoNegro,        label: 'Mi paz',       caption: 'Contigo todo se siente en calma',   durationMs: 3400, motion: 'zoom-out' },

  // ── Acto 2: Tardes y Día de campo (~30s) ──
  { type: 'image', src: PHOTOS.inicioTardeVerde,         label: 'Tardes',       caption: 'Momentos sencillos, recuerdos eternos', durationMs: 2600, motion: 'pan-left' },
  { type: 'image', src: PHOTOS.inicioTardeCalida,        label: 'Tardes',       caption: 'Tu carita y tu luz',                durationMs: 2600, motion: 'zoom-in' },
  { type: 'video', src: VIDEOS.recuerdo01,               label: 'Recuerdo',     caption: 'Un pedacito de nosotros',           durationMs: 4200 },
  { type: 'image', src: PHOTOS.campoSelfieBesito,        label: 'Día de campo', caption: 'Aventuras juntos',                  durationMs: 2400, motion: 'pan-right' },
  { type: 'image', src: PHOTOS.campoSonriendoCerca,      label: 'Día de campo', caption: 'Risas que nunca olvido',            durationMs: 2200, motion: 'zoom-in' },
  { type: 'image', src: PHOTOS.campoAcostados,           label: 'Día de campo', caption: 'El tiempo vuela contigo',           durationMs: 2400, motion: 'pan-left' },
  { type: 'image', src: PHOTOS.campoAbrazadosSombra,     label: 'Día de campo', caption: 'Mi lugar seguro',                   durationMs: 2400, motion: 'zoom-out' },
  { type: 'image', src: PHOTOS.campoJuntosPasto,         label: 'Día de campo', caption: 'Siempre a tu lado',                 durationMs: 2200, motion: 'zoom-in' },
  { type: 'image', src: PHOTOS.campoChaquetaCafe,        label: 'Día de campo', caption: 'Mi persona favorita',               durationMs: 2200, motion: 'pan-right' },
  { type: 'image', src: PHOTOS.campoBesoMejilla,         label: 'Día de campo', caption: 'Un besito más',                     durationMs: 2400, motion: 'zoom-in' },
  { type: 'image', src: PHOTOS.detalleJuntosCampo,       label: 'Día de campo', caption: 'Qué bien nos vemos juntos',         durationMs: 2600, motion: 'zoom-out' },
  { type: 'video', src: VIDEOS.recuerdo02,               label: 'Recuerdo',     caption: 'Más sonrisas contigo',              durationMs: 4200 },

  // ── Acto 3: Noche especial / Gala (~14s) ──
  { type: 'image', src: PHOTOS.galaSelfieJuntos,         label: 'Noche especial', caption: 'Esa noche inolvidable',           durationMs: 2400, motion: 'zoom-in' },
  { type: 'image', src: PHOTOS.galaCorbatinMenta,        label: 'Noche especial', caption: 'Qué hermosa te veías',            durationMs: 2800, motion: 'pan-left' },
  { type: 'image', src: PHOTOS.galaSonriendo,            label: 'Noche especial', caption: 'Mi pareja favorita',              durationMs: 2400, motion: 'zoom-out' },
  { type: 'image', src: PHOTOS.galaAbrazados,            label: 'Noche especial', caption: 'Contigo todo brilla más',         durationMs: 2600, motion: 'zoom-in' },
  { type: 'video', src: VIDEOS.recapClipCorto,           label: 'Clip',           caption: 'Un segundo contigo',              durationMs: 2800 },

  // ── Acto 4: Escapada + ráfaga TikTok (~31s) ──
  { type: 'image', src: PHOTOS.escapadaGlampingEspejo1,  label: 'Escapada',     caption: 'Un día espectacular',               durationMs: 2200, motion: 'zoom-in' },
  { type: 'image', src: PHOTOS.escapadaGlampingEspejo2,  label: 'Escapada',     caption: 'Solo tú y yo',                      durationMs: 1800, motion: 'pan-right', flash: 'fast' },
  { type: 'image', src: PHOTOS.escapadaGlampingEspejo3,  label: 'Escapada',     caption: 'Risas y tranquilidad',              durationMs: 1800, motion: 'zoom-out',  flash: 'fast' },
  { type: 'video', src: VIDEOS.recuerdo03,               label: 'Recuerdo',     caption: 'Momentos que se quedan',            durationMs: 4000 },
  { type: 'image', src: PHOTOS.escapadaAtardecer1,       label: 'Atardecer',    caption: 'Atardeceres contigo',               durationMs: 2200, motion: 'pan-left' },
  { type: 'image', src: PHOTOS.escapadaAtardecer2,       label: 'Atardecer',    caption: 'Tu mirada al caer la noche',        durationMs: 2200, motion: 'zoom-in' },
  { type: 'image', src: PHOTOS.escapadaCarroBeso,        label: 'En camino',    caption: 'Besitos en el carro',               durationMs: 1100, motion: 'zoom-in',   flash: 'fast' },
  { type: 'image', src: PHOTOS.escapadaCarroSonrisa,     label: 'En camino',    caption: 'Tu sonrisa',                        durationMs: 1100, motion: 'pan-right', flash: 'fast' },
  { type: 'image', src: PHOTOS.escapadaCarroSelfie,      label: 'En camino',    caption: 'Cualquier camino contigo',          durationMs: 1100, motion: 'zoom-out',  flash: 'fast' },
  { type: 'video', src: VIDEOS.recuerdo04,               label: 'Recuerdo',     caption: 'Aventuras sin fin',                 durationMs: 3800 },
  { type: 'image', src: PHOTOS.escapadaMiradorBeso1,     label: 'Mirador',      caption: 'Nuestro mirador',                   durationMs: 1400, motion: 'zoom-in',   flash: 'fast' },
  { type: 'image', src: PHOTOS.escapadaMiradorBeso2,     label: 'Mirador',      caption: 'Te amo demasiado',                  durationMs: 1400, motion: 'pan-left',  flash: 'fast' },
  { type: 'image', src: PHOTOS.escapadaMiradorAbrazo,    label: 'Mirador',      caption: 'El mejor equipo',                   durationMs: 2200, motion: 'zoom-out' },
  { type: 'image', src: PHOTOS.escapadaBrindis,          label: 'Brindis',      caption: 'Por muchos años más 🥂',            durationMs: 2800, motion: 'zoom-in' },

  // ── Acto 5: Diciembre — Luces, Cumpleaños y Video destacado (~44s) ──
  { type: 'image', src: PHOTOS.dicNavidadLuces1,         label: 'Diciembre',    caption: 'Luces de Navidad contigo',          durationMs: 1900, motion: 'pan-right' },
  { type: 'image', src: PHOTOS.dicNavidadLuces2,         label: 'Diciembre',    caption: 'Paseos nocturnos',                  durationMs: 1500, motion: 'zoom-in',   flash: 'fast' },
  { type: 'image', src: PHOTOS.dicNavidadOso1,           label: 'Diciembre',    caption: 'Noche mágica',                      durationMs: 1600, motion: 'pan-left',  flash: 'fast' },
  { type: 'image', src: PHOTOS.dicNavidadOso2,           label: 'Diciembre',    caption: 'Brillando juntos',                  durationMs: 1500, motion: 'zoom-out',  flash: 'fast' },
  { type: 'image', src: PHOTOS.dicNavidadTunel,          label: 'Diciembre',    caption: 'Túnel de luces',                    durationMs: 1900, motion: 'zoom-in' },
  { type: 'image', src: PHOTOS.dicNavidadArco1,          label: 'Diciembre',    caption: 'Bajo los arcos',                    durationMs: 1400, motion: 'pan-right', flash: 'fast' },
  { type: 'image', src: PHOTOS.dicNavidadArco2,          label: 'Diciembre',    caption: 'Me encantas',                       durationMs: 1400, motion: 'zoom-in',   flash: 'fast' },
  { type: 'image', src: PHOTOS.dicNavidadArcoBeso,       label: 'Diciembre',    caption: 'Mi princesa hermosa',               durationMs: 2400, motion: 'zoom-out' },
  { type: 'image', src: PHOTOS.dicNavidadArbolArriba,    label: 'Diciembre',    caption: 'Navidad a tu lado',                 durationMs: 1600, motion: 'pan-left',  flash: 'fast' },
  { type: 'image', src: PHOTOS.dicNavidadArbol1,         label: 'Diciembre',    caption: 'Nuestro árbol',                     durationMs: 1500, motion: 'zoom-in',   flash: 'fast' },
  { type: 'image', src: PHOTOS.dicNavidadArbol2,         label: 'Diciembre',    caption: 'Qué bonito diciembre',              durationMs: 1500, motion: 'pan-right', flash: 'fast' },
  { type: 'image', src: PHOTOS.dicAbrazados,             label: 'Diciembre',    caption: 'Abrazaditos siempre',               durationMs: 2400, motion: 'zoom-in' },
  { type: 'image', src: PHOTOS.dicNavidadSonrisas,       label: 'Diciembre',    caption: 'Tu sonrisa lo es todo',             durationMs: 2200, motion: 'zoom-out' },
  { type: 'video', src: VIDEOS.recuerdo05,               label: 'Recuerdo',     caption: 'Todo lo que vivimos este año',      durationMs: 5200 },
  { type: 'image', src: PHOTOS.dicCumple1,               label: 'Mi cumple',    caption: 'Celebrando mi cumple contigo 🎂',   durationMs: 2600, motion: 'zoom-in' },
  { type: 'image', src: PHOTOS.dicCumple2,               label: 'Mi cumple',    caption: 'Gracias por hacerlo inolvidable',   durationMs: 2200, motion: 'pan-left' },
  { type: 'image', src: PHOTOS.dicCumple3,               label: 'Mi cumple',    caption: 'El mejor regalo fuiste tú',         durationMs: 2400, motion: 'zoom-out' },
  { type: 'video', src: VIDEOS.recapClipDestacado,       label: '2026',         caption: 'Nuestro 2026 en movimiento',        durationMs: 6500 },

  // ── Acto 6: Clímax lento y despedida del año (~17s) ──
  { type: 'image', src: PHOTOS.escapadaMiradorBeso1,     label: 'Siempre',      caption: 'Gracias por existir en mi vida',    durationMs: 3600, motion: 'zoom-in',  climax: true },
  { type: 'image', src: PHOTOS.escapadaBrindis,          label: 'Brindis 2027', caption: 'Por todo lo que viene juntos 🥂',   durationMs: 3800, motion: 'zoom-out', climax: true },
  { type: 'image', src: PHOTOS.dicPostalNavidad,         label: '2026 → 2027',  caption: 'Feliz Año Nuevo, mi amor ❤️',       durationMs: 6200, fit: 'contain',  climax: true },
];

export const NEW_YEAR_GRAPES_KEVIN = [
  {
    id: 'k1',
    num: 1,
    owner: 'kevin',
    icon: '🙏',
    title: 'Salud y bendiciones',
    text: 'Que Dios siempre te cuide a ti y a tu mamá, y les regale un 2027 tranquilo y lleno de salud.',
  },
  {
    id: 'k2',
    num: 2,
    owner: 'kevin',
    icon: '✨',
    title: 'Tus metas y triunfos',
    text: 'Verte avanzar, crecer y cumplir todo lo que sueñas, porque sé el potencial enorme que tienes.',
  },
  {
    id: 'k3',
    num: 3,
    owner: 'kevin',
    icon: '🌅',
    title: 'Más momentos juntos',
    text: 'Seguir sumando risas, paseos, abrazos y noches bonitas como las de este año.',
  },
  {
    id: 'k4',
    num: 4,
    owner: 'kevin',
    icon: '💞',
    title: 'Nunca alejarnos',
    text: 'Que sepamos cuidar lo nuestro siempre y que nada nos llegue a separar.',
  },
  {
    id: 'k5',
    num: 5,
    owner: 'kevin',
    icon: '🤝',
    title: 'Mi apoyo siempre',
    text: 'Que nunca olvides que aquí tienes a alguien que siempre te va a apoyar y estar para ti.',
  },
  {
    id: 'k6',
    num: 6,
    owner: 'kevin',
    icon: '🥂',
    title: 'Muchos años más',
    text: 'Seguir recibiendo muchos meses, cumpleaños y años nuevos juntos, mi vida.',
  },
];

export const NEW_YEAR_LETTER = {
  title: 'Feliz Año Nuevo 2027',
  subtitle: 'El único final que quiero vivir contigo',
  message:
    'Mi dulce princesa, se nos va el 2026 y sin duda lo mejor de todo el año fuiste tú. Honestamente no tengo palabras para agradecerte todo lo que haces y has hecho por mí: cada sonrisa, cada abrazo, cada paseo, tu apoyo y ese amor tan bonito que valoro con todo mi corazón y que nunca quisiera perder.\n\nEres ese rayito de luz que me da ganas de seguir cada día, la persona que con un simple mensaje de buenos días me alegra la mañana y con un mensaje de buenas noches me manda a dormir feliz. Hoy es el final de un año, pero es el único final que quiero vivir contigo; porque si me pongo a pensar en finales, nunca quisiera que tú y yo tengamos uno.\n\nQuiero seguir compartiendo muchos más momentos a tu lado y cuidar siempre lo nuestro para que nada nos aleje. Veo tanto potencial en ti y me encantaría estar ahí viendo cómo avanzas y consigues todo lo que quieres, siendo parte de cada uno de tus triunfos.\n\nPara este 2027 te deseo mucha salud, tranquilidad y ganas para seguir cumpliendo todo lo que sueñas. Que Dios te bendiga a ti y a tu mamá y les regale un año lleno de cosas buenas. Nunca dudes ni olvides que tienes a alguien que siempre te va a apoyar y que daría todo por ti. Ojalá sigamos sumando muchos meses y años más juntos. Feliz Año Nuevo, mi vida. Te amo con todo mi corazón.',
  author: 'Con todo mi amor, Kevin ❤️',
};
