import { useState, useEffect } from 'react';
import BackButton from '../ui/BackButton';
import { MONTH_7_TEXT, MONTH_8_LETTER, MONTH_9_LETTER } from '../../data/specialChapters';
import { APP_CONFIG } from '../../config/appConfig';

const MONTHS_CSS = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulseGlow {
    0%, 100% { box-shadow: 0 0 15px rgba(201,168,76,0.3); }
    50% { box-shadow: 0 0 30px rgba(201,168,76,0.6); }
  }
  @keyframes floatHeart {
    0% { transform: translateY(0) scale(1); opacity: 1; }
    100% { transform: translateY(-100px) scale(1.5); opacity: 0; }
  }
  
  .month-card {
    position: relative;
    border-radius: 16px;
    padding: 24px;
    background: rgba(255,255,255,0.02);
    border: 1px dashed rgba(201,168,76,0.3);
    text-align: center;
    transition: all 0.3s ease;
    animation: fadeUp 0.8s ease-out forwards;
    opacity: 0;
    cursor: pointer;
  }
  
  .month-card.completed {
    border-style: solid;
    border-color: rgba(201,168,76,0.4);
    background: rgba(201,168,76,0.05);
  }

  .month-card.special {
    border: 2px solid #c9a84c;
    background: linear-gradient(145deg, rgba(201,168,76,0.15), rgba(192,56,85,0.1));
    animation: fadeUp 0.8s ease-out forwards, pulseGlow 3s infinite;
  }
  
  .month-card:hover {
    transform: translateY(-5px);
    background: rgba(201,168,76,0.08);
    border-color: rgba(201,168,76,0.6);
  }

  .month-card.locked {
    cursor: not-allowed;
  }
  .month-card.locked:hover {
    transform: none;
    background: rgba(255,255,255,0.02);
    border-color: rgba(201,168,76,0.3);
  }

  /* Modal Styles */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(10,3,6,0.85);
    backdrop-filter: blur(8px);
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: fadeUp 0.3s ease-out;
  }

  .modal-content {
    background: linear-gradient(145deg, #1a0a0f, #2d1218);
    border: 1px solid rgba(201,168,76,0.3);
    border-radius: 20px;
    padding: 40px 30px;
    max-width: 500px;
    width: 100%;
    text-align: center;
    position: relative;
    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
  }

  .close-btn {
    position: absolute;
    top: 16px;
    right: 16px;
    background: transparent;
    border: none;
    color: rgba(201,168,76,0.6);
    font-size: 24px;
    cursor: pointer;
    transition: color 0.3s;
  }
  .close-btn:hover { color: #c9a84c; }

  .floating-heart {
    position: absolute;
    color: #c9a84c;
    font-size: 24px;
    pointer-events: none;
    animation: floatHeart 2s ease-in forwards;
  }
`;

const MONTHS_DATA = [
  {
    num: 1,
    status: 'completed',
    icon: '✨',
    title: 'El Primer Mes',
    short: 'El comienzo de todo.',
    message: 'Parece que fue ayer cuando empezamos esta aventura. Ese primer mes estuvo lleno de mariposas, de descubrirnos y de darnos cuenta de que había algo muy especial entre los dos. Gracias por dar el primer paso conmigo.'
  },
  {
    num: 2,
    status: 'completed',
    icon: '💫',
    title: 'Dos Meses',
    short: 'Conociéndonos más.',
    message: 'El segundo mes fue para confirmar lo que ya sentía. Empezamos a conocer nuestras costumbres, nuestras risas y a sentirnos cada vez más cómodos. Cada día a tu lado se volvía mi parte favorita de la rutina.'
  },
  {
    num: 3,
    status: 'completed',
    icon: '🌸',
    title: 'Tres Meses',
    short: 'Momentos inolvidables.',
    message: 'Llegar a los tres meses me hizo darme cuenta de lo rápido que pasa el tiempo cuando eres feliz. Ya teníamos nuestras propias bromas, nuestros lugares y una conexión que no cambiaría por nada.'
  },
  {
    num: 4,
    status: 'completed',
    icon: '💞',
    title: 'Cuatro Meses',
    short: 'Creciendo juntos.',
    message: 'Cuatro meses de apoyarnos, de escucharnos y de estar ahí el uno para el otro. Me encanta cómo hemos construido una confianza tan bonita. Eres mi lugar seguro.'
  },
  {
    num: 5,
    status: 'completed',
    icon: '🥂',
    title: 'Cinco Meses',
    short: 'Un amor sólido.',
    message: 'Casi medio año... y mi amor por ti solo sigue creciendo. Me has demostrado lo hermoso que es tener a alguien que te valora y te cuida. Gracias por estos cinco meses de pura felicidad.'
  },
  {
    num: 6,
    status: 'completed',
    icon: '💖',
    title: '¡Medio Año!',
    short: 'Nuestro primer gran hito.',
    message: '¡Felices 6 meses, mi amor! Medio año a tu lado y siento que te conozco de toda la vida, pero al mismo tiempo me emocionan todos los días que nos faltan por vivir. Has traído tanta luz, paz y alegría a mi vida. Eres increíble, inteligente y hermosa. Prometo seguir cuidando esto tan bonito que tenemos. ¡Vamos por muchos meses y años más! Te amo.'
  },
  {
    num: 7,
    status: 'completed',
    icon: '🌹',
    title: '¡Siete Meses!',
    short: 'Más unidos que nunca.',
    message: MONTH_7_TEXT,
  },
  {
    num: 8,
    status: 'completed',
    icon: '🃏',
    title: '¡Ocho Meses!',
    short: MONTH_8_LETTER.subtitle,
    message: MONTH_8_LETTER.message,
  },
  {
    num: 9,
    status: 'special',
    icon: '🌟',
    title: '¡Nueve Meses!',
    short: MONTH_9_LETTER.subtitle,
    message: MONTH_9_LETTER.message,
  },
  { num: 10, status: 'locked' },
  { num: 11, status: 'locked' },
  { num: 12, status: 'locked' },
];

export default function Months({ onBack, onNavigate }) {
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [hearts, setHearts] = useState([]);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Lógica del contador para el día 14
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      let nextAnniversary = new Date(now.getFullYear(), now.getMonth(), APP_CONFIG.anniversaryDay);
      
      // Si ya pasó el día de aniversario de este mes, el próximo es el mes que viene
      if (now.getTime() >= nextAnniversary.getTime()) {
        nextAnniversary = new Date(now.getFullYear(), now.getMonth() + 1, APP_CONFIG.anniversaryDay);
      }

      const difference = nextAnniversary.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTimeLeft(); // Calcular inmediatamente
    const timer = setInterval(calculateTimeLeft, 1000); // Actualizar cada segundo
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!document.getElementById('months-css')) {
      const style = document.createElement('style');
      style.id = 'months-css';
      style.textContent = MONTHS_CSS;
      document.head.appendChild(style);
    }
  }, []);

  // Generar corazones flotantes cuando se abre el mes especial (limitado para no acumular nodos)
  useEffect(() => {
    if (selectedMonth && selectedMonth.status === 'special') {
      const interval = setInterval(() => {
        setHearts(prev => [
          ...prev.slice(-14),
          {
            id: Date.now() + Math.random(),
            left: 20 + Math.random() * 60,
          }
        ]);
      }, 350);
      return () => clearInterval(interval);
    }
    return undefined;
  }, [selectedMonth]);

  const closeModal = () => {
    setSelectedMonth(null);
    setHearts([]);
  };

  const handleCardClick = (month) => {
    if (month.status !== 'locked') {
      setHearts([]);
      setSelectedMonth(month);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0608',
      position: 'relative',
      padding: '80px 20px 40px',
      fontFamily: "'Jost', sans-serif",
      color: '#fff'
    }}>
      <BackButton onClick={onBack} style={{ position: 'fixed', top: '20px', left: '20px', zIndex: 50 }} />

      <div style={{ textAlign: 'center', marginBottom: '50px', position: 'relative', zIndex: 10 }}>
        <p style={{ color: 'rgba(201,168,76,0.7)', fontSize: '12px', letterSpacing: '5px', textTransform: 'uppercase', marginBottom: '10px' }}>
          ✦ &nbsp; nuestra historia &nbsp; ✦
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(32px, 6vw, 48px)',
          fontWeight: 300, fontStyle: 'italic',
          background: 'linear-gradient(135deg, #c9a84c, #f5e09a 45%, #c9a84c)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          margin: 0
        }}>
          Nuestros Meses
        </h1>
        
        {/* Contador para el próximo día 14 */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          marginTop: '24px',
          marginBottom: '16px'
        }}>
          {[
            { label: 'DÍAS', value: timeLeft.days },
            { label: 'HRS', value: timeLeft.hours },
            { label: 'MIN', value: timeLeft.minutes },
            { label: 'SEG', value: timeLeft.seconds }
          ].map((item, idx) => (
            <div key={idx} style={{
              background: 'rgba(201,168,76,0.05)',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: '12px',
              padding: '10px 14px',
              minWidth: '60px',
              backdropFilter: 'blur(4px)'
            }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '24px', color: '#f5e09a', lineHeight: 1 }}>
                {item.value.toString().padStart(2, '0')}
              </div>
              <div style={{ fontFamily: "'Jost', sans-serif", fontSize: '9px', color: 'rgba(255,255,255,0.5)', letterSpacing: '2px', marginTop: '4px' }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: '11px', color: 'rgba(201,168,76,0.6)', letterSpacing: '2px', textTransform: 'uppercase', margin: '0 0 16px' }}>
          Para nuestro próximo mes
        </p>

        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', maxWidth: '500px', margin: '0 auto' }}>
          Un espacio para recordar y celebrar cada paso de nuestro camino juntos.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '20px',
        maxWidth: '900px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 10
      }}>
        {MONTHS_DATA.map((month, i) => (
          <div 
            key={month.num} 
            className={`month-card ${month.status}`}
            style={{ animationDelay: `${0.1 * i}s` }}
            onClick={() => handleCardClick(month)}
          >
            {month.status === 'locked' ? (
              <>
                <div style={{ fontSize: '32px', marginBottom: '12px', opacity: 0.3 }}>🔒</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px', fontWeight: 400, margin: '0 0 8px', color: 'rgba(255,255,255,0.4)' }}>
                  Mes {month.num}
                </h3>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', margin: 0 }}>
                  Próximamente...
                </p>
              </>
            ) : (
              <>
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>{month.icon}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px', fontWeight: 400, margin: '0 0 8px', color: month.status === 'special' ? '#fff' : '#f5e09a' }}>
                  {month.title}
                </h3>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', margin: 0 }}>
                  {month.short}
                </p>
                {month.status === 'special' && (
                  <div style={{ marginTop: '12px', fontSize: '10px', color: '#c9a84c', letterSpacing: '2px', textTransform: 'uppercase' }}>
                    ¡Toca para abrir! ✨
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {/* Modal para leer el mensaje del mes */}
      {selectedMonth && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>×</button>
            
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>
              {selectedMonth.icon}
            </div>
            
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '32px',
              fontWeight: 300,
              fontStyle: 'italic',
              color: '#f5e09a',
              marginBottom: '24px'
            }}>
              {selectedMonth.title}
            </h2>
            
            <p style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '15px',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.8)',
              lineHeight: 1.8,
              textAlign: 'left',
              whiteSpace: 'pre-line'
            }}>
              {selectedMonth.message}
            </p>

            {selectedMonth.num === 7 && onNavigate && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '22px' }}>
                <button
                  onClick={() => {
                    closeModal();
                    onNavigate('puzzle');
                  }}
                  style={{
                    padding: '12px 24px',
                    background: 'linear-gradient(135deg, #c9a84c, #f5e09a)',
                    color: '#1a080d',
                    border: 'none',
                    borderRadius: '30px',
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(201,168,76,0.3)',
                    transition: 'transform 0.2s',
                  }}
                >
                  🧩 Jugar Rompecabezas del Mes 7 ✨
                </button>

                <button
                  onClick={() => {
                    closeModal();
                    onNavigate('scratch');
                  }}
                  style={{
                    padding: '10px 20px',
                    background: 'rgba(201,168,76,0.1)',
                    color: '#f5e09a',
                    border: '1px solid rgba(201,168,76,0.3)',
                    borderRadius: '30px',
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '12px',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  🎰 Rasca y Gana Romántico
                </button>
              </div>
            )}

            {selectedMonth.num === 8 && onNavigate && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '22px' }}>
                <button
                  onClick={() => {
                    closeModal();
                    onNavigate('memory');
                  }}
                  style={{
                    padding: '12px 24px',
                    background: 'linear-gradient(135deg, #c9a84c, #f5e09a)',
                    color: '#1a080d',
                    border: 'none',
                    borderRadius: '30px',
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(201,168,76,0.3)',
                  }}
                >
                  🃏 Jugar Memorama del Mes 8 ✨
                </button>
              </div>
            )}

            {selectedMonth.num === 9 && onNavigate && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '22px' }}>
                <button
                  onClick={() => {
                    closeModal();
                    onNavigate('constellation');
                  }}
                  style={{
                    padding: '12px 24px',
                    background: 'linear-gradient(135deg, #c9a84c, #f5e09a)',
                    color: '#1a080d',
                    border: 'none',
                    borderRadius: '30px',
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(201,168,76,0.3)',
                  }}
                >
                  🌟 Ver Constelación de 12 Estrellas
                </button>
              </div>
            )}

            {/* Corazones flotantes para el mes especial */}
            {selectedMonth.status === 'special' && hearts.map(heart => (
              <div 
                key={heart.id} 
                className="floating-heart"
                style={{ left: `${heart.left}%`, bottom: '20px' }}
              >
                💖
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
