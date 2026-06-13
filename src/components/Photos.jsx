import { useState, useEffect, useRef } from 'react';

import foto1 from '../assets/photos/foto1.jpg';
import foto2 from '../assets/photos/foto2.jpeg';
import foto3 from '../assets/photos/foto3.jpeg';
import foto4 from '../assets/photos/foto4.jpeg';
import foto5 from '../assets/photos/foto5.jpeg';
import foto6 from '../assets/photos/foto6.jpeg';
import foto7 from '../assets/photos/foto7.jpeg';
import foto8 from '../assets/photos/foto8.jpeg';
import foto9 from '../assets/photos/foto9.jpeg';
import foto10 from '../assets/photos/foto10.jpeg';
import foto11 from '../assets/photos/foto11.jpeg';
import foto12 from '../assets/photos/foto12.jpeg';
import foto13 from '../assets/photos/foto13.jpeg';
import foto14 from '../assets/photos/foto14.jpeg';
import foto15 from '../assets/photos/foto15.jpeg';

// ============================================================
// Rotaciones alternas para que se vean como fotos reales
// tiradas sobre una mesa — cada una ligeramente diferente
// ============================================================
const ROTACIONES = [-2, 1.5, -1, 2.5, -1.8, 1, -2.5, 1.2, -0.8, 2, -1.5, 0.8, -2, 1.8, -1.2];

const photos = [
  { image: foto1,  text: 'Tú y Yo ❤️' },
  { image: foto2,  text: 'Nuestro día ✨' },
  { image: foto3,  text: 'Momentos felices 🌸' },
  { image: foto4,  text: 'Recuerdos inolvidables 🌟' },
  { image: foto5,  text: 'Aventuras juntos 🚀' },
  { image: foto6,  text: 'Risas compartidas 😂' },
  { image: foto7,  text: 'Nuestro amor 💕' },
  { image: foto8,  text: 'Momentos especiales 🕊️' },
  { image: foto9,  text: 'Viajes inolvidables 🌍' },
  { image: foto10, text: 'Juntos siempre 👫' },
  { image: foto11, text: 'Celebraciones memorables 🎉' },
  { image: foto12, text: 'Nuestros sueños 💭' },
  { image: foto13, text: 'Risas y sonrisas 😄' },
  { image: foto14, text: 'Amor verdadero ❤️' },
  { image: foto15, text: 'Nuestro camino juntos 🚶‍♂️🚶‍♀️' },
];

// ============================================================
// CSS global — animaciones y estilos que no se pueden
// escribir en style={{}} de React
// ============================================================
const PHOTO_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500&family=Cormorant+Garamond:ital,wght@0,300;1,300&family=Jost:wght@200;300&display=swap');

  @keyframes fadeUpPhoto {
    from { opacity: 0; transform: translateY(20px) rotate(var(--rot)); }
    to   { opacity: 1; transform: translateY(0)    rotate(var(--rot)); }
  }
  @keyframes riseGold {
    0%   { opacity: 0;   transform: translateY(0) scale(0.5); }
    10%  { opacity: 0.5; }
    80%  { opacity: 0.2; }
    100% { opacity: 0;   transform: translateY(-160px) scale(1.5) translateX(var(--drift)); }
  }

  .polaroid {
    background: #fefefe;
    padding: 12px 12px 52px;
    border-radius: 2px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.3);
    transform: rotate(var(--rot));
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    cursor: default;
    animation: fadeUpPhoto 0.6s var(--delay) ease both;
    position: relative;
  }
  .polaroid:hover {
    transform: rotate(0deg) scale(1.04);
    box-shadow: 0 12px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,168,76,0.3);
    z-index: 10;
  }
  .polaroid img {
    width: 100%;
    aspect-ratio: 1/1;
    object-fit: cover;
    display: block;
    filter: sepia(8%) contrast(1.05);
  }
  .polaroid .caption {
    position: absolute;
    bottom: 10px; left: 0; right: 0;
    text-align: center;
    font-family: 'Caveat', cursive;
    font-size: 17px;
    color: #3a3a3a;
    letter-spacing: 0.3px;
  }

  /* Cinta washi dorada encima de cada polaroid */
  .washi {
    position: absolute;
    top: -10px; left: 50%; transform: translateX(-50%) rotate(-1deg);
    width: 60px; height: 20px;
    background: linear-gradient(135deg, rgba(201,168,76,0.55), rgba(240,208,128,0.45));
    border-radius: 1px;
    pointer-events: none;
  }

  .p-gold {
    position: absolute;
    border-radius: 50%;
    background: #c9a84c;
    opacity: 0;
    animation: riseGold var(--dur) var(--delay2) infinite ease-in;
  }
`;

export default function Photos({ onBack }) {
  const [isVisible, setIsVisible] = useState(false);
  const particlesRef = useRef(null);

  useEffect(() => {
    // Inyectar estilos
    if (!document.getElementById('photo-styles')) {
      const s = document.createElement('style');
      s.id = 'photo-styles';
      s.textContent = PHOTO_STYLES;
      document.head.appendChild(s);
    }

    setTimeout(() => setIsVisible(true), 80);

    // Partículas doradas de fondo
    if (particlesRef.current) {
      for (let i = 0; i < 18; i++) {
        const p = document.createElement('div');
        p.className = 'p-gold';
        const sz = 1 + Math.random() * 2;
        p.style.cssText = `
          width:${sz}px;height:${sz}px;
          left:${Math.random()*100}%;bottom:${Math.random()*30}%;
          --dur:${(5+Math.random()*5).toFixed(1)}s;
          --delay2:${(Math.random()*7).toFixed(1)}s;
          --drift:${((Math.random()-0.5)*50).toFixed(0)}px;
        `;
        particlesRef.current.appendChild(p);
      }
    }
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0608',
      position: 'relative',
      overflowX: 'hidden',
      paddingBottom: '80px',
    }}>

      {/* Fondo con gradientes radiales — igual que el resto de la app */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 70% 50% at 15% 10%, rgba(92,26,42,0.3) 0%, transparent 55%),
          radial-gradient(ellipse 60% 50% at 85% 85%, rgba(60,20,35,0.2) 0%, transparent 55%)
        `,
      }} />

      {/* Línea dorada superior */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: '1px', zIndex: 20,
        background: 'linear-gradient(90deg, transparent, #c9a84c 30%, #f0d080 50%, #c9a84c 70%, transparent)',
      }} />

      {/* Partículas */}
      <div ref={particlesRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }} />

      {/* ── BOTÓN VOLVER ── */}
      <button
        onClick={onBack}
        style={{
          position: 'fixed', top: '16px', left: '16px', zIndex: 30,
          background: 'rgba(15,6,8,0.8)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(201,168,76,0.3)',
          color: 'rgba(201,168,76,0.8)',
          borderRadius: '20px',
          padding: '6px 16px',
          fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: '6px',
          fontFamily: "'Jost', sans-serif",
        }}
      >
        ← Volver
      </button>

      {/* ── HEADER ── */}
      <div style={{
        textAlign: 'center',
        padding: '72px 20px 48px',
        position: 'relative', zIndex: 2,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
        transition: 'all 0.7s ease',
      }}>
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '11px', letterSpacing: '6px', textTransform: 'uppercase',
          color: 'rgba(201,168,76,0.5)', marginBottom: '10px',
        }}>
          ✦ &nbsp; nuestros recuerdos &nbsp; ✦
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(28px, 6vw, 48px)',
          fontWeight: 300, fontStyle: 'italic',
          background: 'linear-gradient(135deg, #c9a84c, #f5e09a 45%, #c9a84c)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          margin: 0,
        }}>
          Momentos contigo 📸
        </h1>
      </div>

      {/* ── GALERÍA POLAROID ── */}
      <div style={{
        position: 'relative', zIndex: 2,
        maxWidth: '1100px', margin: '0 auto',
        padding: '0 20px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '40px 28px',
      }}>
        {photos.map((photo, index) => (
          <div
            key={index}
            style={{
              position: 'relative',
              opacity: isVisible ? 1 : 0,
              transition: `opacity 0.5s ${index * 60}ms ease`,
            }}
          >
            {/* Cinta washi dorada */}
            <div className="washi" />

            {/* Polaroid */}
            <div
              className="polaroid"
              style={{
                '--rot': `${ROTACIONES[index]}deg`,
                '--delay': `${index * 60}ms`,
              }}
            >
              <img src={photo.image} alt={photo.text} />
              <p className="caption">{photo.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── MENSAJE FINAL ── */}
      <div style={{
        textAlign: 'center', marginTop: '64px',
        position: 'relative', zIndex: 2,
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 1.2s 0.8s ease',
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '12px',
          marginBottom: '16px',
        }}>
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4))' }} />
          <div style={{ width: '5px', height: '5px', background: '#c9a84c', transform: 'rotate(45deg)' }} />
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, rgba(201,168,76,0.4), transparent)' }} />
        </div>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(15px, 3vw, 20px)',
          color: 'rgba(201,168,76,0.5)',
        }}>
          "Coleccionando momentos a tu lado..."
        </p>
      </div>

    </div>
  );
}