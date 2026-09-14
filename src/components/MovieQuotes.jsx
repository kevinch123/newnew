import { useState, useEffect, useRef } from 'react';
import BackButton from './ui/BackButton';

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
    audio: '/audio/En Mi Como Una Canción Estás [Letra]💛 [WdEAflchBa8].mp3'
  },
  {
    id: 2,
    character: 'El Gato con Botas',
    movie: 'Shrek',
    quote: '"Una vida junto a ti, es todo lo que pueda desear."',
    image: '/images/gato.jpg',
    audio: '/audio/una vida junto a ti es todo lo que puedo desear 🎧❤️🎶 [3XKGHw8sWRA].mp3'
  },
  {
    id: 3,
    character: 'Mavis y Johnny',
    movie: 'Hotel Transylvania',
    quote: '"Eres mi click."',
    image: '/images/hotel.jpg',
    audio: '/audio/La canción de Mavis y Johnny Zing _ Hotel Transylvania _ Clip en Español [L_5ANkJIr-c].mp3'
  },
  {
    id: 4,
    character: 'Flynn Rider',
    movie: 'Enredados',
    quote: '"Y de pronto todo se ve diferente, ahora que te veo."',
    image: '/images/enredados.png',
    audio: '/audio/Veo en Ti la Luz letra [psmqRPokuic].mp3'
  },
  {
    id: 5,
    character: 'Tarzán',
    movie: 'Tarzán',
    quote: '"En mi corazón tú vivirás, desde hoy será y para siempre, amor."',
    image: '/images/tarzan.jpg',
    audio: '/audio/Tarzán - En Mi Corazón Vivirás (By_ Phil Collins) (Letra) [zGGUekR0p6E].mp3'
  }
];

export default function MovieQuotes({ onBack }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [key, setKey] = useState(0); // Forzar re-animación
  const audioRef = useRef(null);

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
      setCurrentIndex(prev => prev + 1);
      setKey(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setKey(prev => prev + 1);
    }
  };

  const currentQuote = QUOTES_DATA[currentIndex];

  return (
    <div className="quote-container">
      {/* Botón de regreso */}
      <BackButton onClick={onBack} style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 50 }} />
      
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
      >
        <div className="quote-overlay">
          <p className="quote-text">{currentQuote.quote}</p>
          <div className="quote-author">
            🎬 {currentQuote.character} ({currentQuote.movie})
            
            {/* Animación de audio (indicador visual) */}
            <div className="audio-indicator">
              <div className="audio-bar"></div>
              <div className="audio-bar"></div>
              <div className="audio-bar"></div>
            </div>
          </div>
        </div>
      </div>

      {/* 
        Elemento de Audio
      */}
      <audio 
        key={`audio-${key}`}
        ref={audioRef}
        src={currentQuote.audio}
        autoPlay
        loop={false}
        onEnded={handleNext}
      />
    </div>
  );
}
