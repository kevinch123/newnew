import { useState, useEffect, useRef, useCallback } from 'react';
import { PHOTOS } from '../../data/media';

const SCRATCH_CSS = `
  @keyframes popIn {
    0% { transform: scale(0.9) translateY(20px); opacity: 0; }
    100% { transform: scale(1) translateY(0); opacity: 1; }
  }
  @keyframes shimmerGold {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes bounceGentle {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }
  @keyframes pulseBorder {
    0%, 100% { box-shadow: 0 0 20px rgba(201,168,76,0.3); }
    50% { box-shadow: 0 0 40px rgba(201,168,76,0.7); }
  }
  @keyframes floatHeartConfetti {
    0% { transform: translateY(0) rotate(0deg) scale(0.8); opacity: 1; }
    100% { transform: translateY(-600px) rotate(360deg) scale(1.5); opacity: 0; }
  }

  .scratch-shimmer-text {
    background: linear-gradient(105deg, #c9a84c 0%, #f5e09a 35%, #e8c35a 50%, #f5e09a 65%, #b8882a 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmerGold 4s linear infinite;
  }

  .scratch-ticket {
    background: linear-gradient(160deg, #18090d 0%, #100508 50%, #200d14 100%);
    border: 2px solid #c9a84c;
    border-radius: 24px;
    position: relative;
    box-shadow: 0 25px 60px rgba(0,0,0,0.8), 0 0 30px rgba(201,168,76,0.25);
    overflow: hidden;
    animation: popIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  .scratch-hint {
    animation: bounceGentle 1.8s ease-in-out infinite;
  }

  .ticket-reward-item {
    display: flex;
    align-items: center;
    gap: 12px;
    background: rgba(201,168,76,0.06);
    border: 1px solid rgba(201,168,76,0.2);
    border-radius: 12px;
    padding: 10px 14px;
    margin-bottom: 8px;
    text-align: left;
    transition: transform 0.2s ease;
  }
  .ticket-reward-item:hover {
    transform: scale(1.02);
    border-color: rgba(201,168,76,0.5);
  }
`;

const createConfettiBurst = (chars, count, durBase, durSpread, sizeBase, sizeSpread) => {
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push({
      id: i,
      char: chars[Math.floor(Math.random() * chars.length)],
      left: Math.random() * 95,
      delay: Math.random() * 2,
      dur: durBase + Math.random() * durSpread,
      size: sizeBase + Math.random() * sizeSpread
    });
  }
  return items;
};

export default function ScratchGame({ onComplete, onNext }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const [hasStartedScratching, setHasStartedScratching] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const isDrawing = useRef(false);
  const lastPoint = useRef(null);
  const scratchCount = useRef(0);
  const isRevealedRef = useRef(false);
  const hasStartedRef = useRef(false);

  // Inyectar CSS
  useEffect(() => {
    if (!document.getElementById('scratch-game-css')) {
      const style = document.createElement('style');
      style.id = 'scratch-game-css';
      style.textContent = SCRATCH_CSS;
      document.head.appendChild(style);
    }
  }, []);

  // Inicializar Canvas con capa dorada (sin borrar el progreso si ya empezó o ya fue revelado)
  const initCanvas = useCallback((force = false) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    if (!force && (hasStartedRef.current || isRevealedRef.current)) return;

    const width = container.offsetWidth || container.getBoundingClientRect().width;
    const height = container.offsetHeight || container.getBoundingClientRect().height;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Fondo dorado metálico
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#a67c1e');
    grad.addColorStop(0.25, '#d4af37');
    grad.addColorStop(0.5, '#fce599');
    grad.addColorStop(0.75, '#c9a84c');
    grad.addColorStop(1, '#8a6416');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Borde interior elegante en el canvas
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 3;
    ctx.strokeRect(12, 12, width - 24, height - 24);

    // Decoraciones de estrellas doradas y destellos
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.font = '16px serif';
    const stars = [
      { x: 30, y: 40 }, { x: width - 40, y: 40 },
      { x: 40, y: height - 40 }, { x: width - 40, y: height - 40 },
      { x: 35, y: height / 2 }, { x: width - 40, y: height / 2 }
    ];
    stars.forEach(s => ctx.fillText('✦', s.x, s.y));

    // Sello central dorado estilo postal de lujo
    ctx.save();
    const cx = width / 2;
    const cy = height / 2;

    // Círculo exterior del sello
    ctx.beginPath();
    ctx.arc(cx, cy, 75, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(80, 20, 30, 0.25)';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.stroke();

    // Círculo interior
    ctx.beginPath();
    ctx.arc(cx, cy, 68, 0, Math.PI * 2);
    ctx.strokeStyle = '#fce599';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([]);
    ctx.stroke();

    // Texto del sello
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    ctx.font = 'bold 24px "Cormorant Garamond", serif';
    ctx.fillStyle = '#fff';
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 4;
    ctx.fillText('7 MESES', cx, cy - 22);

    ctx.font = '22px sans-serif';
    ctx.fillText('💖', cx, cy + 3);

    ctx.font = '600 12px "Jost", sans-serif';
    ctx.fillStyle = '#fffdf0';
    ctx.letterSpacing = '2px';
    ctx.fillText('RÁSCAME AQUÍ', cx, cy + 28);

    ctx.restore();

    // Texto inferior con instrucción sutil
    ctx.fillStyle = 'rgba(20, 5, 8, 0.75)';
    ctx.font = '500 11px "Jost", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ Desliza tu dedito o el mouse ✨', width / 2, height - 32);
  }, []);

  useEffect(() => {
    initCanvas(true);
    const handleResize = () => initCanvas(false);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [initCanvas]);

  // Lanzar revelación completa y celebración
  const triggerReveal = useCallback(() => {
    if (isRevealedRef.current) return;
    isRevealedRef.current = true;
    setIsRevealed(true);
    setScratchPercent(100);
    setConfetti(createConfettiBurst(['💖', '✨', '🌹', '🥂', '🎉', '🌟'], 40, 3, 2.5, 16, 20));
  }, []);

  // Calcular porcentaje raspado
  const calculateScratchPercent = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealedRef.current) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Muestreo optimizado cada 16 píxeles
    const step = 16;
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;
    let transparentCount = 0;
    let totalSamples = 0;

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        totalSamples++;
        const alphaIndex = (y * width + x) * 4 + 3;
        if (data[alphaIndex] < 128) {
          transparentCount++;
        }
      }
    }

    const percent = Math.round((transparentCount / totalSamples) * 100);
    setScratchPercent(percent);

    // Revelar automáticamente a partir del 45%
    if (percent >= 45) {
      triggerReveal();
    }
  }, [triggerReveal]);

  // Coordenadas de toque / puntero / mouse relativas al canvas
  const getCoordinates = useCallback((e) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
    const clientX = touch ? touch.clientX : e.clientX;
    const clientY = touch ? touch.clientY : e.clientY;
    if (typeof clientX !== 'number' || typeof clientY !== 'number') return null;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }, []);

  // Raspar en el canvas (usa setTransform para NO duplicar dpr en celulares con pantalla Retina/2x/3x)
  const scratch = useCallback((coords) => {
    const canvas = canvasRef.current;
    if (!canvas || !coords) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 54;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    if (lastPoint.current) {
      ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
    } else {
      ctx.arc(coords.x, coords.y, 27, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPoint.current = coords;

    scratchCount.current += 1;
    if (scratchCount.current % 10 === 0) {
      calculateScratchPercent();
    }
  }, [calculateScratchPercent]);

  const handleStart = useCallback((e) => {
    if (isRevealedRef.current) return;
    if (e.cancelable) e.preventDefault();
    isDrawing.current = true;
    hasStartedRef.current = true;
    setHasStartedScratching(true);
    const coords = getCoordinates(e);
    scratch(coords);
  }, [getCoordinates, scratch]);

  const handleMove = useCallback((e) => {
    if (!isDrawing.current || isRevealedRef.current) return;
    if (e.cancelable) e.preventDefault();
    const coords = getCoordinates(e);
    scratch(coords);
  }, [getCoordinates, scratch]);

  const handleEnd = useCallback(() => {
    if (!isDrawing.current) return;
    isDrawing.current = false;
    lastPoint.current = null;
    calculateScratchPercent();
  }, [calculateScratchPercent]);

  // Listeners táctiles no pasivos para que iOS/Android no bloqueen el raspado con el scroll
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onTouchStart = (e) => handleStart(e);
    const onTouchMove = (e) => handleMove(e);
    const onTouchEnd = () => handleEnd();

    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd);
    canvas.addEventListener('touchcancel', onTouchEnd);

    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
      canvas.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [handleStart, handleMove, handleEnd]);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#0f0608',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px 16px',
      fontFamily: "'Jost', sans-serif",
      color: '#fff',
      overflowY: 'auto',
      overflowX: 'hidden',
    }}>
      {/* Fondo con resplandores románticos */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 70% 50% at 50% 10%, rgba(192,56,85,0.3) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 50% 90%, rgba(92,26,42,0.35) 0%, transparent 60%)
        `,
      }} />

      {/* Confeti / corazones cuando gana */}
      {isRevealed && confetti.map((c) => (
        <div
          key={c.id}
          style={{
            position: 'absolute',
            left: `${c.left}%`,
            bottom: '-20px',
            fontSize: `${c.size}px`,
            pointerEvents: 'none',
            zIndex: 100,
            animation: `floatHeartConfetti ${c.dur}s ${c.delay}s ease-in forwards`,
          }}
        >
          {c.char}
        </div>
      ))}

      {/* Botones superiores */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        zIndex: 10,
      }}>
        {onNext && (
          <button
            onClick={onNext}
            style={{
              background: 'rgba(201,168,76,0.12)',
              border: '1px solid rgba(201,168,76,0.38)',
              borderRadius: '999px',
              padding: '6px 14px',
              color: '#f5e09a',
              fontSize: '11px',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.25s ease',
            }}
          >
            Saltar →
          </button>
        )}
        <button
          onClick={onComplete}
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(201,168,76,0.3)',
            borderRadius: '999px',
            padding: '6px 14px',
            color: 'rgba(201,168,76,0.8)',
            fontSize: '11px',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            backdropFilter: 'blur(8px)',
            transition: 'all 0.25s ease',
          }}
        >
          Entrar directo ✕
        </button>
      </div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '20px', position: 'relative', zIndex: 5, maxWidth: '440px' }}>
        <p style={{
          fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase',
          color: 'rgba(201,168,76,0.7)', margin: '0 0 6px',
        }}>
          ✦ &nbsp; dinámica del 7mo mes &nbsp; ✦
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(28px, 6vw, 40px)',
          fontWeight: 300, fontStyle: 'italic',
          margin: '0 0 8px',
          lineHeight: 1.1,
        }}>
          Rasca y Gana <span className="scratch-shimmer-text" style={{ fontStyle: 'normal', fontWeight: 600 }}>del Amor</span>
        </h1>
        <p style={{
          fontSize: '13px', color: 'rgba(255,255,255,0.65)', fontWeight: 300,
          margin: 0, lineHeight: 1.5,
        }}>
          {isRevealed
            ? '🎉 ¡Premio desbloqueado con éxito! Feliz 7mo mes mi vida ❤️'
            : 'Desliza con tu dedo o mouse sobre la tarjeta dorada para raspar y descubrir tu sorpresa:'}
        </p>

        {/* Indicador de progreso */}
        {!isRevealed && hasStartedScratching && (
          <div style={{
            marginTop: '10px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(201,168,76,0.1)',
            padding: '4px 14px',
            borderRadius: '999px',
            border: '1px solid rgba(201,168,76,0.3)',
            fontSize: '11px',
            color: '#f5e09a',
          }}>
            <span>Descubierto: {scratchPercent}%</span>
            <span>✨</span>
          </div>
        )}
      </div>

      {/* Contenedor de la Tarjeta Rasca y Gana */}
      <div
        ref={containerRef}
        className="scratch-ticket"
        style={{
          width: '100%',
          maxWidth: '360px',
          minHeight: '490px',
          zIndex: 5,
          userSelect: 'none',
          WebkitUserSelect: 'none',
          animation: isRevealed ? 'popIn 0.5s ease, pulseBorder 3s infinite' : 'popIn 0.8s ease',
        }}
      >
        {/* ── CAPA OCULTA: CONTENIDO DEL PREMIO ── */}
        <div style={{
          padding: '28px 22px 24px',
          height: '100%',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          justifyContent: 'space-between',
        }}>
          {/* Sello de ganador */}
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'linear-gradient(135deg, rgba(201,168,76,0.25), rgba(192,56,85,0.2))',
              border: '1px solid rgba(201,168,76,0.5)',
              borderRadius: '999px',
              padding: '4px 14px',
              fontSize: '10px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#f5e09a',
              marginBottom: '12px',
            }}>
              <span>✦</span> TICKET GANADOR OFICIAL <span>✦</span>
            </div>

            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '26px',
              fontWeight: 400,
              fontStyle: 'italic',
              color: '#fff',
              margin: '0 0 4px',
              lineHeight: 1.2,
            }}>
              ¡Premio Especial del 7mo Mes!
            </h2>
            <p style={{
              fontSize: '11px',
              color: 'rgba(201,168,76,0.8)',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              margin: '0 0 16px',
            }}>
              7 Meses Construyendo Nuestro Amor
            </p>
          </div>

          {/* Foto de nosotros */}
          <div style={{
            position: 'relative',
            width: '110px',
            height: '110px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid #c9a84c',
            boxShadow: '0 0 20px rgba(201,168,76,0.4)',
            marginBottom: '16px',
          }}>
            <img
              src={PHOTOS.inicioMiradasOjos}
              alt="Nosotros"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Cupones y Recompensas */}
          <div style={{ width: '100%', marginBottom: '14px' }}>
            <div className="ticket-reward-item">
              <span style={{ fontSize: '20px' }}>✨</span>
              <div>
                <p style={{ margin: 0, fontSize: '12px', fontWeight: 500, color: '#f5e09a' }}>
                  Vale por una Cita Sorpresa
                </p>
                <p style={{ margin: 0, fontSize: '10px', color: 'rgba(255,255,255,0.6)' }}>
                  Una salida planeada por mí: yo me encargo de todo, tú solo déjate consentir.
                </p>
              </div>
            </div>

            <div className="ticket-reward-item">
              <span style={{ fontSize: '20px' }}>🫂</span>
              <div>
                <p style={{ margin: 0, fontSize: '12px', fontWeight: 500, color: '#f5e09a' }}>
                  Abrazos y Mimos Ilimitados
                </p>
                <p style={{ margin: 0, fontSize: '10px', color: 'rgba(255,255,255,0.6)' }}>
                  Válidos en cualquier momento y sin fecha de caducidad.
                </p>
              </div>
            </div>

            <div className="ticket-reward-item">
              <span style={{ fontSize: '20px' }}>💖</span>
              <div>
                <p style={{ margin: 0, fontSize: '12px', fontWeight: 500, color: '#f5e09a' }}>
                  Amor Incondicional
                </p>
                <p style={{ margin: 0, fontSize: '10px', color: 'rgba(255,255,255,0.6)' }}>
                  De tu novio Kevin hoy, mañana y siempre.
                </p>
              </div>
            </div>
          </div>

          {/* Mensaje de Kevin */}
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
            fontSize: '14px',
            color: 'rgba(255,255,255,0.8)',
            margin: '0 0 18px',
            lineHeight: 1.5,
            padding: '0 8px',
          }}>
            "Dicen que el 7 es de la suerte, pero mi mayor premio ha sido tenerte a mi lado durante estos siete meses."
          </p>

          {/* Botones de acción cuando se revela */}
          {isRevealed && (
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                onClick={onNext || onComplete}
                style={{
                  width: '100%',
                  padding: '13px',
                  background: 'linear-gradient(135deg, #c9a84c, #f5e09a)',
                  color: '#1a080d',
                  border: 'none',
                  borderRadius: '30px',
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '13px',
                  fontWeight: 600,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  boxShadow: '0 4px 18px rgba(201,168,76,0.4)',
                  transition: 'all 0.25s ease',
                }}
              >
                Continuar a los Rompecabezas 🧩 ➔
              </button>

              <button
                onClick={onComplete}
                style={{
                  width: '100%',
                  padding: '11px',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#fff',
                  border: '1px solid rgba(201,168,76,0.3)',
                  borderRadius: '30px',
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '12px',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                Entrar a Nuestra App ✨
              </button>
            </div>
          )}
        </div>

        {/* ── CAPA SUPERIOR: CANVAS RASCABLE ── */}
        <canvas
          ref={canvasRef}
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
            cursor: isRevealed ? 'default' : 'grab',
            touchAction: 'none',
            WebkitUserSelect: 'none',
            userSelect: 'none',
            opacity: isRevealed ? 0 : 1,
            pointerEvents: isRevealed ? 'none' : 'auto',
            transition: 'opacity 0.7s ease',
          }}
        />

        {/* Pista flotante sobre el canvas antes de raspar */}
        {!hasStartedScratching && !isRevealed && (
          <div
            className="scratch-hint"
            style={{
              position: 'absolute',
              bottom: '18px',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 12,
              pointerEvents: 'none',
              background: 'rgba(15,6,8,0.85)',
              border: '1px solid #c9a84c',
              borderRadius: '999px',
              padding: '6px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              color: '#f5e09a',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
            }}
          >
            <span>👆</span>
            <span>¡Rasca aquí!</span>
          </div>
        )}
      </div>
    </div>
  );
}
