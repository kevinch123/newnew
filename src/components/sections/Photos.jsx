import { useState, useEffect, useRef } from 'react';
import BackButton from '../ui/BackButton';
import { PHOTOS } from '../../data/media';

// ============================================================
// Rotaciones alternas para el efecto de fotos polaroid
// ============================================================
const ROTACIONES = [-2, 1.5, -1, 2.5, -1.8, 1, -2.5, 1.2, -0.8, 2, -1.5, 0.8, -2, 1.8, -1.2];

const CATEGORIES = [
  { key: 'todas',    label: 'Todas' },
  { key: 'inicio',   label: 'Inicio' },
  { key: 'campo',    label: 'Día de campo' },
  { key: 'gala',     label: 'Gala' },
  { key: 'escapada', label: 'Escapada' },
  { key: 'dic',      label: 'Diciembre' },
];

// Álbum completo — todas las fotos organizadas en src/data/media.js
const GALLERY_PHOTOS = [
  // ── Inicio ──
  { image: PHOTOS.inicioCarroGraciosa,     text: 'Tú y yo ❤️',               category: 'inicio' },
  { image: PHOTOS.inicioMiradasOjos,       text: 'Nuestras miradas ✨',       category: 'inicio' },
  { image: PHOTOS.detalleOjosRecorte,      text: 'Esos ojitos 👀',           category: 'inicio' },
  { image: PHOTOS.inicioBuzoMorado,        text: 'Primeras fotos 🌸',        category: 'inicio' },
  { image: PHOTOS.inicioCollageImportante, text: 'Eres importante 💗',       category: 'inicio' },
  { image: PHOTOS.inicioBlancoNegro,       text: 'Mi paz contigo 🖤',        category: 'inicio' },
  { image: PHOTOS.inicioTardeVerde,        text: 'Tarde bonita 🌿',          category: 'inicio' },
  { image: PHOTOS.inicioTardeCalida,       text: 'Ratos tranquilos ✨',       category: 'inicio' },

  // ── Día de campo ──
  { image: PHOTOS.campoSelfieBesito,       text: 'Aventuras juntos 💋',      category: 'campo' },
  { image: PHOTOS.campoSonriendoCerca,     text: 'Risas compartidas 😄',     category: 'campo' },
  { image: PHOTOS.campoAcostados,          text: 'Nuestro día 🌿',           category: 'campo' },
  { image: PHOTOS.campoAbrazadosSombra,    text: 'Momentos especiales 💕',   category: 'campo' },
  { image: PHOTOS.campoJuntosPasto,        text: 'Juntos siempre ☀️',        category: 'campo' },
  { image: PHOTOS.campoChaquetaCafe,       text: 'Mi persona favorita 🤍',   category: 'campo' },
  { image: PHOTOS.campoBesoMejilla,        text: 'Un besito más 😘',         category: 'campo' },
  { image: PHOTOS.detalleJuntosCampo,      text: 'Sonrisas del día 😊',      category: 'campo' },

  // ── Gala / noche especial ──
  { image: PHOTOS.galaSelfieJuntos,        text: 'Noche especial ✨',         category: 'gala' },
  { image: PHOTOS.galaCorbatinMenta,       text: 'Qué guapos 💫',            category: 'gala' },
  { image: PHOTOS.galaSonriendo,           text: 'Mi pareja favorita 🌹',    category: 'gala' },
  { image: PHOTOS.galaAbrazados,           text: 'Para recordar 💖',         category: 'gala' },

  // ── Escapada (glamping, carro, mirador, brindis) ──
  { image: PHOTOS.escapadaGlampingEspejo1, text: 'Nuestra escapada 🏡',      category: 'escapada' },
  { image: PHOTOS.escapadaGlampingEspejo2, text: 'Solo tú y yo ✨',           category: 'escapada' },
  { image: PHOTOS.escapadaGlampingEspejo3, text: 'Qué buen día 🌙',          category: 'escapada' },
  { image: PHOTOS.escapadaAtardecer1,      text: 'Atardecer contigo 🌅',     category: 'escapada' },
  { image: PHOTOS.escapadaAtardecer2,      text: 'Noche de calma 💫',        category: 'escapada' },
  { image: PHOTOS.escapadaBrindis,         text: 'Por nosotros 🥂',          category: 'escapada' },
  { image: PHOTOS.escapadaCarroBeso,       text: 'Besito en camino 💋',      category: 'escapada' },
  { image: PHOTOS.escapadaCarroSonrisa,    text: 'Tu sonrisa 😍',            category: 'escapada' },
  { image: PHOTOS.escapadaCarroSelfie,     text: 'Viajando juntos 🚗',       category: 'escapada' },
  { image: PHOTOS.escapadaMiradorBeso1,    text: 'Nuestro mirador 🌄',       category: 'escapada' },
  { image: PHOTOS.escapadaMiradorBeso2,    text: 'Amor de mi vida ❤️',       category: 'escapada' },
  { image: PHOTOS.escapadaMiradorAbrazo,   text: 'Mi equipo siempre 🤗',     category: 'escapada' },

  // ── Diciembre (luces, cumpleaños y postal) ──
  { image: PHOTOS.dicNavidadLuces1,        text: 'Luces de diciembre ✨',     category: 'dic' },
  { image: PHOTOS.dicNavidadLuces2,        text: 'Paseo nocturno 🌟',        category: 'dic' },
  { image: PHOTOS.dicNavidadOso1,          text: 'Noche mágica 🎄',          category: 'dic' },
  { image: PHOTOS.dicNavidadOso2,          text: 'Brillando juntos 💫',      category: 'dic' },
  { image: PHOTOS.dicNavidadTunel,         text: 'Túnel de luces 💙',        category: 'dic' },
  { image: PHOTOS.dicNavidadArco1,         text: 'Bajo los arcos ✨',         category: 'dic' },
  { image: PHOTOS.dicNavidadArco2,         text: 'Contigo todo brilla 🌟',   category: 'dic' },
  { image: PHOTOS.dicNavidadArcoBeso,      text: 'Mi princesa 😘',           category: 'dic' },
  { image: PHOTOS.dicNavidadArbolArriba,   text: 'Diciembre contigo 🎁',     category: 'dic' },
  { image: PHOTOS.dicNavidadArbol1,        text: 'Nuestro árbol 🎄',         category: 'dic' },
  { image: PHOTOS.dicNavidadArbol2,        text: 'Felices juntos ❤️',        category: 'dic' },
  { image: PHOTOS.dicAbrazados,            text: 'Abrazaditos 🤗',           category: 'dic' },
  { image: PHOTOS.dicNavidadSonrisas,      text: 'Tu sonrisa bonita 😊',     category: 'dic' },
  { image: PHOTOS.dicCumple1,              text: 'Mi cumple contigo 🎂',     category: 'dic' },
  { image: PHOTOS.dicCumple2,              text: 'Gracias por estar 🎉',     category: 'dic' },
  { image: PHOTOS.dicCumple3,              text: 'Qué gran noche 💙',        category: 'dic' },
  { image: PHOTOS.dicPostalNavidad,        text: 'Feliz Navidad ❤️',         category: 'dic' },
];

const PHOTO_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500&family=Cormorant+Garamond:ital,wght@0,300;1,300&family=Jost:wght@200;300;400&display=swap');

  @keyframes fadeUpPhoto {
    from { opacity: 0; transform: translateY(18px) rotate(var(--rot)); }
    to   { opacity: 1; transform: translateY(0)    rotate(var(--rot)); }
  }
  @keyframes riseGold {
    0%   { opacity: 0;   transform: translateY(0) scale(0.5); }
    10%  { opacity: 0.5; }
    80%  { opacity: 0.2; }
    100% { opacity: 0;   transform: translateY(-160px) scale(1.5) translateX(var(--drift)); }
  }

  .polaroid {
    background: #fefefe;
    padding: 12px 12px 52px;
    border-radius: 2px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.3);
    transform: rotate(var(--rot));
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    cursor: zoom-in;
    animation: fadeUpPhoto 0.55s var(--delay) ease both;
    position: relative;
  }
  .polaroid:hover {
    transform: rotate(0deg) scale(1.04);
    box-shadow: 0 12px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,168,76,0.3);
    z-index: 10;
  }
  .polaroid img {
    width: 100%;
    aspect-ratio: 1/1;
    object-fit: cover;
    display: block;
    filter: sepia(8%) contrast(1.05);
  }
  .polaroid .caption {
    position: absolute;
    bottom: 10px; left: 0; right: 0;
    text-align: center;
    font-family: 'Caveat', cursive;
    font-size: 17px;
    color: #3a3a3a;
    letter-spacing: 0.3px;
  }

  .washi {
    position: absolute;
    top: -10px; left: 50%; transform: translateX(-50%) rotate(-1deg);
    width: 60px; height: 20px;
    background: linear-gradient(135deg, rgba(201,168,76,0.55), rgba(240,208,128,0.45));
    border-radius: 1px;
    pointer-events: none;
    z-index: 2;
  }

  .p-gold {
    position: absolute;
    border-radius: 50%;
    background: #c9a84c;
    opacity: 0;
    animation: riseGold var(--dur) var(--delay2) infinite ease-in;
  }
`;

export default function Photos({ onBack }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('todas');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const particlesRef = useRef(null);

  const visiblePhotos = activeCategory === 'todas'
    ? GALLERY_PHOTOS
    : GALLERY_PHOTOS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!document.getElementById('photo-styles')) {
      const s = document.createElement('style');
      s.id = 'photo-styles';
      s.textContent = PHOTO_STYLES;
      document.head.appendChild(s);
    }

    const t = setTimeout(() => setIsVisible(true), 80);

    const container = particlesRef.current;
    if (container) {
      container.innerHTML = '';
      for (let i = 0; i < 18; i++) {
        const p = document.createElement('div');
        p.className = 'p-gold';
        const sz = 1 + Math.random() * 2;
        p.style.cssText = `
          width:${sz}px;height:${sz}px;
          left:${Math.random()*100}%;bottom:${Math.random()*30}%;
          --dur:${(5+Math.random()*5).toFixed(1)}s;
          --delay2:${(Math.random()*7).toFixed(1)}s;
          --drift:${((Math.random()-0.5)*50).toFixed(0)}px;
        `;
        container.appendChild(p);
      }
    }
    return () => {
      clearTimeout(t);
      if (container) container.innerHTML = '';
    };
  }, []);

  // Controles de teclado en el visor ampliado
  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % visiblePhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const handleCategoryChange = (key) => {
    setActiveCategory(key);
    setLightboxIndex(null);
  };

  const currentLightboxPhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0608',
      position: 'relative',
      overflowX: 'hidden',
      paddingBottom: '80px',
    }}>
      {/* Fondo */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 70% 50% at 15% 10%, rgba(92,26,42,0.3) 0%, transparent 55%),
          radial-gradient(ellipse 60% 50% at 85% 85%, rgba(60,20,35,0.2) 0%, transparent 55%)
        `,
      }} />

      {/* Línea dorada superior */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: '1px', zIndex: 20,
        background: 'linear-gradient(90deg, transparent, #c9a84c 30%, #f0d080 50%, #c9a84c 70%, transparent)',
      }} />

      {/* Partículas */}
      <div ref={particlesRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }} />

      {/* Botón volver */}
      <BackButton onClick={onBack} style={{ position: 'fixed', top: '16px', left: '16px' }} />

      {/* Header */}
      <div style={{
        textAlign: 'center',
        padding: '72px 20px 28px',
        position: 'relative', zIndex: 2,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
        transition: 'all 0.7s ease',
      }}>
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '11px', letterSpacing: '6px', textTransform: 'uppercase',
          color: 'rgba(201,168,76,0.55)', marginBottom: '10px',
        }}>
          ✦ &nbsp; {GALLERY_PHOTOS.length} recuerdos guardados &nbsp; ✦
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(28px, 6vw, 48px)',
          fontWeight: 300, fontStyle: 'italic',
          background: 'linear-gradient(135deg, #c9a84c, #f5e09a 45%, #c9a84c)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          margin: '0 0 22px',
        }}>
          Momentos contigo 📸
        </h1>

        {/* Filtros por momento */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px',
          maxWidth: '720px',
          margin: '0 auto',
        }}>
          {CATEGORIES.map((cat) => {
            const count = cat.key === 'todas'
              ? GALLERY_PHOTOS.length
              : GALLERY_PHOTOS.filter((p) => p.category === cat.key).length;
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => handleCategoryChange(cat.key)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '999px',
                  border: isActive ? '1px solid #f5e09a' : '1px solid rgba(201,168,76,0.28)',
                  background: isActive ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.03)',
                  color: isActive ? '#f5e09a' : 'rgba(255,255,255,0.65)',
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '12px',
                  letterSpacing: '0.5px',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Galería polaroid */}
      <div style={{
        position: 'relative', zIndex: 2,
        maxWidth: '1100px', margin: '18px auto 0',
        padding: '0 20px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
        gap: '38px 26px',
      }}>
        {visiblePhotos.map((photo, index) => (
          <div
            key={`${activeCategory}-${index}`}
            style={{ position: 'relative' }}
          >
            <div className="washi" />
            <div
              className="polaroid"
              onClick={() => setLightboxIndex(index)}
              style={{
                '--rot': `${ROTACIONES[index % ROTACIONES.length]}deg`,
                '--delay': `${Math.min(index * 28, 420)}ms`,
              }}
            >
              <img src={photo.image} alt={photo.text} loading="lazy" />
              <p className="caption">{photo.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Mensaje final */}
      <div style={{
        textAlign: 'center', marginTop: '64px',
        position: 'relative', zIndex: 2,
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 1.2s 0.4s ease',
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '12px',
          marginBottom: '16px',
        }}>
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4))' }} />
          <div style={{ width: '5px', height: '5px', background: '#c9a84c', transform: 'rotate(45deg)' }} />
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, rgba(201,168,76,0.4), transparent)' }} />
        </div>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(15px, 3vw, 20px)',
          color: 'rgba(201,168,76,0.5)',
        }}>
          "Coleccionando momentos a tu lado..."
        </p>
      </div>

      {/* Visor ampliado (Lightbox) */}
      {currentLightboxPhoto && (
        <div
          onClick={() => setLightboxIndex(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(8,3,6,0.94)',
            backdropFilter: 'blur(10px)',
            zIndex: 80,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            aria-label="Cerrar foto"
            style={{
              position: 'fixed',
              top: '18px',
              right: '18px',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              border: '1px solid rgba(201,168,76,0.45)',
              background: 'rgba(15,6,8,0.8)',
              color: '#f5e09a',
              fontSize: '18px',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>

          <img
            src={currentLightboxPhoto.image}
            alt={currentLightboxPhoto.text}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 'min(92vw, 520px)',
              maxHeight: '72vh',
              borderRadius: '14px',
              border: '1.5px solid rgba(245,224,154,0.55)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.85)',
              objectFit: 'contain',
            }}
          />

          <p style={{
            fontFamily: "'Caveat', cursive",
            fontSize: '24px',
            color: '#f5e09a',
            margin: '14px 0 12px',
          }}>
            {currentLightboxPhoto.text}
          </p>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{ display: 'flex', alignItems: 'center', gap: '16px' }}
          >
            <button
              onClick={() => setLightboxIndex((prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length)}
              aria-label="Foto anterior"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid rgba(201,168,76,0.4)',
                background: 'rgba(255,255,255,0.06)',
                color: '#f5e09a',
                fontSize: '18px',
                cursor: 'pointer',
              }}
            >
              ‹
            </button>
            <span style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.6)', letterSpacing: '2px' }}>
              {lightboxIndex + 1} / {visiblePhotos.length}
            </span>
            <button
              onClick={() => setLightboxIndex((prev) => (prev + 1) % visiblePhotos.length)}
              aria-label="Siguiente foto"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid rgba(201,168,76,0.4)',
                background: 'rgba(255,255,255,0.06)',
                color: '#f5e09a',
                fontSize: '18px',
                cursor: 'pointer',
              }}
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
