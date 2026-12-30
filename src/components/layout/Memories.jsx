import { useEffect } from 'react';
import BackButton from '../ui/BackButton';

const MEMORIES_CSS = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .memory-card {
    position: relative;
    border-radius: 20px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(201,168,76,0.15);
    animation: fadeUp 0.8s ease-out forwards;
    opacity: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 30px;
    min-height: 280px;
  }
  
  .memory-card:hover {
    transform: translateY(-8px);
    border-color: rgba(201,168,76,0.5);
    box-shadow: 0 15px 35px rgba(0,0,0,0.4), 0 0 20px rgba(201,168,76,0.15);
  }
  
  .memory-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at top right, rgba(201,168,76,0.1), transparent 60%);
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  
  .memory-card:hover::before {
    opacity: 1;
  }
  
  .memory-icon {
    position: absolute;
    top: 30px;
    right: 30px;
    font-size: 40px;
    filter: drop-shadow(0 0 10px rgba(201,168,76,0.3));
    transition: transform 0.4s ease;
  }
  
  .memory-card:hover .memory-icon {
    transform: scale(1.1) rotate(5deg);
  }
`;

export default function Memories({ onNavigate, onBack }) {
  useEffect(() => {
    if (!document.getElementById('memories-css')) {
      const style = document.createElement('style');
      style.id = 'memories-css';
      style.textContent = MEMORIES_CSS;
      document.head.appendChild(style);
    }
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0608',
      position: 'relative',
      padding: '80px 20px 40px',
      fontFamily: "'Jost', sans-serif",
      color: '#fff'
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(60,20,35,0.3) 0%, transparent 60%)'
      }} />

      <BackButton onClick={onBack} style={{ position: 'fixed', top: '20px', left: '20px', zIndex: 50 }} />

      <div style={{ textAlign: 'center', marginBottom: '50px', position: 'relative', zIndex: 10 }}>
        <p style={{ color: 'rgba(201,168,76,0.7)', fontSize: '12px', letterSpacing: '5px', textTransform: 'uppercase', marginBottom: '10px' }}>
          ✦ &nbsp; tesoros &nbsp; ✦
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(32px, 6vw, 48px)',
          fontWeight: 300, fontStyle: 'italic',
          background: 'linear-gradient(135deg, #c9a84c, #f5e09a 45%, #c9a84c)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          margin: 0
        }}>
          Baúl de Recuerdos
        </h1>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        maxWidth: '800px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 10
      }}>
        <div className="memory-card" style={{ animationDelay: '0.1s' }} onClick={() => onNavigate('photos')}>
          <div className="memory-icon">📸</div>
          <p style={{ color: 'rgba(201,168,76,0.8)', fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', margin: '0 0 8px' }}>
            Momentos
          </p>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '28px', fontWeight: 400, margin: '0 0 10px', color: '#fff' }}>
            Galería de Fotos
          </h3>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: 0, lineHeight: 1.5 }}>
            Nuestras mejores sonrisas capturadas en el tiempo.
          </p>
        </div>

        <div className="memory-card" style={{ animationDelay: '0.25s' }} onClick={() => onNavigate('videos')}>
          <div className="memory-icon">🎬</div>
          <p style={{ color: 'rgba(201,168,76,0.8)', fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', margin: '0 0 8px' }}>
            En movimiento
          </p>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '28px', fontWeight: 400, margin: '0 0 10px', color: '#fff' }}>
            Nuestros Videos
          </h3>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: 0, lineHeight: 1.5 }}>
            Nuestros clips favoritos guardados en un solo lugar.
          </p>
        </div>

        <div className="memory-card" style={{ animationDelay: '0.4s' }} onClick={() => onNavigate('letter')}>
          <div className="memory-icon">💌</div>
          <p style={{ color: 'rgba(201,168,76,0.8)', fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', margin: '0 0 8px' }}>
            Palabras
          </p>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '28px', fontWeight: 400, margin: '0 0 10px', color: '#fff' }}>
            Cartas para Ti
          </h3>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: 0, lineHeight: 1.5 }}>
            Todo lo que siento por ti, escrito desde el corazón.
          </p>
        </div>
      </div>
    </div>
  );
}
