import { useState, useEffect } from 'react';
import { MEMORY_PAIRS, MONTH_8_LETTER } from '../../data/specialChapters';

const MEMORY_CSS = `
  @keyframes memFadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes memShimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes memPulseGold {
    0%, 100% { box-shadow: 0 0 18px rgba(201,168,76,0.3); }
    50%      { box-shadow: 0 0 34px rgba(201,168,76,0.65); }
  }

  .mem-shimmer {
    background: linear-gradient(105deg, #c9a84c 0%, #f5e09a 35%, #e8c35a 50%, #f5e09a 65%, #b8882a 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: memShimmer 4s linear infinite;
  }

  .mem-card-scene {
    perspective: 900px;
    aspect-ratio: 3 / 4;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
  }

  .mem-card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.55s cubic-bezier(0.34, 1.3, 0.64, 1);
  }

  .mem-card-inner.flipped {
    transform: rotateY(180deg);
  }

  .mem-card-face {
    position: absolute;
    inset: 0;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    border-radius: 14px;
    overflow: hidden;
  }

  .mem-card-front {
    background: linear-gradient(145deg, rgba(201,168,76,0.16), rgba(92,26,42,0.28));
    border: 1px solid rgba(201,168,76,0.45);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    box-shadow: 0 8px 20px rgba(0,0,0,0.45);
  }

  .mem-card-back {
    transform: rotateY(180deg);
    background: #1a090e;
    border: 1.5px solid #c9a84c;
    box-shadow: 0 8px 24px rgba(0,0,0,0.55);
  }

  .mem-card-back.matched {
    border-color: #f5e09a;
    animation: memPulseGold 2.6s ease-in-out infinite;
  }
`;

function buildDeck() {
  const deck = MEMORY_PAIRS.flatMap((pair) => [
    { uid: `${pair.id}-a`, pairId: pair.id, ...pair },
    { uid: `${pair.id}-b`, pairId: pair.id, ...pair },
  ]);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export default function MemoryGame({ onNext, onComplete, onBack, nextLabel }) {
  const [cards, setCards] = useState(() => buildDeck());
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedIds, setMatchedIds] = useState([]);
  const [isChecking, setIsChecking] = useState(false);
  const [activePhrase, setActivePhrase] = useState(null);
  const [showLetterModal, setShowLetterModal] = useState(false);

  const isCompleted = matchedIds.length === MEMORY_PAIRS.length;

  useEffect(() => {
    if (!document.getElementById('memory-game-css')) {
      const style = document.createElement('style');
      style.id = 'memory-game-css';
      style.textContent = MEMORY_CSS;
      document.head.appendChild(style);
    }
  }, []);

  const handleRestart = () => {
    setCards(buildDeck());
    setFlippedIndices([]);
    setMatchedIds([]);
    setIsChecking(false);
    setActivePhrase(null);
    setShowLetterModal(false);
  };

  const handleCardClick = (index) => {
    if (isChecking || isCompleted) return;
    if (flippedIndices.includes(index)) return;
    const card = cards[index];
    if (matchedIds.includes(card.pairId)) return;

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setIsChecking(true);
      const [firstIdx, secondIdx] = nextFlipped;
      const first = cards[firstIdx];
      const second = cards[secondIdx];

      if (first.pairId === second.pairId) {
        setTimeout(() => {
          setMatchedIds((prev) => {
            const updated = [...prev, first.pairId];
            if (updated.length === MEMORY_PAIRS.length) {
              setTimeout(() => setShowLetterModal(true), 650);
            }
            return updated;
          });
          setActivePhrase({ icon: first.icon, label: first.label, phrase: first.phrase });
          setFlippedIndices([]);
          setIsChecking(false);
        }, 480);
      } else {
        setTimeout(() => {
          setFlippedIndices([]);
          setIsChecking(false);
        }, 850);
      }
    }
  };

  const handleSkipOrExit = () => {
    if (onBack) onBack();
    else if (onComplete) onComplete();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#0f0608',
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
      {/* Fondo */}
      <div style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 70% 50% at 50% 0%, rgba(192,56,85,0.28) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 50% 100%, rgba(92,26,42,0.32) 0%, transparent 60%)
        `,
      }} />

      {/* Barra superior */}
      <div style={{
        width: '100%',
        maxWidth: '520px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        zIndex: 10,
        marginBottom: '12px',
      }}>
        <button
          onClick={handleSkipOrExit}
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
            Saltar al Mes 9 →
          </button>
        )}
      </div>

      {/* Header */}
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 10, maxWidth: '460px', marginBottom: '16px' }}>
        <p style={{ fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.7)', margin: '0 0 6px' }}>
          ✦ &nbsp; capítulo 8 · mes 8 &nbsp; ✦
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(28px, 6vw, 40px)',
          fontWeight: 300,
          fontStyle: 'italic',
          margin: '0 0 6px',
          lineHeight: 1.1,
        }}>
          Memorama <span className="mem-shimmer" style={{ fontStyle: 'normal', fontWeight: 600 }}>del Amor</span>
        </h1>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', fontWeight: 300, margin: '0 0 10px' }}>
          Encuentra las 6 parejas para descubrir los mensajes de nuestro octavo mes.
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
          <span>Parejas encontradas: {matchedIds.length} / {MEMORY_PAIRS.length}</span>
          <span>{isCompleted ? '💖' : '✨'}</span>
        </div>
      </div>

      {/* Frase recién desbloqueada */}
      {activePhrase && !showLetterModal && (
        <div style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '440px',
          width: '100%',
          marginBottom: '14px',
          padding: '12px 16px',
          borderRadius: '14px',
          background: 'linear-gradient(145deg, rgba(201,168,76,0.14), rgba(192,56,85,0.12))',
          border: '1px solid rgba(201,168,76,0.4)',
          textAlign: 'center',
          animation: 'memFadeUp 0.4s ease',
        }}>
          <p style={{ margin: '0 0 4px', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#f5e09a' }}>
            {activePhrase.icon} {activePhrase.label}
          </p>
          <p style={{ margin: 0, fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '16px', color: 'rgba(255,255,255,0.9)' }}>
            “{activePhrase.phrase}”
          </p>
        </div>
      )}

      {/* Grid 3x4 (móvil) / 4x3 (escritorio) */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        maxWidth: '460px',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '10px',
      }}>
        {cards.map((card, index) => {
          const isMatched = matchedIds.includes(card.pairId);
          const isFlipped = flippedIndices.includes(index) || isMatched;

          return (
            <div key={card.uid} className="mem-card-scene" onClick={() => handleCardClick(index)}>
              <div className={`mem-card-inner ${isFlipped ? 'flipped' : ''}`}>
                <div className="mem-card-face mem-card-front">
                  <span style={{ fontSize: '20px', color: 'rgba(245,224,154,0.85)' }}>✦</span>
                  <span style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.65)' }}>
                    Mes 8
                  </span>
                </div>
                <div className={`mem-card-face mem-card-back ${isMatched ? 'matched' : ''}`}>
                  <img
                    src={card.image}
                    alt={card.label}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 'auto 0 0 0',
                    padding: '6px 4px',
                    background: 'linear-gradient(to top, rgba(15,6,8,0.9), transparent)',
                    textAlign: 'center',
                    fontSize: '10px',
                    color: '#f5e09a',
                  }}>
                    {card.icon} {card.label}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controles inferiores */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '10px',
        marginTop: '18px',
        position: 'relative',
        zIndex: 10,
      }}>
        <button
          onClick={handleRestart}
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '999px',
            padding: '8px 16px',
            color: 'rgba(255,255,255,0.8)',
            fontSize: '12px',
            cursor: 'pointer',
          }}
        >
          🔄 Mezclar de nuevo
        </button>

        {isCompleted && (
          <button
            onClick={() => setShowLetterModal(true)}
            style={{
              background: 'linear-gradient(135deg, #c9a84c, #f5e09a)',
              border: 'none',
              borderRadius: '999px',
              padding: '9px 20px',
              color: '#1a080d',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            💌 Ver Carta del Mes 8
          </button>
        )}
      </div>

      {/* Modal carta final del Mes 8 */}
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
              background: 'linear-gradient(145deg, #1a0a0f, #2d1218)',
              border: '1.5px solid rgba(201,168,76,0.5)',
              borderRadius: '22px',
              padding: '32px 24px',
              maxWidth: '460px',
              width: '100%',
              maxHeight: '86vh',
              overflowY: 'auto',
              textAlign: 'center',
              boxShadow: '0 20px 55px rgba(0,0,0,0.65)',
              animation: 'memFadeUp 0.45s ease',
            }}
          >
            <div style={{ fontSize: '42px', marginBottom: '10px' }}>💞</div>
            <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.75)', margin: '0 0 6px' }}>
              {MONTH_8_LETTER.subtitle}
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '30px',
              fontStyle: 'italic',
              fontWeight: 400,
              color: '#f5e09a',
              margin: '0 0 16px',
            }}>
              {MONTH_8_LETTER.title}
            </h2>
            <p style={{
              fontSize: '14.5px',
              lineHeight: 1.75,
              color: 'rgba(255,255,255,0.85)',
              margin: '0 0 14px',
              textAlign: 'left',
              whiteSpace: 'pre-line',
            }}>
              {MONTH_8_LETTER.message}
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '18px', color: '#f5e09a', margin: '0 0 22px' }}>
              {MONTH_8_LETTER.author}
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
                  {nextLabel || 'Siguiente capítulo: Mes 9 ✨ →'}
                </button>
              )}
              <button
                onClick={handleSkipOrExit}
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
