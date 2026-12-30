import { useState, useEffect, useRef } from 'react';
import {
  YEAR_RECAP_SLIDES,
  YEAR_RECAP_AUDIO,
  YEAR_RECAP_SONG_LABEL,
  NEW_YEAR_WISHES,
  NEW_YEAR_LETTER,
} from '../../data/specialChapters';

const RECAP_CSS = `
  @keyframes recFadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes recZoomIn {
    from { transform: scale(1.0); }
    to   { transform: scale(1.13); }
  }
  @keyframes recZoomOut {
    from { transform: scale(1.13); }
    to   { transform: scale(1.0); }
  }
  @keyframes recPanLeft {
    from { transform: scale(1.12) translateX(2.5%); }
    to   { transform: scale(1.12) translateX(-2.5%); }
  }
  @keyframes recPanRight {
    from { transform: scale(1.12) translateX(-2.5%); }
    to   { transform: scale(1.12) translateX(2.5%); }
  }
  @keyframes recFlashFast {
    0%   { opacity: 0.5; }
    100% { opacity: 0; }
  }
  @keyframes recFlashSoft {
    0%   { opacity: 0.22; }
    100% { opacity: 0; }
  }
  @keyframes recSparkle {
    0%, 100% { opacity: 0.15; transform: scale(0.8) translateY(0); }
    50%      { opacity: 0.9;  transform: scale(1.25) translateY(-10px); }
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

const CLIMAX_SPARKLES = [
  { left: '14%', top: '24%', size: '18px', delay: '0s' },
  { left: '82%', top: '20%', size: '16px', delay: '0.5s' },
  { left: '22%', top: '68%', size: '14px', delay: '0.9s' },
  { left: '78%', top: '64%', size: '20px', delay: '0.3s' },
  { left: '50%', top: '16%', size: '15px', delay: '1.1s' },
];

const MOTION_ANIMATION = {
  'zoom-in': 'recZoomIn',
  'zoom-out': 'recZoomOut',
  'pan-left': 'recPanLeft',
  'pan-right': 'recPanRight',
};

function formatClock(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function getSlideDurationMs(slide, index, total) {
  if (slide?.durationMs) return slide.durationMs;
  if (index < 3) return 3200;
  if (index >= total - 2) return 4000;
  return 2000;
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
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(172);
  const [litWishes, setLitWishes] = useState([]);
  const [showLetter, setShowLetter] = useState(false);
  const audioRef = useRef(null);
  const videoRef = useRef(null);

  const totalSlides = YEAR_RECAP_SLIDES.length;
  const currentSlide = YEAR_RECAP_SLIDES[slideIndex] || YEAR_RECAP_SLIDES[0];
  const progressPct = totalSlides > 0 ? ((slideIndex + 1) / totalSlides) * 100 : 0;

  useEffect(() => {
    if (!document.getElementById('year-recap-css')) {
      const style = document.createElement('style');
      style.id = 'year-recap-css';
      style.textContent = RECAP_CSS;
      document.head.appendChild(style);
    }
  }, []);

  // Avance automático sincronizado con la curva cinematográfica de la canción
  useEffect(() => {
    if (phase !== 'playing' || isPaused) return undefined;

    const delay = getSlideDurationMs(YEAR_RECAP_SLIDES[slideIndex], slideIndex, totalSlides);
    const timer = setTimeout(() => {
      if (slideIndex < totalSlides - 1) {
        setSlideIndex((prev) => prev + 1);
      } else {
        setPhase('finale');
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [phase, isPaused, slideIndex, totalSlides]);

  // Pausar/reanudar también el video actual si el slide es un clip
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isPaused) vid.pause();
    else vid.play().catch(() => {});
  }, [isPaused, slideIndex]);

  // Controles de teclado durante la reproducción
  useEffect(() => {
    if (phase !== 'playing') return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setSlideIndex((prev) => Math.min(totalSlides - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setSlideIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPaused((prev) => {
          const next = !prev;
          if (audioRef.current) {
            if (next) audioRef.current.pause();
            else audioRef.current.play().catch(() => {});
          }
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, totalSlides]);

  const startRecap = () => {
    setSlideIndex(0);
    setIsPaused(false);
    setAudioTime(0);
    setPhase('playing');
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.muted = isMuted;
      audioRef.current.play().catch(() => {});
    }
  };

  const togglePause = () => {
    const nextPaused = !isPaused;
    setIsPaused(nextPaused);
    if (audioRef.current) {
      if (nextPaused) audioRef.current.pause();
      else audioRef.current.play().catch(() => {});
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) audioRef.current.muted = nextMuted;
  };

  const goPrevSlide = () => setSlideIndex((prev) => Math.max(0, prev - 1));
  const goNextSlide = () => {
    if (slideIndex < totalSlides - 1) setSlideIndex((prev) => prev + 1);
    else setPhase('finale');
  };

  const toggleWish = (idx) => {
    setLitWishes((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const handleExit = () => {
    if (audioRef.current) audioRef.current.pause();
    if (onBack) onBack();
    else if (onComplete) onComplete();
  };

  const slideDurationSec = getSlideDurationMs(currentSlide, slideIndex, totalSlides) / 1000;
  const motionName = MOTION_ANIMATION[currentSlide.motion] || 'recZoomIn';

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
      <audio
        ref={audioRef}
        src={YEAR_RECAP_AUDIO}
        loop
        preload="auto"
        onTimeUpdate={(e) => setAudioTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          if (e.currentTarget.duration) setAudioDuration(e.currentTarget.duration);
        }}
      />

      {/* ── FASE 1: INTRO ── */}
      {phase === 'intro' && (
        <div style={{
          textAlign: 'center',
          padding: '28px 24px',
          maxWidth: '470px',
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
            fontSize: '21px',
            color: 'rgba(255,255,255,0.85)',
            margin: '0 0 16px',
            lineHeight: 1.5,
          }}>
            Nuestro año juntos en fotos y videos… sube el volumen y dale play ✨
          </p>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '5px 14px',
            borderRadius: '999px',
            background: 'rgba(201,168,76,0.1)',
            border: '1px solid rgba(201,168,76,0.32)',
            fontSize: '11.5px',
            color: '#f5e09a',
            marginBottom: '26px',
          }}>
            <span>🎵</span>
            <span>{YEAR_RECAP_SONG_LABEL} · {totalSlides} recuerdos</span>
          </div>

          <div>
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
          </div>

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

      {/* ── FASE 2: RECAP CINEMATOGRÁFICO SINCRONIZADO CON "JVKE - her" ── */}
      {phase === 'playing' && (
        <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: '#000' }}>
          {/* Barra de progreso dorada continua */}
          <div style={{
            position: 'fixed',
            top: '12px',
            left: '14px',
            right: '14px',
            height: '3px',
            borderRadius: '999px',
            background: 'rgba(255,255,255,0.2)',
            zIndex: 25,
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${progressPct}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #c9a84c, #f5e09a)',
              borderRadius: '999px',
              transition: 'width 0.35s ease',
            }} />
          </div>

          {/* Controles superiores */}
          <div style={{
            position: 'fixed',
            top: '24px',
            left: '14px',
            right: '14px',
            zIndex: 28,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
          }}>
            <div style={{
              padding: '5px 12px',
              borderRadius: '999px',
              background: 'rgba(0,0,0,0.58)',
              border: '1px solid rgba(201,168,76,0.42)',
              fontSize: '10px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#f5e09a',
              backdropFilter: 'blur(6px)',
            }}>
              {currentSlide.label}
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                onClick={toggleMute}
                aria-label={isMuted ? 'Activar audio' : 'Silenciar audio'}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'rgba(0,0,0,0.58)',
                  border: '1px solid rgba(255,255,255,0.25)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                {isMuted ? '🔇' : '🔊'}
              </button>
              <button
                onClick={togglePause}
                aria-label={isPaused ? 'Reanudar' : 'Pausar'}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'rgba(0,0,0,0.58)',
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
                  background: 'rgba(0,0,0,0.58)',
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

          {/* Zonas táctiles izquierda/derecha para retroceder/avanzar */}
          <div
            onClick={goPrevSlide}
            aria-hidden="true"
            style={{ position: 'fixed', top: '70px', bottom: '90px', left: 0, width: '28%', zIndex: 18, cursor: 'pointer' }}
          />
          <div
            onClick={goNextSlide}
            aria-hidden="true"
            style={{ position: 'fixed', top: '70px', bottom: '90px', right: 0, width: '28%', zIndex: 18, cursor: 'pointer' }}
          />

          {/* Fondo difuminado sutil para fotos verticales / contain */}
          {currentSlide.type === 'image' && (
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
                filter: 'blur(26px) brightness(0.42)',
                transform: 'scale(1.12)',
                zIndex: 1,
              }}
            />
          )}

          {/* Media principal */}
          {currentSlide.type === 'video' ? (
            <video
              key={`vid-${slideIndex}`}
              ref={videoRef}
              src={currentSlide.src}
              autoPlay
              muted
              playsInline
              style={{
                position: 'relative',
                zIndex: 5,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                background: '#000',
              }}
            />
          ) : (
            <img
              key={`img-${slideIndex}`}
              src={currentSlide.src}
              alt={currentSlide.caption}
              style={{
                position: 'relative',
                zIndex: 5,
                width: '100%',
                height: '100%',
                objectFit: currentSlide.fit || 'cover',
                animation: currentSlide.fit === 'contain'
                  ? 'recFadeUp 0.7s ease both'
                  : `${motionName} ${Math.max(1.4, slideDurationSec + 0.4)}s ease-out forwards`,
                animationPlayState: isPaused ? 'paused' : 'running',
              }}
            />
          )}

          {/* Destellos dorados en las diapositivas finales */}
          {currentSlide.climax && (
            <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 12 }}>
              {CLIMAX_SPARKLES.map((s, idx) => (
                <span
                  key={idx}
                  style={{
                    position: 'absolute',
                    left: s.left,
                    top: s.top,
                    fontSize: s.size,
                    color: '#f5e09a',
                    animation: `recSparkle 2.4s ${s.delay} ease-in-out infinite`,
                  }}
                >
                  ✦
                </span>
              ))}
            </div>
          )}

          {/* Transición flash dorada */}
          <div
            key={`flash-${slideIndex}`}
            style={{
              position: 'fixed',
              inset: 0,
              background: currentSlide.flash === 'fast'
                ? 'radial-gradient(circle, rgba(255,244,210,0.6), rgba(201,168,76,0.14))'
                : 'radial-gradient(circle, rgba(245,224,154,0.28), rgba(15,6,8,0.12))',
              pointerEvents: 'none',
              zIndex: 11,
              animation: currentSlide.flash === 'fast'
                ? 'recFlashFast 0.18s ease-out forwards'
                : 'recFlashSoft 0.45s ease-out forwards',
            }}
          />

          {/* Caption inferior + reloj de canción */}
          <div style={{
            position: 'fixed',
            inset: 'auto 0 0 0',
            padding: '64px 24px 28px',
            background: 'linear-gradient(to top, rgba(9,3,6,0.92), transparent)',
            textAlign: 'center',
            zIndex: 20,
            pointerEvents: 'none',
          }}>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(22px, 5.5vw, 33px)',
              color: '#fff',
              margin: '0 0 8px',
              textShadow: '0 2px 12px rgba(0,0,0,0.85)',
            }}>
              {currentSlide.caption}
            </p>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '11px',
              letterSpacing: '2px',
              color: 'rgba(245,224,154,0.8)',
            }}>
              <span>🎵 {YEAR_RECAP_SONG_LABEL}</span>
              <span>·</span>
              <span>{formatClock(audioTime)} / {formatClock(audioDuration)}</span>
              <span>·</span>
              <span>{slideIndex + 1}/{totalSlides}</span>
            </div>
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
