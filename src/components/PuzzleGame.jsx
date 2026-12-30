import { useState, useEffect, useRef } from 'react';
import puzzle1 from '../assets/photosPuzzle/foto1.jpeg';
import puzzle2 from '../assets/photosPuzzle/foto2.jpeg';
import puzzle3 from '../assets/photosPuzzle/foto3.jpeg';
import puzzle4 from '../assets/photosPuzzle/foto4.jpeg';
import songAudio from '../assets/music/Carla Morrison Te Regalo (official video).mp3';

const PUZZLE_CSS = `
  @keyframes popIn {
    0% { transform: scale(0.92) translateY(18px); opacity: 0; }
    100% { transform: scale(1) translateY(0); opacity: 1; }
  }
  @keyframes pulseAura {
    0%, 100% { box-shadow: 0 0 25px rgba(201,168,76,0.4), inset 0 0 15px rgba(201,168,76,0.2); }
    50% { box-shadow: 0 0 50px rgba(201,168,76,0.85), inset 0 0 25px rgba(201,168,76,0.4); }
  }
  @keyframes shimmerGold {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes floatHeartConfetti {
    0% { transform: translateY(0) rotate(0deg) scale(0.8); opacity: 1; }
    100% { transform: translateY(-680px) rotate(360deg) scale(1.6); opacity: 0; }
  }

  .puzzle-shimmer {
    background: linear-gradient(105deg, #c9a84c 0%, #f5e09a 35%, #e8c35a 50%, #f5e09a 65%, #b8882a 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmerGold 4s linear infinite;
  }

  .puzzle-piece {
    position: relative;
    cursor: pointer;
    transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.22s ease, border-color 0.22s ease;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
  }
  .puzzle-piece:active {
    transform: scale(0.96);
  }
  .puzzle-piece.selected {
    transform: scale(1.08);
    z-index: 10;
    box-shadow: 0 0 25px #f5e09a, 0 8px 20px rgba(0,0,0,0.7) !important;
    border-color: #f5e09a !important;
  }
`;

const PUZZLE_LEVELS = [
  {
    level: 1,
    image: puzzle1,
    title: 'Recuerdo 1 de 4',
    subtitle: 'Nuestras Primeras Sonrisas',
    noteTitle: '✨ Tu Sonrisa Ilumina Todo',
    noteText: 'Cada instante a tu lado tiene algo mágico. Me encanta recordar cómo empezó todo y cómo tu sonrisa se convirtió en mi parte favorita de cada día.',
  },
  {
    level: 2,
    image: puzzle2,
    title: 'Recuerdo 2 de 4',
    subtitle: 'Nuestra Complicidad',
    noteTitle: '💖 El Mejor Equipo',
    noteText: 'Me fascina la conexión tan bonita que tenemos. No importa dónde estemos o qué hagamos, contigo cada momento simple se vuelve el más especial.',
  },
  {
    level: 3,
    image: puzzle3,
    title: 'Recuerdo 3 de 4',
    subtitle: 'Mi Lugar Seguro',
    noteTitle: '🌸 Mi Paz y Mi Alegría',
    noteText: 'Eres esa persona que me da calma en los días difíciles y me llena de felicidad. Admiro tu belleza, tu inteligencia y la forma tan linda en que me cuidas.',
  },
  {
    level: 4,
    image: puzzle4,
    title: 'Recuerdo 4 de 4',
    subtitle: '7 Meses Juntos',
    noteTitle: '🎉 ¡Completaste Nuestra Historia!',
    noteText: '¡Armaste todas nuestras fotos! Y así como en estos rompecabezas, desde el día en que llegaste a mi vida cada pieza encajó a la perfección. Feliz 7mo mes, mi niña hermosa.',
  },
];

const createPuzzleConfetti = (icons, count, durBase, durSpread, sizeBase, sizeSpread, maxDelay) => {
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push({
      id: i,
      char: icons[Math.floor(Math.random() * icons.length)],
      left: Math.random() * 94,
      delay: Math.random() * maxDelay,
      dur: durBase + Math.random() * durSpread,
      size: sizeBase + Math.random() * sizeSpread
    });
  }
  return items;
};

function createShuffledTiles() {
  const initial = Array.from({ length: 9 }, (_, i) => i);
  const shuffled = [...initial];
  let isDifferent = false;

  while (!isDifferent) {
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const correctInitial = shuffled.filter((val, idx) => val === idx).length;
    if (correctInitial < 5) {
      isDifferent = true;
    }
  }
  return shuffled;
}

export default function PuzzleGame({ onComplete, onNext, onOpenLetter, nextLabel }) {
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [tiles, setTiles] = useState(() => createShuffledTiles());
  const [selectedTileIndex, setSelectedTileIndex] = useState(null);
  const [isLevelCompleted, setIsLevelCompleted] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const audioRef = useRef(null);

  const currentLevel = PUZZLE_LEVELS[currentLevelIndex];
  const isFinalLevel = currentLevelIndex === PUZZLE_LEVELS.length - 1;

  // Inyectar CSS
  useEffect(() => {
    if (!document.getElementById('puzzle-game-css')) {
      const style = document.createElement('style');
      style.id = 'puzzle-game-css';
      style.textContent = PUZZLE_CSS;
      document.head.appendChild(style);
    }
  }, []);

  // Inicializar nivel
  const initLevel = () => {
    setIsLevelCompleted(false);
    setSelectedTileIndex(null);
    setShowPreview(false);
    setTiles(createShuffledTiles());
  };

  // Manejar click/tap en fichas
  const handleTileClick = (index) => {
    if (isLevelCompleted) return;

    if (selectedTileIndex === null) {
      setSelectedTileIndex(index);
    } else if (selectedTileIndex === index) {
      setSelectedTileIndex(null);
    } else {
      // Intercambiar
      const newTiles = [...tiles];
      const temp = newTiles[selectedTileIndex];
      newTiles[selectedTileIndex] = newTiles[index];
      newTiles[index] = temp;

      setTiles(newTiles);
      setSelectedTileIndex(null);

      // Comprobar si se resolvió
      const solved = newTiles.every((val, idx) => val === idx);
      if (solved) {
        handleLevelVictory();
      }
    }
  };

  // Manejar victoria del nivel
  const handleLevelVictory = () => {
    setIsLevelCompleted(true);

    if (isFinalLevel) {
      // Si es el nivel final, iniciar música romántica
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().then(() => {
          setIsPlayingMusic(true);
        }).catch(() => {});
      }

      // Lluvia de corazones masiva
      setConfetti(createPuzzleConfetti(['💖', '✨', '🌹', '🥂', '🎉', '🌟', '🥰'], 50, 3, 2.5, 16, 22, 2));
    } else {
      // Confeti sutil para niveles intermedios
      setConfetti(createPuzzleConfetti(['✨', '💖', '🌸'], 20, 2.5, 2, 14, 16, 1.5));
    }
  };

  // Pasar al siguiente rompecabezas
  const handleNextLevel = () => {
    if (currentLevelIndex < PUZZLE_LEVELS.length - 1) {
      setConfetti([]);
      setCurrentLevelIndex(prev => prev + 1);
      initLevel();
    }
  };

  // Alternar música
  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlayingMusic) {
      audioRef.current.pause();
      setIsPlayingMusic(false);
    } else {
      audioRef.current.play();
      setIsPlayingMusic(true);
    }
  };

  // Fichas en posición correcta
  const correctCount = tiles.filter((val, idx) => val === idx).length;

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
      padding: '24px 16px',
      fontFamily: "'Jost', sans-serif",
      color: '#fff',
      overflowY: 'auto',
      overflowX: 'hidden',
    }}>
      {/* Audio romántico para el nivel final */}
      <audio ref={audioRef} src={songAudio} loop preload="auto" />

      {/* Fondo con atmósfera romántica */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 70% 50% at 50% 10%, rgba(192,56,85,0.3) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 50% 90%, rgba(92,26,42,0.35) 0%, transparent 60%)
        `,
      }} />

      {/* Confeti flotante */}
      {isLevelCompleted && confetti.map((c) => (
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

      {/* Barra superior de controles */}
      <div style={{
        position: 'absolute',
        top: '18px',
        left: '20px',
        right: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 20,
      }}>
        {/* Control de música en el nivel final */}
        {isFinalLevel && isLevelCompleted ? (
          <button
            onClick={toggleMusic}
            style={{
              background: 'rgba(201,168,76,0.15)',
              border: '1px solid rgba(201,168,76,0.4)',
              borderRadius: '999px',
              padding: '6px 14px',
              color: '#f5e09a',
              fontSize: '11px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span>{isPlayingMusic ? '🔊' : '🔇'}</span>
            <span>{isPlayingMusic ? 'Música: Te Regalo' : 'Pausada'}</span>
          </button>
        ) : <div />}

        {/* Botones de saltar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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
              Saltar al Mes 8 →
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
      </div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '14px', position: 'relative', zIndex: 5, maxWidth: '420px', marginTop: '30px' }}>
        <p style={{
          fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase',
          color: 'rgba(201,168,76,0.7)', margin: '0 0 6px',
        }}>
          ✦ &nbsp; ROMPECABEZAS {currentLevelIndex + 1} DE {PUZZLE_LEVELS.length} &nbsp; ✦
        </p>

        {/* Indicadores de progreso (4 niveles) */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '10px',
        }}>
          {PUZZLE_LEVELS.map((lvl, idx) => {
            const isDone = idx < currentLevelIndex || (idx === currentLevelIndex && isLevelCompleted);
            const isCurrent = idx === currentLevelIndex;
            return (
              <div
                key={lvl.level}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '3px 10px',
                  borderRadius: '999px',
                  fontSize: '11px',
                  background: isDone
                    ? 'rgba(201,168,76,0.25)'
                    : isCurrent
                    ? 'rgba(201,168,76,0.1)'
                    : 'rgba(255,255,255,0.04)',
                  border: isCurrent
                    ? '1px solid #f5e09a'
                    : isDone
                    ? '1px solid rgba(201,168,76,0.4)'
                    : '1px solid rgba(255,255,255,0.1)',
                  color: isDone || isCurrent ? '#f5e09a' : 'rgba(255,255,255,0.3)',
                  transition: 'all 0.3s ease',
                }}
              >
                <span>{isDone ? '💖' : isCurrent ? '✨' : '🔒'}</span>
                <span>Foto {lvl.level}</span>
              </div>
            );
          })}
        </div>

        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(24px, 5.5vw, 34px)',
          fontWeight: 300, fontStyle: 'italic',
          margin: '0 0 4px',
          lineHeight: 1.1,
        }}>
          Armando <span className="puzzle-shimmer" style={{ fontStyle: 'normal', fontWeight: 600 }}>Nuestra Historia</span>
        </h1>

        <p style={{
          fontSize: '12.5px', color: 'rgba(255,255,255,0.65)', fontWeight: 300,
          margin: 0, lineHeight: 1.4,
        }}>
          {isLevelCompleted
            ? isFinalLevel
              ? '🎉 ¡Completaste todos los rompecabezas, mi amor! ❤️'
              : '✨ ¡Excelente! Lee tu nota y pasa a la siguiente foto:'
            : 'Toca una pieza y luego otra para intercambiarlas y armar la foto:'}
        </p>

        {/* Indicador de piezas en posición correcta */}
        {!isLevelCompleted && (
          <div style={{
            marginTop: '8px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(201,168,76,0.08)',
            padding: '3px 12px',
            borderRadius: '999px',
            border: '1px solid rgba(201,168,76,0.25)',
            fontSize: '11px',
            color: '#f5e09a',
          }}>
            <span>Piezas correctas: {correctCount} / 9</span>
            <span>{correctCount >= 6 ? '✨ ¡Casi listo!' : '🧩'}</span>
          </div>
        )}
      </div>

      {/* Contenedor del Rompecabezas 3x3 */}
      <div style={{
        position: 'relative',
        width: 'min(320px, 84vw)',
        height: 'min(320px, 84vw)',
        borderRadius: '20px',
        overflow: 'hidden',
        border: isLevelCompleted ? '3px solid #f5e09a' : '2px solid rgba(201,168,76,0.4)',
        boxShadow: isLevelCompleted ? '0 0 40px rgba(201,168,76,0.6)' : '0 15px 40px rgba(0,0,0,0.6)',
        animation: isLevelCompleted ? 'pulseAura 3s infinite' : 'popIn 0.8s ease',
        background: '#1a090e',
        zIndex: 5,
        transition: 'all 0.5s ease',
      }}>
        {/* GRID DE FICHAS */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(3, 1fr)',
          width: '100%',
          height: '100%',
          gap: isLevelCompleted ? '0px' : '3px',
          background: isLevelCompleted ? 'transparent' : 'rgba(201,168,76,0.2)',
          transition: 'gap 0.5s ease',
        }}>
          {tiles.map((tileIndex, currentIndex) => {
            const isSelected = selectedTileIndex === currentIndex;
            const isCorrect = tileIndex === currentIndex;

            // Coordenadas de corte 3x3
            const origCol = tileIndex % 3;
            const origRow = Math.floor(tileIndex / 3);
            const posX = (origCol / 2) * 100;
            const posY = (origRow / 2) * 100;

            return (
              <div
                key={currentIndex}
                onClick={() => handleTileClick(currentIndex)}
                className={`puzzle-piece ${isSelected ? 'selected' : ''}`}
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url(${currentLevel.image})`,
                  backgroundSize: '300% 300%',
                  backgroundPosition: `${posX}% ${posY}%`,
                  borderRadius: isLevelCompleted ? '0px' : '6px',
                  border: isLevelCompleted
                    ? 'none'
                    : isSelected
                    ? '2px solid #f5e09a'
                    : isCorrect
                    ? '1.5px solid rgba(201,168,76,0.6)'
                    : '1px solid rgba(255,255,255,0.1)',
                  boxShadow: isCorrect && !isLevelCompleted ? 'inset 0 0 8px rgba(201,168,76,0.3)' : 'none',
                  filter: isLevelCompleted ? 'brightness(1.05)' : isSelected ? 'brightness(1.15)' : 'none',
                  transition: 'border-radius 0.4s ease, border 0.3s ease, gap 0.4s ease',
                }}
              >
                {isCorrect && !isLevelCompleted && (
                  <div style={{
                    position: 'absolute',
                    top: '4px',
                    right: '4px',
                    fontSize: '10px',
                    filter: 'drop-shadow(0 0 4px #c9a84c)',
                    opacity: 0.7,
                  }}>
                    ✨
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Resplandor al ganar */}
        {isLevelCompleted && (
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, transparent 65%, rgba(15,6,8,0.85) 100%)',
            pointerEvents: 'none',
          }} />
        )}
      </div>

      {/* Controles bajo el rompecabezas mientras arma */}
      {!isLevelCompleted && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginTop: '14px',
          zIndex: 10,
        }}>
          {/* Botón ver foto original */}
          <button
            onClick={() => setShowPreview(!showPreview)}
            style={{
              background: 'rgba(201,168,76,0.1)',
              border: '1px solid rgba(201,168,76,0.3)',
              borderRadius: '999px',
              padding: '6px 16px',
              color: '#f5e09a',
              fontSize: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span>{showPreview ? '🙈 Ocultar foto' : '👀 Ver foto original'}</span>
          </button>

          {/* Botón mezclar */}
          <button
            onClick={() => initLevel(currentLevelIndex)}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '999px',
              padding: '6px 14px',
              color: 'rgba(255,255,255,0.7)',
              fontSize: '12px',
              cursor: 'pointer',
            }}
            title="Volver a mezclar"
          >
            🔄 Mezclar
          </button>

          {/* Botón resolver / saltar foto */}
          <button
            onClick={() => {
              setTiles(Array.from({ length: 9 }, (_, i) => i));
              handleLevelVictory();
            }}
            style={{
              background: 'rgba(201,168,76,0.1)',
              border: '1px solid rgba(201,168,76,0.35)',
              borderRadius: '999px',
              padding: '6px 14px',
              color: '#f5e09a',
              fontSize: '12px',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
            }}
            title="Saltar foto actual"
          >
            ⏭ Skip
          </button>
        </div>
      )}

      {/* Modal / Preview de foto original */}
      {showPreview && !isLevelCompleted && (
        <div
          onClick={() => setShowPreview(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            animation: 'popIn 0.3s ease',
          }}
        >
          <div style={{
            position: 'relative',
            maxWidth: '300px',
            width: '100%',
            borderRadius: '16px',
            overflow: 'hidden',
            border: '2px solid #c9a84c',
            boxShadow: '0 10px 40px rgba(0,0,0,0.8)',
          }}>
            <img src={currentLevel.image} alt="Original" style={{ width: '100%', display: 'block' }} />
            <div style={{
              background: '#15060a',
              padding: '10px',
              textAlign: 'center',
              color: '#f5e09a',
              fontSize: '12px',
              letterSpacing: '1px',
            }}>
              {currentLevel.title} (Toca para cerrar) ✕
            </div>
          </div>
        </div>
      )}

      {/* NOTA DE AMOR / CELEBRACIÓN AL COMPLETAR CADA FOTO */}
      {isLevelCompleted && (
        <div style={{
          marginTop: '16px',
          maxWidth: '360px',
          width: '100%',
          textAlign: 'center',
          zIndex: 15,
          animation: 'popIn 0.5s ease forwards',
        }}>
          {/* Tarjeta con la nota especial del nivel */}
          <div style={{
            background: 'linear-gradient(145deg, rgba(201,168,76,0.15), rgba(192,56,85,0.12))',
            border: '1px solid rgba(201,168,76,0.4)',
            borderRadius: '18px',
            padding: '16px 20px',
            marginBottom: '14px',
            backdropFilter: 'blur(10px)',
          }}>
            <h3 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '22px',
              fontWeight: 400,
              fontStyle: 'italic',
              color: '#f5e09a',
              margin: '0 0 6px',
            }}>
              {currentLevel.noteTitle}
            </h3>
            <p style={{
              fontSize: '13.5px',
              color: 'rgba(255,255,255,0.9)',
              lineHeight: 1.6,
              margin: 0,
              fontStyle: 'italic',
              fontFamily: "'Cormorant Garamond', serif",
            }}>
              "{currentLevel.noteText}"
            </p>
          </div>

          {/* Botones según sea nivel intermedio o final */}
          {!isFinalLevel ? (
            <button
              onClick={handleNextLevel}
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
              Siguiente Foto ({currentLevelIndex + 2}/4) ➔
            </button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {onNext && (
                <button
                  onClick={onNext}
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
                  {nextLabel || 'Siguiente capítulo: Mes 8 ➔'}
                </button>
              )}

              {onOpenLetter && (
                <button
                  onClick={onOpenLetter}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: onNext ? 'rgba(201,168,76,0.12)' : 'linear-gradient(135deg, #c9a84c, #f5e09a)',
                    color: onNext ? '#f5e09a' : '#1a080d',
                    border: onNext ? '1px solid rgba(201,168,76,0.4)' : 'none',
                    borderRadius: '30px',
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '12.5px',
                    fontWeight: 600,
                    letterSpacing: '1.2px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    boxShadow: onNext ? 'none' : '0 4px 18px rgba(201,168,76,0.4)',
                    transition: 'all 0.25s ease',
                  }}
                >
                  Leer Gran Carta del 7mo Mes 💌
                </button>
              )}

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
      )}
    </div>
  );
}
