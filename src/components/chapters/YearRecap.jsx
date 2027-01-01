import { useState, useEffect, useRef } from 'react';
import {
  YEAR_RECAP_SLIDES,
  YEAR_RECAP_AUDIO,
  YEAR_RECAP_SONG_LABEL,
  NEW_YEAR_GRAPES_KEVIN,
  NEW_YEAR_LETTER,
} from '../../data/specialChapters';
import { APP_CONFIG } from '../../config/appConfig';

const RECAP_CSS = `
  @keyframes recFadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes recZoomIn {
    from { transform: scale(1.0); }
    to   { transform: scale(1.05); }
  }
  @keyframes recZoomOut {
    from { transform: scale(1.05); }
    to   { transform: scale(1.0); }
  }
  @keyframes recPanLeft {
    from { transform: scale(1.04) translateX(1.2%); }
    to   { transform: scale(1.04) translateX(-1.2%); }
  }
  @keyframes recPanRight {
    from { transform: scale(1.04) translateX(-1.2%); }
    to   { transform: scale(1.04) translateX(1.2%); }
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
  @keyframes recGrapePulse {
    0%, 100% { transform: scale(1); }
    50%      { transform: scale(1.06); }
  }
  .rec-shimmer {
    background: linear-gradient(105deg, #c9a84c 0%, #f5e09a 35%, #e8c35a 50%, #f5e09a 65%, #b8882a 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: recShimmer 4s linear infinite;
  }
  .grape-btn {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    position: relative;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease, border-color 0.3s ease;
    -webkit-tap-highlight-color: transparent;
    padding: 0;
  }
  .grape-btn:hover {
    transform: scale(1.1);
  }
  .grape-btn:active {
    transform: scale(0.95);
  }
  .grape-btn::after {
    content: '';
    position: absolute;
    top: 10px;
    left: 12px;
    width: 12px;
    height: 8px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.38);
    transform: rotate(-28deg);
    pointer-events: none;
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

const GRAPES_STORAGE_KEY = 'para_ti_uvas_2027';

// 6 uvas doradas (deseos de Kevin) + 6 uvas moradas (deseos de ella) en racimo 4 · 4 · 3 · 1
const HER_GRAPES = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: `h${n}`,
  num: n,
  owner: 'her',
  icon: '🍇',
  title: `Tu deseo #${n}`,
}));

const GRAPE_ROWS = [
  [NEW_YEAR_GRAPES_KEVIN[0], HER_GRAPES[0], NEW_YEAR_GRAPES_KEVIN[1], HER_GRAPES[1]],
  [HER_GRAPES[2], NEW_YEAR_GRAPES_KEVIN[2], HER_GRAPES[3], NEW_YEAR_GRAPES_KEVIN[3]],
  [NEW_YEAR_GRAPES_KEVIN[4], HER_GRAPES[4], NEW_YEAR_GRAPES_KEVIN[5]],
  [HER_GRAPES[5]],
];

function loadSavedGrapes() {
  try {
    const raw = window.localStorage.getItem(GRAPES_STORAGE_KEY);
    if (!raw) return { lit: [], texts: {} };
    const parsed = JSON.parse(raw);
    return {
      lit: Array.isArray(parsed.lit) ? parsed.lit : [],
      texts: parsed.texts && typeof parsed.texts === 'object' ? parsed.texts : {},
    };
  } catch {
    return { lit: [], texts: {} };
  }
}

function persistGrapes(lit, texts) {
  try {
    window.localStorage.setItem(GRAPES_STORAGE_KEY, JSON.stringify({ lit, texts }));
  } catch {
    // Ignorar si el navegador bloquea localStorage
  }
}

// Canvas ligero de fuegos artificiales y confeti dorado para el cierre
function FireworksCanvas({ intense = false }) {
  const canvasRef = useRef(null);
  const intenseRef = useRef(intense);

  useEffect(() => {
    intenseRef.current = intense;
  }, [intense]);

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

    const colors = ['#f5e09a', '#c9a84c', '#ffffff', '#ff6b8b', '#c084fc', '#ffd1dc'];

    const spawnBurst = () => {
      const cx = canvas.width * (0.12 + Math.random() * 0.76);
      const cy = canvas.height * (0.1 + Math.random() * 0.44);
      const count = (intenseRef.current ? 42 : 28) + Math.floor(Math.random() * 18);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = (intenseRef.current ? 2.1 : 1.6) + Math.random() * 3.8;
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

      const interval = intenseRef.current ? 28 : 58;
      if (tick % interval === 0) {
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
  const [litGrapes, setLitGrapes] = useState(() => loadSavedGrapes().lit);
  const [herWishTexts, setHerWishTexts] = useState(() => loadSavedGrapes().texts);
  const [activeGrape, setActiveGrape] = useState(null);
  const [draftWish, setDraftWish] = useState('');
  const [showLetter, setShowLetter] = useState(false);
  const audioRef = useRef(null);
  const videoRef = useRef(null);

  const litKevinCount = NEW_YEAR_GRAPES_KEVIN.filter((g) => litGrapes.includes(g.id)).length;
  const litHerCount = HER_GRAPES.filter((g) => litGrapes.includes(g.id)).length;
  const totalLitGrapes = litKevinCount + litHerCount;
  const allGrapesDone = totalLitGrapes === 12;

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

  const markGrapeLit = (id, wishText) => {
    setLitGrapes((prev) => {
      const nextLit = prev.includes(id) ? prev : [...prev, id];
      const nextTexts = typeof wishText === 'string' && wishText.trim()
        ? { ...herWishTexts, [id]: wishText.trim() }
        : herWishTexts;
      if (typeof wishText === 'string' && wishText.trim()) {
        setHerWishTexts(nextTexts);
      }
      persistGrapes(nextLit, nextTexts);
      return nextLit;
    });
  };

  const handleOpenGrape = (grape) => {
    setActiveGrape(grape);
    if (grape.owner === 'kevin') {
      markGrapeLit(grape.id);
      setDraftWish('');
    } else {
      setDraftWish(herWishTexts[grape.id] || '');
    }
  };

  const handleSaveHerWish = (secret = false) => {
    if (!activeGrape) return;
    markGrapeLit(activeGrape.id, secret ? '' : draftWish);
    setActiveGrape(null);
    setDraftWish('');
  };

  const handleShareWishesWhatsApp = () => {
    const lines = HER_GRAPES.map((g) => {
      const saved = herWishTexts[g.id];
      if (!litGrapes.includes(g.id)) return `🍇 Uva #${g.num}: Por pedir ✨`;
      return saved ? `🍇 Uva #${g.num}: ${saved}` : `🍇 Uva #${g.num}: En secreto ✨`;
    });
    const message = [
      '¡Feliz Año Nuevo 2027, mi amor! 🥂✨',
      'Ya abrí las 12 uvas de la suerte y quise compartirte mis deseos:',
      '',
      ...lines,
      '',
      'Te amo 💖',
    ].join('\n');
    const url = `https://wa.me/${APP_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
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

          {/* Fondo difuminado ambiental que llena la pantalla (móvil y escritorio) */}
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
                filter: 'blur(30px) brightness(0.42) saturate(1.15)',
                transform: 'scale(1.16)',
                zIndex: 1,
              }}
            />
          )}

          {/* Escenario centrado: evita recortar caras o lados tanto en celular como en PC */}
          <div style={{
            position: 'relative',
            zIndex: 5,
            width: '100%',
            height: '100%',
            padding: '72px 12px 116px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {currentSlide.type === 'video' ? (
              <video
                key={`vid-${slideIndex}`}
                ref={videoRef}
                src={currentSlide.src}
                autoPlay
                muted
                playsInline
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  width: 'auto',
                  height: 'auto',
                  objectFit: 'contain',
                  borderRadius: '14px',
                  boxShadow: '0 20px 55px rgba(0,0,0,0.7), 0 0 0 1px rgba(245,224,154,0.22)',
                  background: '#000',
                }}
              />
            ) : (
              <img
                key={`img-${slideIndex}`}
                src={currentSlide.src}
                alt={currentSlide.caption}
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  width: 'auto',
                  height: 'auto',
                  objectFit: 'contain',
                  borderRadius: '14px',
                  boxShadow: '0 20px 55px rgba(0,0,0,0.7), 0 0 0 1px rgba(245,224,154,0.22)',
                  animation: currentSlide.fit === 'contain'
                    ? 'recFadeUp 0.7s ease both'
                    : `${motionName} ${Math.max(1.4, slideDurationSec + 0.4)}s ease-out forwards`,
                  animationPlayState: isPaused ? 'paused' : 'running',
                }}
              />
            )}
          </div>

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

      {/* ── FASE 3: FINALE + 12 UVAS + FUEGOS ARTIFICIALES + CARTA ── */}
      {phase === 'finale' && (
        <>
          <FireworksCanvas intense={allGrapesDone} />
          <div style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            maxWidth: '480px',
            padding: '28px 18px 44px',
            textAlign: 'center',
            animation: 'recFadeUp 0.7s ease',
          }}>
            <p style={{ fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.8)', margin: '0 0 6px' }}>
              ✦ &nbsp; las 12 uvas de año nuevo &nbsp; ✦
            </p>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(38px, 10vw, 56px)',
              fontWeight: 600,
              margin: '0 0 6px',
              lineHeight: 1.05,
            }}>
              <span className="rec-shimmer">¡Feliz 2027!</span>
            </h1>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontSize: '18px',
              color: 'rgba(255,255,255,0.84)',
              margin: '0 0 12px',
              lineHeight: 1.4,
            }}>
              {allGrapesDone
                ? '¡Las 12 uvas están listas! Que todo lo bonito se nos cumpla este 2027 🥂'
                : 'Toca cada uva del racimo: las doradas guardan mis deseos contigo y las moradas son para tus deseos.'}
            </p>

            {/* Leyenda y contador de campanadas */}
            <div style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '10px',
              padding: '6px 14px',
              borderRadius: '999px',
              background: 'rgba(15,6,8,0.65)',
              border: '1px solid rgba(201,168,76,0.32)',
              fontSize: '11px',
              color: 'rgba(255,255,255,0.85)',
              marginBottom: '16px',
              backdropFilter: 'blur(6px)',
            }}>
              <span style={{ color: '#f5e09a' }}>● Doradas: {litKevinCount}/6</span>
              <span style={{ opacity: 0.4 }}>|</span>
              <span style={{ color: '#d8b4fe' }}>● Moradas: {litHerCount}/6</span>
              <span style={{ opacity: 0.4 }}>|</span>
              <span>🔔 {totalLitGrapes}/12</span>
            </div>

            {/* Racimo interactivo de 12 uvas (4 · 4 · 3 · 1) */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginBottom: '22px',
              padding: '16px 12px 20px',
              borderRadius: '26px',
              background: 'radial-gradient(ellipse at top, rgba(126,34,105,0.18), rgba(15,6,8,0.45) 70%)',
              border: allGrapesDone ? '1.5px solid rgba(245,224,154,0.65)' : '1px solid rgba(201,168,76,0.2)',
              boxShadow: allGrapesDone ? '0 0 40px rgba(201,168,76,0.3)' : '0 14px 36px rgba(0,0,0,0.45)',
              transition: 'all 0.5s ease',
            }}>
              {/* Tallo y hojita SVG */}
              <svg width="86" height="36" viewBox="0 0 86 36" style={{ marginBottom: '-4px', pointerEvents: 'none' }}>
                <path d="M43 34 C43 20, 44 12, 48 4" stroke="#8a6d3b" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                <path d="M43 22 C28 16, 18 6, 12 10 C18 22, 28 28, 43 24 Z" fill="rgba(74, 124, 89, 0.85)" stroke="#86efac" strokeOpacity="0.45" strokeWidth="1" />
                <path d="M45 19 C58 12, 68 8, 74 13 C67 23, 56 26, 45 21 Z" fill="rgba(62, 107, 76, 0.82)" stroke="#86efac" strokeOpacity="0.35" strokeWidth="1" />
              </svg>

              {GRAPE_ROWS.map((row, rowIdx) => (
                <div
                  key={rowIdx}
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '8px',
                    marginTop: rowIdx === 0 ? '0px' : '-4px',
                  }}
                >
                  {row.map((grape) => {
                    const isLit = litGrapes.includes(grape.id);
                    const isGold = grape.owner === 'kevin';

                    const background = isGold
                      ? isLit
                        ? 'radial-gradient(circle at 35% 30%, #fff7d1 0%, #e5be58 45%, #8f6517 100%)'
                        : 'radial-gradient(circle at 35% 30%, rgba(245,224,154,0.34) 0%, rgba(160,118,38,0.28) 70%, rgba(45,26,8,0.6) 100%)'
                      : isLit
                      ? 'radial-gradient(circle at 35% 30%, #f3d6ff 0%, #9b4dca 48%, #4c1d5e 100%)'
                      : 'radial-gradient(circle at 35% 30%, rgba(216,180,254,0.32) 0%, rgba(107,33,128,0.32) 70%, rgba(30,8,40,0.65) 100%)';

                    const border = isGold
                      ? isLit ? '1.5px solid #fff3c4' : '1px solid rgba(245,224,154,0.55)'
                      : isLit ? '1.5px solid #f0abfc' : '1px solid rgba(216,180,254,0.52)';

                    const shadow = isLit
                      ? isGold
                        ? '0 0 18px rgba(245,224,154,0.75), inset 0 -6px 10px rgba(0,0,0,0.35)'
                        : '0 0 18px rgba(192,132,252,0.78), inset 0 -6px 10px rgba(0,0,0,0.35)'
                      : '0 6px 14px rgba(0,0,0,0.45)';

                    return (
                      <button
                        key={grape.id}
                        className="grape-btn"
                        onClick={() => handleOpenGrape(grape)}
                        aria-label={isGold ? `Deseo de Kevin ${grape.num}` : `Tu deseo ${grape.num}`}
                        style={{
                          background,
                          border,
                          boxShadow: shadow,
                          animation: !isLit ? 'recGrapePulse 2.6s ease-in-out infinite' : 'none',
                          animationDelay: `${(grape.num % 4) * 0.25}s`,
                        }}
                      >
                        <span style={{ fontSize: isLit ? '18px' : '15px', filter: isLit ? 'drop-shadow(0 0 4px rgba(0,0,0,0.4))' : 'none' }}>
                          {isLit ? (isGold ? grape.icon : '💜') : (isGold ? '✨' : '🍇')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Botones finales */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {litHerCount > 0 && (
                <button
                  onClick={handleShareWishesWhatsApp}
                  style={{
                    width: '100%',
                    padding: '13px',
                    borderRadius: '30px',
                    border: '1px solid rgba(134, 239, 172, 0.55)',
                    background: 'linear-gradient(135deg, rgba(22, 163, 74, 0.35), rgba(15, 118, 110, 0.35))',
                    color: '#ecfdf5',
                    fontSize: '12.5px',
                    fontWeight: 500,
                    letterSpacing: '0.8px',
                    cursor: 'pointer',
                    backdropFilter: 'blur(6px)',
                    boxShadow: litHerCount === 6 ? '0 0 22px rgba(74, 222, 128, 0.32)' : 'none',
                  }}
                >
                  💚 Enviarle mis deseos a Kevin (opcional)
                </button>
              )}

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
                {onBack ? 'Volver a Nuestros Meses' : 'Vamos a nuestro 2027 juntos ✨'}
              </button>
            </div>
          </div>
        </>
      )}

      {/* Modal de cada uva (deseo de Kevin o deseo de ella) */}
      {activeGrape && (
        <div
          onClick={() => setActiveGrape(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(8,2,8,0.88)',
            backdropFilter: 'blur(8px)',
            zIndex: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: activeGrape.owner === 'kevin'
                ? 'linear-gradient(145deg, #1b0e0a, #2c1b0e)'
                : 'linear-gradient(145deg, #1a0920, #2b1033)',
              border: activeGrape.owner === 'kevin'
                ? '1.5px solid rgba(245,224,154,0.65)'
                : '1.5px solid rgba(216,180,254,0.65)',
              borderRadius: '22px',
              padding: '28px 22px',
              maxWidth: '420px',
              width: '100%',
              textAlign: 'center',
              boxShadow: '0 22px 55px rgba(0,0,0,0.8)',
              animation: 'recFadeUp 0.35s ease',
            }}
          >
            <div style={{ fontSize: '42px', marginBottom: '8px' }}>
              {activeGrape.owner === 'kevin' ? activeGrape.icon : '🍇'}
            </div>
            <p style={{
              fontSize: '10px',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              color: activeGrape.owner === 'kevin' ? '#f5e09a' : '#d8b4fe',
              margin: '0 0 6px',
            }}>
              {activeGrape.owner === 'kevin'
                ? `Uva dorada #${activeGrape.num} · Mi deseo contigo`
                : `Uva morada #${activeGrape.num} · Tu deseo`}
            </p>
            <h3 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '28px',
              fontStyle: 'italic',
              fontWeight: 400,
              color: '#fff',
              margin: '0 0 14px',
            }}>
              {activeGrape.owner === 'kevin' ? activeGrape.title : 'Cierra un segundo los ojos…'}
            </h3>

            {activeGrape.owner === 'kevin' ? (
              <>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: 'italic',
                  fontSize: '20px',
                  lineHeight: 1.55,
                  color: 'rgba(255,255,255,0.9)',
                  margin: '0 0 22px',
                }}>
                  “{activeGrape.text}”
                </p>
                <button
                  onClick={() => setActiveGrape(null)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '30px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #c9a84c, #f5e09a)',
                    color: '#1a080d',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    letterSpacing: '1.2px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  Amén, que se cumpla ✨
                </button>
              </>
            ) : (
              <>
                <p style={{
                  fontSize: '13.5px',
                  lineHeight: 1.6,
                  color: 'rgba(255,255,255,0.8)',
                  margin: '0 0 14px',
                }}>
                  Piensa en tu deseo para este 2027. Si quieres guardarlo aquí en tu celular, escríbelo; si prefieres dejarlo en secreto, también vale.
                </p>
                <textarea
                  value={draftWish}
                  onChange={(e) => setDraftWish(e.target.value)}
                  placeholder="Escribe tu deseo (opcional)…"
                  rows={3}
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    borderRadius: '14px',
                    border: '1px solid rgba(216,180,254,0.4)',
                    background: 'rgba(0,0,0,0.35)',
                    color: '#fff',
                    padding: '12px 14px',
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '13.5px',
                    resize: 'none',
                    outline: 'none',
                    marginBottom: '14px',
                  }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <button
                    onClick={() => handleSaveHerWish(false)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '30px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #a855f7, #e879f9)',
                      color: '#fff',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      letterSpacing: '1.2px',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    {draftWish.trim() ? 'Guardar deseo 🍇' : 'Pedir este deseo 🍇'}
                  </button>
                  <button
                    onClick={() => handleSaveHerWish(true)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '30px',
                      border: '1px solid rgba(216,180,254,0.35)',
                      background: 'rgba(255,255,255,0.05)',
                      color: '#e9d5ff',
                      fontSize: '11.5px',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    Ya lo pensé en secreto ✨
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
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
              {onBack ? 'Cerrar y volver' : 'Vamos a nuestro 2027 juntos ✨'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
