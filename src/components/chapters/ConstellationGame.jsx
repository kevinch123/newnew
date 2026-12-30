import { useState, useEffect } from 'react';
import { CONSTELLATION_STARS, MONTH_9_LETTER } from '../../data/specialChapters';

const CONSTELLATION_CSS = `
  @keyframes conTwinkle {
    0%, 100% { opacity: 0.25; transform: scale(0.9); }
    50%      { opacity: 0.9;  transform: scale(1.2); }
  }
  @keyframes conPulseTarget {
    0%, 100% { box-shadow: 0 0 0 0 rgba(245,224,154,0.55), 0 0 18px rgba(201,168,76,0.7); }
    50%      { box-shadow: 0 0 0 12px rgba(245,224,154,0), 0 0 28px rgba(245,224,154,0.95); }
  }
  @keyframes conFadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes conShimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  .con-shimmer {
    background: linear-gradient(105deg, #c9a84c 0%, #f5e09a 35%, #e8c35a 50%, #f5e09a 65%, #b8882a 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: conShimmer 4s linear infinite;
  }
`;

// Estrellas de fondo fijas (evita re-aleatorizar en cada render)
const BG_TWINKLES = Array.from({ length: 38 }, (_, i) => ({
  id: i,
  left: `${(i * 29 + 7) % 98}%`,
  top: `${(i * 19 + 11) % 96}%`,
  size: `${1 + (i % 3)}px`,
  delay: `${(i % 7) * 0.45}s`,
  dur: `${2.2 + (i % 4) * 0.7}s`,
}));

export default function ConstellationGame({ onNext, onComplete, onBack, nextLabel }) {
  const [litCount, setLitCount] = useState(0);
  const [selectedNum, setSelectedNum] = useState(null);
  const [showLetterModal, setShowLetterModal] = useState(false);
  const [zoomedPhoto, setZoomedPhoto] = useState(null);

  const isCompleted = litCount >= CONSTELLATION_STARS.length;
  const activeStar = selectedNum
    ? CONSTELLATION_STARS.find((s) => s.num === selectedNum)
    : null;

  useEffect(() => {
    if (!document.getElementById('constellation-css')) {
      const style = document.createElement('style');
      style.id = 'constellation-css';
      style.textContent = CONSTELLATION_CSS;
      document.head.appendChild(style);
    }
  }, []);

  const handleStarClick = (star) => {
    if (star.num === litCount + 1) {
      const nextLit = litCount + 1;
      setLitCount(nextLit);
      setSelectedNum(star.num);
      if (nextLit === CONSTELLATION_STARS.length) {
        setTimeout(() => setShowLetterModal(true), 1100);
      }
    } else if (star.num <= litCount) {
      setSelectedNum(star.num);
    }
  };

  const handleExit = () => {
    if (onBack) onBack();
    else if (onComplete) onComplete();
  };

  // Segmentos de línea entre estrellas encendidas
  const lineSegments = [];
  for (let i = 0; i < litCount - 1; i++) {
    lineSegments.push([CONSTELLATION_STARS[i], CONSTELLATION_STARS[i + 1]]);
  }
  if (isCompleted) {
    // Cerrar el contorno completo del corazón
    lineSegments.push([CONSTELLATION_STARS[CONSTELLATION_STARS.length - 1], CONSTELLATION_STARS[0]]);
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'radial-gradient(ellipse 90% 60% at 50% 25%, #230c18 0%, #0d050c 55%, #070308 100%)',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px 16px 32px',
      fontFamily: "'Jost', sans-serif",
      color: '#fff',
      overflowY: 'auto',
      overflowX: 'hidden',
    }}>
      {/* Estrellas parpadeantes */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }}>
        {BG_TWINKLES.map((t) => (
          <div
            key={t.id}
            style={{
              position: 'absolute',
              left: t.left,
              top: t.top,
              width: t.size,
              height: t.size,
              borderRadius: '50%',
              background: '#f5e09a',
              animation: `conTwinkle ${t.dur} ${t.delay} ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* Barra superior */}
      <div style={{
        width: '100%',
        maxWidth: '520px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        zIndex: 10,
        marginBottom: '10px',
      }}>
        <button
          onClick={handleExit}
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(201,168,76,0.3)',
            borderRadius: '999px',
            padding: '6px 14px',
            color: 'rgba(201,168,76,0.85)',
            fontSize: '11px',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            backdropFilter: 'blur(8px)',
          }}
        >
          {onBack ? '← Volver' : 'Entrar directo ✕'}
        </button>

        {onNext && (
          <button
            onClick={onNext}
            style={{
              background: 'rgba(201,168,76,0.1)',
              border: '1px solid rgba(201,168,76,0.35)',
              borderRadius: '999px',
              padding: '6px 14px',
              color: '#f5e09a',
              fontSize: '11px',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Ir a Fin de Año →
          </button>
        )}
      </div>

      {/* Header */}
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 10, maxWidth: '460px', marginBottom: '12px' }}>
        <p style={{ fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.7)', margin: '0 0 6px' }}>
          ✦ &nbsp; capítulo 9 · mes 9 &nbsp; ✦
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(26px, 6vw, 38px)',
          fontWeight: 300,
          fontStyle: 'italic',
          margin: '0 0 6px',
          lineHeight: 1.1,
        }}>
          Constelación <span className="con-shimmer" style={{ fontStyle: 'normal', fontWeight: 600 }}>de {CONSTELLATION_STARS.length} Estrellas</span>
        </h1>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.68)', fontWeight: 300, margin: '0 0 8px' }}>
          {isCompleted
            ? '💖 Encendiste nuestro corazón completo. Feliz 9no mes, mi vida.'
            : `Toca la estrella brillante #${litCount + 1} para unir nuestro corazón.`}
        </p>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '4px 14px',
          borderRadius: '999px',
          background: 'rgba(201,168,76,0.08)',
          border: '1px solid rgba(201,168,76,0.28)',
          fontSize: '11px',
          color: '#f5e09a',
        }}>
          <span>Estrellas encendidas: {litCount} / {CONSTELLATION_STARS.length}</span>
          <span>{isCompleted ? '🌟' : '✨'}</span>
        </div>
      </div>

      {/* Lienzo de la Constelación (más amplio para 12 estrellas) */}
      <div style={{
        position: 'relative',
        width: 'min(440px, 94vw)',
        height: 'min(390px, 84vw)',
        borderRadius: '26px',
        border: isCompleted ? '1.5px solid rgba(245,224,154,0.6)' : '1px solid rgba(201,168,76,0.2)',
        background: 'rgba(10,4,12,0.55)',
        backdropFilter: 'blur(4px)',
        boxShadow: isCompleted ? '0 0 45px rgba(201,168,76,0.28)' : '0 14px 36px rgba(0,0,0,0.5)',
        zIndex: 10,
        transition: 'all 0.6s ease',
        flexShrink: 0,
      }}>
        {/* Líneas SVG doradas */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        >
          {lineSegments.map(([a, b], i) => (
            <line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="#f5e09a"
              strokeWidth={isCompleted ? '0.9' : '0.65'}
              strokeOpacity={isCompleted ? '0.9' : '0.7'}
              strokeLinecap="round"
            />
          ))}
        </svg>

        {/* Botones de estrellas */}
        {CONSTELLATION_STARS.map((star) => {
          const isLit = star.num <= litCount;
          const isNext = star.num === litCount + 1;
          const isSelected = selectedNum === star.num;

          return (
            <button
              key={star.num}
              onClick={() => handleStarClick(star)}
              aria-label={`Estrella ${star.num}: ${star.monthLabel}`}
              style={{
                position: 'absolute',
                left: `${star.x}%`,
                top: `${star.y}%`,
                transform: 'translate(-50%, -50%)',
                width: isNext ? '40px' : isLit ? '34px' : '28px',
                height: isNext ? '40px' : isLit ? '34px' : '28px',
                borderRadius: '50%',
                border: isSelected
                  ? '2px solid #fff'
                  : isLit || isNext
                  ? '1.5px solid #f5e09a'
                  : '1px solid rgba(255,255,255,0.22)',
                background: isLit
                  ? 'radial-gradient(circle, #fff8d6 0%, #c9a84c 70%)'
                  : isNext
                  ? 'radial-gradient(circle, rgba(245,224,154,0.45) 0%, rgba(201,168,76,0.18) 100%)'
                  : 'rgba(255,255,255,0.06)',
                color: isLit ? '#1a080d' : isNext ? '#f5e09a' : 'rgba(255,255,255,0.45)',
                fontSize: isLit ? '13px' : '12px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: isLit || isNext ? 'pointer' : 'default',
                animation: isNext ? 'conPulseTarget 1.8s infinite' : 'none',
                transition: 'all 0.3s ease',
                zIndex: isNext ? 5 : 3,
                padding: 0,
              }}
            >
              {star.num}
            </button>
          );
        })}
      </div>

      {/* Tarjeta del recuerdo seleccionado */}
      {activeStar && (
        <div
          key={activeStar.num}
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            maxWidth: '460px',
            marginTop: '14px',
            padding: '14px',
            borderRadius: '18px',
            background: 'linear-gradient(145deg, rgba(201,168,76,0.12), rgba(92,26,42,0.18))',
            border: '1px solid rgba(201,168,76,0.38)',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            animation: 'conFadeUp 0.4s ease',
          }}
        >
          <img
            src={activeStar.image}
            alt={activeStar.title}
            onClick={() => setZoomedPhoto(activeStar)}
            style={{
              width: '96px',
              height: '96px',
              borderRadius: '14px',
              objectFit: 'cover',
              border: '1.5px solid rgba(245,224,154,0.6)',
              flexShrink: 0,
              cursor: 'zoom-in',
            }}
          />
          <div style={{ textAlign: 'left', minWidth: 0 }}>
            <p style={{ margin: '0 0 2px', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: '#f5e09a' }}>
              ✦ {activeStar.monthLabel} · {activeStar.title}
            </p>
            <p style={{ margin: 0, fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '16px', color: 'rgba(255,255,255,0.9)', lineHeight: 1.4 }}>
              “{activeStar.message}”
            </p>
          </div>
        </div>
      )}

      {/* Botón para abrir la carta si completó */}
      {isCompleted && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', maxWidth: '360px', marginTop: '16px', position: 'relative', zIndex: 10 }}>
          <button
            onClick={() => setShowLetterModal(true)}
            style={{
              padding: '13px',
              borderRadius: '30px',
              border: 'none',
              background: 'linear-gradient(135deg, #c9a84c, #f5e09a)',
              color: '#1a080d',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            💌 Abrir Carta del Mes 9
          </button>
          {onNext && (
            <button
              onClick={onNext}
              style={{
                padding: '11px',
                borderRadius: '30px',
                border: '1px solid rgba(201,168,76,0.4)',
                background: 'rgba(201,168,76,0.1)',
                color: '#f5e09a',
                fontSize: '12px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {nextLabel || 'Ir al Especial Fin de Año 🎆 →'}
            </button>
          )}
        </div>
      )}

      {/* Modal de foto ampliada */}
      {zoomedPhoto && (
        <div
          onClick={() => setZoomedPhoto(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(6,2,8,0.92)',
            backdropFilter: 'blur(8px)',
            zIndex: 70,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            cursor: 'zoom-out',
          }}
        >
          <img
            src={zoomedPhoto.image}
            alt={zoomedPhoto.title}
            style={{
              maxWidth: 'min(92vw, 420px)',
              maxHeight: '72vh',
              borderRadius: '16px',
              border: '1.5px solid rgba(245,224,154,0.65)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
              objectFit: 'contain',
            }}
          />
          <p style={{ margin: '12px 0 0', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', color: '#f5e09a' }}>
            {zoomedPhoto.monthLabel} · {zoomedPhoto.title} (toca para cerrar)
          </p>
        </div>
      )}

      {/* Modal carta final del Mes 9 */}
      {showLetterModal && (
        <div
          onClick={() => setShowLetterModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10,3,6,0.88)',
            backdropFilter: 'blur(8px)',
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'linear-gradient(145deg, #1a0a0f, #26101e)',
              border: '1.5px solid rgba(201,168,76,0.55)',
              borderRadius: '22px',
              padding: '32px 24px',
              maxWidth: '460px',
              width: '100%',
              maxHeight: '86vh',
              overflowY: 'auto',
              textAlign: 'center',
              boxShadow: '0 20px 55px rgba(0,0,0,0.7)',
              animation: 'conFadeUp 0.45s ease',
            }}
          >
            <div style={{ fontSize: '42px', marginBottom: '10px' }}>🌟</div>
            <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.75)', margin: '0 0 6px' }}>
              {MONTH_9_LETTER.subtitle}
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '30px',
              fontStyle: 'italic',
              fontWeight: 400,
              color: '#f5e09a',
              margin: '0 0 16px',
            }}>
              {MONTH_9_LETTER.title}
            </h2>
            <p style={{
              fontSize: '14.5px',
              lineHeight: 1.75,
              color: 'rgba(255,255,255,0.85)',
              margin: '0 0 14px',
              textAlign: 'left',
              whiteSpace: 'pre-line',
            }}>
              {MONTH_9_LETTER.message}
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '18px', color: '#f5e09a', margin: '0 0 22px' }}>
              {MONTH_9_LETTER.author}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {onNext && (
                <button
                  onClick={onNext}
                  style={{
                    width: '100%',
                    padding: '13px',
                    borderRadius: '30px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #c9a84c, #f5e09a)',
                    color: '#1a080d',
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '1.2px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  {nextLabel || 'Ver Especial Fin de Año 2026 🎆 →'}
                </button>
              )}
              <button
                onClick={handleExit}
                style={{
                  width: '100%',
                  padding: '11px',
                  borderRadius: '30px',
                  border: '1px solid rgba(201,168,76,0.35)',
                  background: 'rgba(255,255,255,0.05)',
                  color: '#fff',
                  fontSize: '12px',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                {onBack ? 'Volver a Nuestros Meses' : 'Entrar a Nuestra App ✨'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
