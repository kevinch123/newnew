# Para Mi Amor 💖

Aplicación web interactiva hecha con **React 19 + Vite 7 + Tailwind CSS** para celebrar cada mes juntos.

## Estructura del proyecto

```text
src/
├── App.jsx                 # Navegación entre capítulos y menú principal
├── main.jsx                # Punto de entrada de React
├── index.css               # Estilos globales y Tailwind
├── config/
│   └── appConfig.js        # Opciones globales y feature flags (ej. enableYearRecap)
├── data/
│   ├── media.js            # Catálogo único de imports (PHOTOS, VIDEOS, MUSIC)
│   └── specialChapters.js  # Contenido de Mes 7, Mes 8, Mes 9 y Fin de Año
├── assets/
│   ├── photos/             # Todas las fotos con nombres descriptivos
│   ├── videos/             # Videos cortos y recuerdos
│   └── music/              # Canciones importadas por Vite
└── components/
    ├── ui/                 # Componentes reutilizables (BackButton)
    ├── layout/             # Menús principales (Home, Journey, Memories)
    ├── chapters/           # Dinámicas mensuales (Scratch, Puzzle, Memory, Constellation, YearRecap)
    └── sections/           # Secciones fijas (Letters, Photos, Months, MusicPlayer, Reasons, etc.)
```

En `public/` viven los recursos estáticos de películas (`public/images/` y `public/audio/`), todos con nombres limpios sin espacios ni emojis.

## Convención de nombres en `src/assets/photos/`
- `inicio-*` — Primeras fotos juntos
- `campo-*` — Paseo de día de campo
- `detalle-*` — Recortes especiales
- `gala-*` — Noche especial / formal
- `escapada-*` — Glamping, carro, mirador y brindis
- `dic-*` — Diciembre (cumpleaños, luces de Navidad y postal)

## Cómo agregar un nuevo mes
1. Guarda las fotos optimizadas en `src/assets/photos/` usando un prefijo claro (ej. `mes10-*.jpg`).
2. Agrégalas a `src/data/media.js` dentro de `PHOTOS`.
3. Actualiza `src/data/specialChapters.js`, desbloquea el mes en `src/components/sections/Months.jsx` y añade la carta en `src/components/sections/Letters.jsx`.
4. Para activar el **Especial Fin de Año**, cambia `enableYearRecap: true` en `src/config/appConfig.js` (y reemplaza `YEAR_RECAP_AUDIO` cuando tengas la canción).

## Comandos
```bash
npm run dev      # Desarrollo local
npm run lint     # Validar ESLint
npm run build    # Compilar versión de producción
npm run preview  # Probar el build local
```
