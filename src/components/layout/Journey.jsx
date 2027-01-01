import { useEffect } from 'react';
import BackButton from '../ui/BackButton';
import { APP_CONFIG } from '../../config/appConfig';

const JOURNEY_CSS = `
  @keyframes drawLine {
    from { height: 0; }
    to { height: 100%; }
  }
  @keyframes popIn {
    0% { opacity: 0; transform: scale(0.8) translateY(20px); }
    100% { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes pulseGlow {
    0%, 100% { box-shadow: 0 0 10px rgba(201,168,76,0.4); }
    50% { box-shadow: 0 0 20px rgba(201,168,76,0.8); }
  }

  .timeline-line {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(180deg, transparent, #c9a84c 15%, #f5e09a 50%, #c9a84c 85%, transparent);
    transform: translateX(-50%);
    animation: drawLine 1.5s ease-out forwards;
    transform-origin: top;
  }

  .timeline-node {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #1a0a0f;
    border: 2px solid #c9a84c;
    z-index: 2;
    animation: pulseGlow 3s infinite;
  }

  .timeline-card {
    position: relative;
    width: calc(50% - 40px);
    padding: 20px;
    border-radius: 16px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(201,168,76,0.2);
    backdrop-filter: blur(10px);
    cursor: pointer;
    transition: all 0.3s ease;
    opacity: 0;
    animation: popIn 0.6s ease-out forwards;
  }
  .timeline-card:hover {
    background: rgba(201,168,76,0.08);
    border-color: rgba(201,168,76,0.5);
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.5), 0 0 20px rgba(201,168,76,0.15);
  }

  .timeline-item {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 60px;
    width: 100%;
  }

  /* Alternar izquierda y derecha en desktop */
  .timeline-item:nth-child(odd) { flex-direction: row-reverse; }
  .timeline-item:nth-child(odd) .timeline-card { text-align: right; }
  .timeline-item:nth-child(even) .timeline-card { text-align: left; }

  /* Conector horizontal */
  .timeline-connector {
    position: absolute;
    top: 50%;
    width: 40px;
    height: 1px;
    background: rgba(201,168,76,0.4);
    z-index: 1;
  }
  .timeline-item:nth-child(odd) .timeline-connector { right: 50%; }
  .timeline-item:nth-child(even) .timeline-connector { left: 50%; }

  @media (max-width: 768px) {
    .timeline-line { left: 30px; }
    .timeline-node { left: 30px; }
    .timeline-item { flex-direction: column !important; align-items: flex-start; margin-bottom: 40px; }
    .timeline-card { width: calc(100% - 70px); margin-left: 70px; text-align: left !important; }
    .timeline-connector { left: 30px !important; width: 40px; }
  }
`;

const STOPS = [
  ...(APP_CONFIG.features.enableYearRecap
    ? [{
        id: 'recap',
        title: 'Especial Fin de Año',
        date: '2026 → 2027',
        desc: 'Nuestro recap con JVKE — her, las 12 uvas de Año Nuevo y tu carta.',
        icon: '🎆',
        delay: '0.1s',
      }]
    : []),
  {
    id: 'constellation',
    title: 'Constelación de 12 Estrellas',
    date: 'Mes 9 · Diciembre',
    desc: 'Doce momentos distintos formando nuestro corazón iluminado y mi cumple.',
    icon: '🌟',
    delay: '0.18s',
  },
  {
    id: 'memory',
    title: 'Memorama del Amor',
    date: 'Mes 8 · Noviembre',
    desc: 'Seis parejas de recuerdos con frases escritas para ti.',
    icon: '🃏',
    delay: '0.26s',
  },
  {
    id: 'puzzle',
    title: 'Rompecabezas de Fotos',
    date: 'Mes 7 · Octubre',
    desc: 'Cuatro rompecabezas de nuestra historia con música especial.',
    icon: '🧩',
    delay: '0.34s',
  },
  {
    id: 'scratch',
    title: 'Rasca y Gana del Amor',
    date: 'Mes 7 · Octubre',
    desc: 'Ticket ganador dorado con cupones y sorpresas.',
    icon: '🎰',
    delay: '0.42s',
  },
  {
    id: 'welcome',
    title: 'Sobre de Bienvenida',
    date: 'Mes 6 · Medio Año',
    desc: 'El sobre especial que abriste al llegar a nuestro medio año.',
    icon: '💌',
    delay: '0.5s',
  },
  {
    id: 'quotes',
    title: 'Voces del Corazón',
    date: 'Frases para ti',
    desc: 'Mensajes de nuestros personajes favoritos que expresan lo que siento.',
    icon: '🎬',
    delay: '0.58s',
  },
  {
    id: 'flowers',
    title: 'Algo Especial',
    date: 'Solo para ti',
    desc: 'Un detalle brillante para iluminar tu día.',
    icon: '🌻',
    delay: '0.66s',
  },
  {
    id: 'reasons',
    title: '100 Razones',
    date: 'Por qué te amo',
    desc: 'Cien motivos por los que eres especial para mí.',
    icon: '❤️',
    delay: '0.74s',
  },
  {
    id: 'landing',
    title: 'El Comienzo',
    date: 'Nuestra Historia',
    desc: 'Donde empezó todo nuestro viaje juntos.',
    icon: '📖',
    delay: '0.82s',
  },
];

export default function Journey({ onNavigate, onBack }) {
  useEffect(() => {
    if (!document.getElementById('journey-css')) {
      const style = document.createElement('style');
      style.id = 'journey-css';
      style.textContent = JOURNEY_CSS;
      document.head.appendChild(style);
    }
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0608',
      position: 'relative',
      overflowX: 'hidden',
      padding: '80px 20px 40px',
      fontFamily: "'Jost', sans-serif",
      color: '#fff'
    }}>
      {/* Fondo radial */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(92,26,42,0.3) 0%, transparent 70%)'
      }} />

      <BackButton onClick={onBack} style={{ position: 'fixed', top: '20px', left: '20px', zIndex: 50 }} />

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '60px', position: 'relative', zIndex: 10 }}>
        <p style={{ color: 'rgba(201,168,76,0.7)', fontSize: '12px', letterSpacing: '5px', textTransform: 'uppercase', marginBottom: '10px' }}>
          ✦ &nbsp; paso a paso &nbsp; ✦
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(32px, 6vw, 48px)',
          fontWeight: 300, fontStyle: 'italic',
          background: 'linear-gradient(135deg, #c9a84c, #f5e09a 45%, #c9a84c)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          margin: 0
        }}>
          Nuestro Viaje
        </h1>
      </div>

      {/* Timeline Container */}
      <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto', padding: '20px 0' }}>
        <div className="timeline-line" />

        {STOPS.map((stop) => (
          <div key={stop.id} className="timeline-item">
            <div className="timeline-connector" />
            <div className="timeline-node">
              <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '10px' }}>
                {stop.icon}
              </span>
            </div>
            
            <div 
              className="timeline-card" 
              style={{ animationDelay: stop.delay }}
              onClick={() => onNavigate(stop.id)}
            >
              <p style={{ color: 'rgba(201,168,76,0.8)', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', margin: '0 0 8px' }}>
                {stop.date}
              </p>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '24px', fontWeight: 400, margin: '0 0 8px', color: '#f5e09a' }}>
                {stop.title}
              </h3>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: '0 0 16px', lineHeight: 1.5 }}>
                {stop.desc}
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: '#c9a84c', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Explorar <span>→</span>
              </div>
            </div>
            
            {/* Espaciador invisible para mantener el layout flex */}
            <div style={{ width: 'calc(50% - 40px)' }} className="hide-mobile" />
          </div>
        ))}
      </div>
      
      <style>{`@media (max-width: 768px) { .hide-mobile { display: none; } }`}</style>
    </div>
  );
}
