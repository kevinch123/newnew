import { useState, useEffect, useRef } from 'react';
import {
  YEAR_RECAP_SLIDES,
  YEAR_RECAP_AUDIO,
  NEW_YEAR_WISHES,
  NEW_YEAR_LETTER,
} from '../../data/specialChapters';

const RECAP_CSS = `
  @keyframes recFadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes recZoom {
    from { transform: scale(1.0); }
    to   { transform: scale(1.12); }
  }
  @keyframes recFlash {
    0%   { opacity: 0.45; }
    100% { opacity: 0; }
  }
  @keyframes recShimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  .rec-shimmer {
    background: linear-gradient(105deg, #c9a84c 0%, #f5e09a 35%, #e8c35a 50%, #f5e09a 65%, #b8882a 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: recShimmer 4s linear infinite;
  }
`;

// Curva de ritmo estilo TikTok: suave al inicio -> ráfaga rápida -> freno emotivo al final
function getSlideDurationMs(index, total) {
  if (index < 3) return 900;
  if (index >= total - 2) return 1300;
  const mid = (index - 3) / Math.max(1, total - 5);
  // Acelera hasta ~180ms en el centro y vuelve a frenar ligeramente
  const wave = Math.sin(mid * Math.PI);
  return Math.round(380 - wave * 200);
}

// Canvas ligero de fuegos artificiales y confeti dorado para el cierre
function FireworksCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let particles = [];
    let tick = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#f5e09a', '#c9a84c', '#ffffff', '#ff6b8b', '#ffd1dc'];

    const spawnBurst = () => {
      const cx = canvas.width * (0.15 + Math.random() * 0.7);
      const cy = canvas.height * (0.12 + Math.random() * 0.42);
      const count = 28 + Math.floor(Math.random() * 18);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.6 + Math.random() * 3.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.012 + Math.random() * 0.012,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 2 + Math.random() * 2.5,
        });
      }
    };

    spawnBurst();
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (tick % 58 === 0) {
        spawnBurst();
      }

      particles = particles.filter((p) => p.life > 0);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.vx *= 0.985;
        p.life -= p.decay;

        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  );
}

export default function YearRecap({ onComplete, onBack }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing' | 'finale'
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [litWishes, setLitWishes] = useState([]);
  const [showLetter, setShowLetter] = useState(false);
  const audioRef = useRef(null);

  const totalSlides = YEAR_RECAP_SLIDES.length;
  const currentSlide = YEAR_RECAP_SLIDES[slideIndex] || YEAR_RECAP_SLIDES[0];

  useEffect(() => {
    if (!document.getElementById('year-recap-css')) {
      const style = document.createElement('style');
      style.id = 'year-recap-css';
      style.textContent = RECAP_CSS;
      document.head.appendChild(style);
    }
  }, []);

  // Avance automático estilo TikTok (respeta durationMs en clips de video)
  useEffect(() => {
    if (phase !== 'playing' || isPaused) return;

    const slide = YEAR_RECAP_SLIDES[slideIndex];
    const delay = slide?.durationMs || getSlideDurationMs(slideIndex, totalSlides);
    const timer = setTimeout(() => {
      if (slideIndex < totalSlides - 1) {
        setSlideIndex((prev) => prev + 1);
      } else {
        setPhase('finale');
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [phase, isPaused, slideIndex, totalSlides]);

  const startRecap = () => {
    setSlideIndex(0);
    setIsPaused(false);
    setPhase('playing');
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.muted = isMuted;
      audioRef.current.play().catch(() => {});
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) audioRef.current.muted = nextMuted;
  };

  const toggleWish = (idx) => {
    setLitWishes((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const handleExit = () => {
    if (audioRef.current) audioRef.current.pause();
    if (onBack) onBack();
    else if (onComplete) onComplete();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#090306',
      zIndex: 9999,
      fontFamily: "'Jost', sans-serif",
      color: '#fff',
      overflowY: 'auto',
      overflowX: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <audio ref={audioRef} src={YEAR_RECAP_AUDIO} loop preload="auto" />

      {/* ── FASE 1: INTRO ── */}
      {phase === 'intro' && (
        <div style={{
          textAlign: 'center',
          padding: '28px 24px',
          maxWidth: '460px',
          animation: 'recFadeUp 0.8s ease',
          position: 'relative',
          zIndex: 10,
        }}>
          <p style={{ fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.75)', margin: '0 0 14px' }}>
            ✦ &nbsp; especial fin de año &nbsp; ✦
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(42px, 11vw, 68px)',
            fontWeight: 300,
            margin: '0 0 12px',
            lineHeight: 1.05,
          }}>
            <span className="rec-shimmer" style={{ fontWeight: 600 }}>2026</span>
            <span style={{ fontSize: '0.5em', color: 'rgba(255,255,255,0.55)', margin: '0 10px' }}>→</span>
            <span className="rec-shimmer" style={{ fontWeight: 600 }}>2027</span>
          </h1>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
            fontSize: '20px',
            color: 'rgba(255,255,255,0.8)',
            margin: '0 0 28px',
            lineHeight: 1.5,
          }}>
            Nuestro año juntos en segundos… sube el volumen y dale play ✨
          </p>

          <button
            onClick={startRecap}
            style={{
              padding: '15px 34px',
              borderRadius: '999px',
              border: 'none',
              background: 'linear-gradient(135deg, #c9a84c, #f5e09a)',
              color: '#1a080d',
              fontSize: '13.5px',
              fontWeight: 600,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              boxShadow: '0 0 30px rgba(201,168,76,0.4)',
            }}
          >
            ▶ Empezar recap
          </button>

          <div style={{ marginTop: '18px' }}>
            <button
              onClick={handleExit}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'rgba(255,255,255,0.45)',
                fontSize: '11px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {onBack ? '← Volver' : 'Entrar directo'}
            </button>
          </div>
        </div>
      )}

      {/* ── FASE 2: RECAP RÁPIDO ESTILO TIKTOK ── */}
      {phase === 'playing' && (
        <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: '#000' }}>
          {/* Barra superior tipo historias */}
          <div style={{
            position: 'fixed',
            top: '14px',
            left: '14px',
            right: '14px',
            zIndex: 20,
            display: 'flex',
            gap: '4px',
          }}>
            {YEAR_RECAP_SLIDES.map((_, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: '2.5px',
                  borderRadius: '2px',
                  background: i <= slideIndex ? '#f5e09a' : 'rgba(255,255,255,0.22)',
                  transition: 'background 0.12s linear',
                }}
              />
            ))}
          </div>

          {/* Controles */}
          <div style={{
            position: 'fixed',
            top: '28px',
            left: '14px',
            right: '14px',
            zIndex: 25,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <div style={{
              padding: '5px 12px',
              borderRadius: '999px',
              background: 'rgba(0,0,0,0.55)',
              border: '1px solid rgba(201,168,76,0.4)',
              fontSize: '10px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#f5e09a',
            }}>
              {currentSlide.label}
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={toggleMute}
                aria-label={isMuted ? 'Activar audio' : 'Silenciar audio'}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'rgba(0,0,0,0.55)',
                  border: '1px solid rgba(255,255,255,0.25)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                {isMuted ? '🔇' : '🔊'}
              </button>
              <button
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Reanudar' : 'Pausar'}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'rgba(0,0,0,0.55)',
                  border: '1px solid rgba(255,255,255,0.25)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: '13px',
                }}
              >
                {isPaused ? '▶' : '⏸'}
              </button>
              <button
                onClick={() => setPhase('finale')}
                style={{
                  padding: '0 12px',
                  height: '34px',
                  borderRadius: '999px',
                  background: 'rgba(0,0,0,0.55)',
                  border: '1px solid rgba(201,168,76,0.45)',
                  color: '#f5e09a',
                  fontSize: '10px',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                Final →
              </button>
            </div>
          </div>

          {/* Media principal */}
          {currentSlide.type === 'video' ? (
            <video
              key={slideIndex}
              src={currentSlide.src}
              autoPlay
              muted
              playsInline
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <>
              {currentSlide.fit === 'contain' && (
                <img
                  src={currentSlide.src}
                  alt=""
                  aria-hidden="true"
                  style={{
                    position: 'fixed',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'blur(24px) brightness(0.45)',
                    transform: 'scale(1.1)',
                  }}
                />
              )}
              <img
                key={slideIndex}
                src={currentSlide.src}
                alt={currentSlide.caption}
                style={{
                  position: 'relative',
                  zIndex: 5,
                  width: '100%',
                  height: '100%',
                  objectFit: currentSlide.fit || 'cover',
                  animation: currentSlide.fit === 'contain' ? 'recFadeUp 0.6s ease both' : 'recZoom 1.4s ease-out forwards',
                }}
              />
            </>
          )}

          {/* Micro flash dorado entre fotos */}
          <div
            key={`flash-${slideIndex}`}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'radial-gradient(circle, rgba(255,244,210,0.6), rgba(201,168,76,0.12))',
              pointerEvents: 'none',
              animation: 'recFlash 0.18s ease-out forwards',
            }}
          />

          {/* Caption inferior */}
          <div style={{
            position: 'fixed',
            inset: 'auto 0 0 0',
            padding: '60px 24px 36px',
            background: 'linear-gradient(to top, rgba(9,3,6,0.92), transparent)',
            textAlign: 'center',
            zIndex: 15,
          }}>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(22px, 5.5vw, 32px)',
              color: '#fff',
              margin: '0 0 6px',
              textShadow: '0 2px 12px rgba(0,0,0,0.8)',
            }}>
              {currentSlide.caption}
            </p>
            <p style={{ fontSize: '11px', letterSpacing: '3px', color: 'rgba(201,168,76,0.75)', margin: 0 }}>
              {slideIndex + 1} / {totalSlides}
            </p>
          </div>
        </div>
      )}

      {/* ── FASE 3: FINALE + FUEGOS ARTIFICIALES + DESEOS + CARTA ── */}
      {phase === 'finale' && (
        <>
          <FireworksCanvas />
          <div style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            maxWidth: '480px',
            padding: '32px 20px 44px',
            textAlign: 'center',
            animation: 'recFadeUp 0.7s ease',
          }}>
            <p style={{ fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.8)', margin: '0 0 8px' }}>
              ✦ &nbsp; gracias por este año &nbsp; ✦
            </p>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(40px, 10vw, 60px)',
              fontWeight: 600,
              margin: '0 0 8px',
              lineHeight: 1.05,
            }}>
              <span className="rec-shimmer">¡Feliz 2027!</span>
            </h1>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontSize: '19px',
              color: 'rgba(255,255,255,0.82)',
              margin: '0 0 22px',
            }}>
              Toca cada deseo para encenderlo para nuestro nuevo año:
            </p>

            {/* 3 Deseos */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '22px' }}>
              {NEW_YEAR_WISHES.map((wish, idx) => {
                const isLit = litWishes.includes(idx);
                return (
                  <button
                    key={idx}
                    onClick={() => toggleWish(idx)}
                    style={{
                      textAlign: 'left',
                      padding: '14px 16px',
                      borderRadius: '16px',
                      border: isLit ? '1px solid #f5e09a' : '1px solid rgba(201,168,76,0.28)',
                      background: isLit
                        ? 'linear-gradient(145deg, rgba(201,168,76,0.2), rgba(192,56,85,0.14))'
                        : 'rgba(255,255,255,0.04)',
                      color: '#fff',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <span style={{ fontSize: '22px' }}>{isLit ? wish.icon : '🕯️'}</span>
                    <div>
                      <p style={{ margin: '0 0 2px', fontSize: '12px', fontWeight: 500, color: '#f5e09a' }}>
                        {wish.title}
                      </p>
                      <p style={{ margin: 0, fontSize: '12.5px', color: isLit ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.45)' }}>
                        {isLit ? wish.text : 'Toca para descubrir este deseo ✨'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Botones finales */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                onClick={() => setShowLetter(true)}
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: '30px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #c9a84c, #f5e09a)',
                  color: '#1a080d',
                  fontSize: '13px',
                  fontWeight: 600,
                  letterSpacing: '1.3px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  boxShadow: '0 6px 24px rgba(201,168,76,0.38)',
                }}
              >
                💌 Leer Carta de Año Nuevo
              </button>

              <button
                onClick={startRecap}
                style={{
                  width: '100%',
                  padding: '11px',
                  borderRadius: '30px',
                  border: '1px solid rgba(201,168,76,0.35)',
                  background: 'rgba(201,168,76,0.08)',
                  color: '#f5e09a',
                  fontSize: '12px',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                🔄 Repetir recap
              </button>

              <button
                onClick={handleExit}
                style={{
                  width: '100%',
                  padding: '11px',
                  borderRadius: '30px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.05)',
                  color: '#fff',
                  fontSize: '12px',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                {onBack ? 'Volver a Nuestros Meses' : 'Entrar a nuestro 2027 juntos ✨'}
              </button>
            </div>
          </div>
        </>
      )}

      {/* Modal Carta de Año Nuevo */}
      {showLetter && (
        <div
          onClick={() => setShowLetter(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10,3,6,0.9)',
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
              background: 'linear-gradient(145deg, #1a0a0f, #2d1218)',
              border: '1.5px solid rgba(201,168,76,0.6)',
              borderRadius: '22px',
              padding: '32px 24px',
              maxWidth: '470px',
              width: '100%',
              maxHeight: '86vh',
              overflowY: 'auto',
              textAlign: 'center',
              boxShadow: '0 24px 60px rgba(0,0,0,0.75)',
              animation: 'recFadeUp 0.4s ease',
            }}
          >
            <div style={{ fontSize: '42px', marginBottom: '10px' }}>🥂</div>
            <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.75)', margin: '0 0 6px' }}>
              {NEW_YEAR_LETTER.subtitle}
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '30px',
              fontStyle: 'italic',
              fontWeight: 400,
              color: '#f5e09a',
              margin: '0 0 16px',
            }}>
              {NEW_YEAR_LETTER.title}
            </h2>
            <p style={{
              fontSize: '14.5px',
              lineHeight: 1.75,
              color: 'rgba(255,255,255,0.88)',
              margin: '0 0 14px',
              textAlign: 'left',
              whiteSpace: 'pre-line',
            }}>
              {NEW_YEAR_LETTER.message}
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '18px', color: '#f5e09a', margin: '0 0 22px' }}>
              {NEW_YEAR_LETTER.author}
            </p>
            <button
              onClick={handleExit}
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
              {onBack ? 'Cerrar y volver' : 'Entrar a nuestro 2027 juntos ✨'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
