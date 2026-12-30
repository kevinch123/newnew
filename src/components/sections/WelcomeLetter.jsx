import { useState, useEffect } from 'react';
import BackButton from '../ui/BackButton';

const WELCOME_CSS = `
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(50px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulseGlow {
    0%, 100% { box-shadow: 0 0 15px rgba(201,168,76,0.2); }
    50% { box-shadow: 0 0 30px rgba(201,168,76,0.6); }
  }
  @keyframes floatHeart {
    0% { transform: translateY(0) scale(1); opacity: 1; }
    100% { transform: translateY(-100px) scale(1.5); opacity: 0; }
  }

  .welcome-overlay {
    position: fixed;
    inset: 0;
    background: #0f0608;
    z-index: 9999;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    animation: fadeIn 1s ease-out;
  }

  /* El sobre cerrado */
  .envelope-container {
    cursor: pointer;
    text-align: center;
    animation: slideUp 1s ease-out, pulseGlow 3s infinite;
    padding: 40px;
    border-radius: 20px;
    background: linear-gradient(145deg, rgba(201,168,76,0.1), rgba(192,56,85,0.05));
    border: 1px solid rgba(201,168,76,0.3);
    transition: transform 0.3s;
  }
  .envelope-container:hover {
    transform: scale(1.05);
  }

  .envelope-icon {
    font-size: 80px;
    margin-bottom: 20px;
    display: block;
  }

  .envelope-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 24px;
    color: #f5e09a;
    letter-spacing: 2px;
  }

  /* La carta abierta (papel crema sin depender de texturas externas) */
  .letter-container {
    background: radial-gradient(circle at 20% 10%, #fffef8 0%, #f9f2e1 55%, #f3e8ce 100%);
    max-width: 500px;
    width: 100%;
    max-height: 86vh;
    overflow-y: auto;
    padding: 40px 30px;
    border-radius: 12px;
    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
    position: relative;
    animation: slideUp 1s ease-out;
    border: 1px solid #e0d0b0;
  }

  .letter-content {
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px;
    color: #332b22;
    line-height: 1.8;
    text-align: justify;
    margin-bottom: 30px;
  }

  .letter-salutation {
    font-size: 26px;
    font-weight: 600;
    color: #8c2a3e;
    margin-bottom: 20px;
    font-style: italic;
  }

  .letter-signature {
    text-align: right;
    font-size: 24px;
    font-style: italic;
    color: #8c2a3e;
    margin-top: 30px;
  }

  .enter-btn {
    display: block;
    width: 100%;
    padding: 15px;
    background: linear-gradient(135deg, #8c2a3e, #b83b54);
    color: white;
    border: none;
    border-radius: 30px;
    font-family: 'Jost', sans-serif;
    font-size: 16px;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s;
    margin-top: 30px;
    box-shadow: 0 4px 15px rgba(140, 42, 62, 0.4);
  }
  
  .enter-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(140, 42, 62, 0.6);
  }

  .hearts-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: -1;
  }

  .bg-heart {
    position: absolute;
    color: rgba(201,168,76,0.1);
    font-size: 24px;
    animation: floatHeart 4s ease-in infinite;
  }
`;

const BG_STARS = [
  { left: '8%',  delay: '0.2s', duration: '4.1s', size: '24px' },
  { left: '19%', delay: '1.4s', duration: '5.3s', size: '30px' },
  { left: '31%', delay: '0.8s', duration: '3.8s', size: '22px' },
  { left: '42%', delay: '2.1s', duration: '4.9s', size: '34px' },
  { left: '53%', delay: '0.5s', duration: '5.6s', size: '26px' },
  { left: '64%', delay: '1.9s', duration: '4.3s', size: '32px' },
  { left: '75%', delay: '0.3s', duration: '5.0s', size: '25px' },
  { left: '84%', delay: '2.5s', duration: '3.9s', size: '29px' },
  { left: '92%', delay: '1.1s', duration: '4.7s', size: '23px' },
  { left: '14%', delay: '2.8s', duration: '5.2s', size: '28px' },
];

export default function WelcomeLetter({ onComplete, onBack }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!document.getElementById('welcome-css')) {
      const style = document.createElement('style');
      style.id = 'welcome-css';
      style.textContent = WELCOME_CSS;
      document.head.appendChild(style);
    }
  }, []);

  const handleOpen = () => {
    setStep(1);
  };

  return (
    <div className="welcome-overlay">
      {onBack && (
        <BackButton onClick={onBack} style={{ position: 'fixed', top: '20px', left: '20px', zIndex: 10000 }} />
      )}
      {/* Decoración de fondo */}
      <div className="hearts-bg">
        {BG_STARS.map((star, i) => (
          <div
            key={i}
            className="bg-heart"
            style={{
              left: star.left,
              animationDelay: star.delay,
              animationDuration: star.duration,
              fontSize: star.size
            }}
          >
            ✧
          </div>
        ))}
      </div>

      {step === 0 && (
        <div className="envelope-container" onClick={handleOpen}>
          <span className="envelope-icon">💌</span>
          <div className="envelope-text">Toca para abrir</div>
        </div>
      )}
      
      {step === 1 && (
        <div className="letter-container">
          <div className="letter-salutation">
            Mi amor hermosa,
          </div>
          <div className="letter-content">
            <p>
              Antes de que veas lo que preparé, quería tomarme un segundo para decirte lo mucho que significas para mí. Hice este pequeño espacio con todo mi corazón para recordarte lo especial que eres en mi vida.
            </p>
            <p>
              Quiero recordarte que eres una persona hermosa, y además de eso, me gusta mucho todo de ti. Admiro tu belleza, tu inteligencia y tu fortaleza. Eres mi lugar favorito y mi persona favorita.
            </p>
            <p>
              Quiero que sepas que siempre me tendrás para ti y que siempre estaré para apoyarte. Nunca olvides que tienes a alguien que te ama con todo el corazón y que jamás te dejará sola.
            </p>
          </div>
          <div className="letter-signature">
            Con todo mi amor,
            <br />
            <span style={{ fontSize: '18px', color: '#555' }}>Kevin Chachinoy</span>
          </div>
          <button className="enter-btn" onClick={() => setStep(2)}>
            Siguiente ✨
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="letter-container">
          <div className="letter-salutation">
            Felices 6 Meses,
          </div>
          <div className="letter-content">
            <p>
              ¡Medio año ya! El tiempo que hemos compartido, sinceramente, ha sido el mejor de todos. 
            </p>
            <p>
              Sé que aunque han habido pequeños errores, siempre hemos podido afrontarlos y arreglarlos de la mejor manera. Lo más hermoso de nosotros es ser un gran equipo y poder afrontar todo lo que se nos venga juntos.
            </p>
            <p>
              Espero que sigamos creando muchos más momentos, viviendo muchos meses más y disfrutándolos al máximo. Te amo con todo mi corazón, eres lo mejor que tengo.
            </p>
          </div>
          <div className="letter-signature">
            Por muchos meses más,
            <br />
            <span style={{ fontSize: '18px', color: '#555' }}>Tu Kevin ❤️</span>
          </div>
          <button className="enter-btn" onClick={onComplete}>
            Descubrir la Sorpresa ✨
          </button>
        </div>
      )}
    </div>
  );
}
