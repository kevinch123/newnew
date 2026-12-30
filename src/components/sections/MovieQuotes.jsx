import { useState, useEffect, useRef } from 'react';
import BackButton from '../ui/BackButton';

const MOVIE_QUOTES_CSS = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @keyframes pulse {
    0% { transform: scale(1); opacity: 0.5; }
    50% { transform: scale(1.1); opacity: 1; }
    100% { transform: scale(1); opacity: 0.5; }
  }

  .quote-container {
    position: relative;
    width: 100%;
    height: 100vh;
    overflow: hidden;
    background: #000;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .quote-bg {
    position: absolute;
    top: -10%;
    left: -10%;
    width: 120%;
    height: 120%;
    background-size: cover;
    background-position: center;
    filter: blur(20px) brightness(0.3);
    z-index: 0;
    transition: background-image 0.5s ease-in-out;
  }

  .quote-card {
    position: relative;
    z-index: 10;
    width: 90%;
    max-width: 400px;
    height: 70vh;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 20px 50px rgba(0,0,0,0.8);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    background-size: cover;
    background-position: center;
    transition: opacity 0.4s ease-out, transform 0.4s ease-out;
    border: 1px solid rgba(255,255,255,0.1);
  }

  .quote-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 70%;
    background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 50%, transparent 100%);
    padding: 30px 20px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
  }

  .quote-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 28px;
    font-style: italic;
    color: #fff;
    line-height: 1.4;
    margin-bottom: 20px;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.8);
    animation: fadeUp 0.8s ease-out forwards;
  }

  .quote-author {
    font-family: 'Jost', sans-serif;
    font-size: 13px;
    color: #c9a84c;
    text-transform: uppercase;
    letter-spacing: 2px;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    animation: fadeUp 1s ease-out forwards;
    animation-delay: 0.3s;
    opacity: 0;
  }

  .audio-indicator {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    margin-left: 10px;
  }

  .audio-bar {
    width: 3px;
    height: 12px;
    background-color: #c9a84c;
    border-radius: 3px;
    animation: pulse 1s infinite;
  }

  .audio-bar:nth-child(2) { animation-delay: 0.2s; height: 16px; }
  .audio-bar:nth-child(3) { animation-delay: 0.4s; height: 10px; }

  .controls {
    position: absolute;
    right: 20px;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    flex-direction: column;
    gap: 20px;
    z-index: 20;
  }

  .nav-btn {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: rgba(255,255,255,0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.2);
    color: white;
    font-size: 24px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .nav-btn:hover {
    background: rgba(201,168,76,0.3);
    border-color: #c9a84c;
    transform: scale(1.1);
  }

  .nav-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    transform: none;
  }
`;

const QUOTES_DATA = [
  {
    id: 1,
    character: 'Pear Butter',
    movie: 'My Little Pony',
    quote: '"En mí como una canción estás."',
    image: '/images/my.jpg',
    audio: '/audio/en-mi-cancion-estas.mp3'
  },
  {
    id: 2,
    character: 'El Gato con Botas',
    movie: 'Shrek',
    quote: '"Una vida junto a ti, es todo lo que pueda desear."',
    image: '/images/gato.jpg',
    audio: '/audio/una-vida-junto-a-ti.mp3'
  },
  {
    id: 3,
    character: 'Mavis y Johnny',
    movie: 'Hotel Transylvania',
    quote: '"Eres mi click."',
    image: '/images/hotel.jpg',
    audio: '/audio/mavis-johnny-zing.mp3'
  },
  {
    id: 4,
    character: 'Flynn Rider',
    movie: 'Enredados',
    quote: '"Y de pronto todo se ve diferente, ahora que te veo."',
    image: '/images/enredados.png',
    audio: '/audio/veo-en-ti-la-luz.mp3'
  },
  {
    id: 5,
    character: 'Tarzán',
    movie: 'Tarzán',
    quote: '"En mi corazón tú vivirás, desde hoy será y para siempre, amor."',
    image: '/images/tarzan.jpg',
    audio: '/audio/tarzan-en-mi-corazon.mp3'
  }
];

export default function MovieQuotes({ onBack }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [key, setKey] = useState(0); // Forzar re-animación
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const touchStartY = useRef(null);

  useEffect(() => {
    if (!document.getElementById('moviequotes-css')) {
      const style = document.createElement('style');
      style.id = 'moviequotes-css';
      style.textContent = MOVIE_QUOTES_CSS;
      document.head.appendChild(style);
    }
  }, []);

  const handleNext = () => {
    if (currentIndex < QUOTES_DATA.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setKey((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setKey((prev) => prev + 1);
    }
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  // Navegación con flechas del teclado
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        if (currentIndex < QUOTES_DATA.length - 1) {
          setCurrentIndex((prev) => prev + 1);
          setKey((prev) => prev + 1);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        if (currentIndex > 0) {
          setCurrentIndex((prev) => prev - 1);
          setKey((prev) => prev + 1);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex]);

  // Intento de autoplay al cambiar de frase (en móvil puede requerir toque en ▶)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  }, [key]);

  const onTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };
  const onTouchEnd = (e) => {
    if (touchStartY.current === null) return;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (dy < -50) handleNext();
    if (dy > 50) handlePrev();
    touchStartY.current = null;
  };

  const currentQuote = QUOTES_DATA[currentIndex];

  return (
    <div className="quote-container" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {/* Botón de regreso */}
      <BackButton onClick={onBack} style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 50 }} />

      {/* Contador superior */}
      <div style={{
        position: 'absolute',
        top: '24px',
        right: '20px',
        zIndex: 50,
        padding: '6px 14px',
        borderRadius: '999px',
        background: 'rgba(0,0,0,0.55)',
        border: '1px solid rgba(201,168,76,0.4)',
        fontFamily: "'Jost', sans-serif",
        fontSize: '12px',
        color: '#f5e09a',
        letterSpacing: '2px',
        backdropFilter: 'blur(8px)',
      }}>
        {currentIndex + 1} / {QUOTES_DATA.length}
      </div>

      {/* Fondo desenfocado dinámico */}
      <div
        className="quote-bg"
        style={{ backgroundImage: `url(${currentQuote.image})` }}
      />

      {/* Controles laterales estilo TikTok */}
      <div className="controls">
        <button
          className="nav-btn"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          aria-label="Anterior"
        >
          ↑
        </button>
        <button
          className="nav-btn"
          onClick={toggleAudio}
          aria-label={isPlaying ? 'Pausar audio' : 'Reproducir audio'}
          style={{
            borderColor: isPlaying ? '#c9a84c' : 'rgba(255,255,255,0.35)',
            background: isPlaying ? 'rgba(201,168,76,0.28)' : 'rgba(255,255,255,0.12)',
            fontSize: '18px',
          }}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button
          className="nav-btn"
          onClick={handleNext}
          disabled={currentIndex === QUOTES_DATA.length - 1}
          aria-label="Siguiente"
        >
          ↓
        </button>
      </div>

      {/* Tarjeta Principal */}
      <div
        key={key}
        className="quote-card"
        style={{ backgroundImage: `url(${currentQuote.image})` }}
        onClick={toggleAudio}
      >
        <div className="quote-overlay">
          <p className="quote-text">{currentQuote.quote}</p>
          <div className="quote-author">
            🎬 {currentQuote.character} ({currentQuote.movie})

            {isPlaying && (
              <div className="audio-indicator">
                <div className="audio-bar"></div>
                <div className="audio-bar"></div>
                <div className="audio-bar"></div>
              </div>
            )}
          </div>
          {!isPlaying && (
            <p style={{
              margin: '10px 0 0',
              fontFamily: "'Jost', sans-serif",
              fontSize: '11px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: 'rgba(245,224,154,0.8)',
            }}>
              Toca para reproducir audio ▶
            </p>
          )}
        </div>
      </div>

      {/* Elemento de Audio */}
      <audio
        key={`audio-${key}`}
        ref={audioRef}
        src={currentQuote.audio}
        loop={false}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleNext}
      />
    </div>
  );
}
