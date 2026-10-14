import { useEffect, useState } from 'react';

// ============================================================
// 💌 COMPONENTE: LetterDisplay
// Mismo estilo oscuro dorado del resto de la app.
// Fuentes: Cormorant Garamond + Jost (ya cargadas en LandingAmor)
// ============================================================
function LetterDisplay({ letter, onClose }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Cerrar con Escape
  useEffect(() => {
    const handleKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px',
    }}>

      {/* ── OVERLAY ── */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute', inset: 0,
          background: 'rgba(8,3,5,0.88)',
          backdropFilter: 'blur(10px)',
          opacity: isOpen ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}
      />

      {/* ── BOTÓN CERRAR ── */}
      <button
        onClick={onClose}
        style={{
          position: 'fixed', top: '20px', right: '20px', zIndex: 60,
          width: '36px', height: '36px', borderRadius: '50%',
          border: '1px solid rgba(201,168,76,0.4)',
          background: 'rgba(15,6,8,0.8)',
          color: 'rgba(201,168,76,0.8)',
          cursor: 'pointer', fontSize: '18px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(8px)',
          transition: 'all 0.2s ease',
        }}
        aria-label="Cerrar carta"
      >
        ✕
      </button>

      {/* ── CARTA ── */}
      <div style={{
        position: 'relative',
        width: '100%', maxWidth: '620px',
        maxHeight: '88vh',
        transform: isOpen ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.97)',
        opacity: isOpen ? 1 : 0,
        transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)',
        display: 'flex', flexDirection: 'column',
      }}>

        {/* Línea dorada superior */}
        <div style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent, #c9a84c 30%, #f0d080 50%, #c9a84c 70%, transparent)',
          flexShrink: 0,
        }} />

        {/* Cuerpo de la carta con scroll */}
        <div style={{
          background: 'linear-gradient(160deg, #120608 0%, #0f0608 50%, #160a0c 100%)',
          border: '1px solid rgba(201,168,76,0.2)',
          borderTop: 'none', borderBottom: 'none',
          overflowY: 'auto',
          padding: '40px 36px',
          // Scrollbar elegante
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(201,168,76,0.3) transparent',
        }}>

          {/* Ornamento superior */}
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <span style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '11px', letterSpacing: '6px',
              textTransform: 'uppercase',
              color: 'rgba(201,168,76,0.5)',
            }}>
              ✦ &nbsp; carta para ti &nbsp; ✦
            </span>
          </div>

          {/* Fecha */}
          <div style={{
            textAlign: 'right',
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic', fontSize: '13px',
            color: 'rgba(201,168,76,0.5)',
            marginBottom: '24px',
          }}>
            {letter.date}
          </div>

          {/* Título */}
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(22px, 5vw, 34px)',
            fontWeight: 300, fontStyle: 'italic',
            textAlign: 'center',
            marginBottom: '32px',
            // Gradiente dorado en el título
            background: 'linear-gradient(135deg, #c9a84c, #f5e09a 45%, #c9a84c)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: 1.2,
          }}>
            {letter.title}
          </h2>

          {/* Divisor */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            maxWidth: '200px', margin: '0 auto 32px',
          }}>
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4))' }} />
            <div style={{ width: '5px', height: '5px', background: '#c9a84c', transform: 'rotate(45deg)', flexShrink: 0 }} />
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(201,168,76,0.4), transparent)' }} />
          </div>

          {/* Contenido de la carta */}
          <div style={{ marginBottom: '40px' }}>
            {letter.content.split('\n').filter(p => p.trim()).map((paragraph, index) => (
              <p key={index} style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(15px, 2.5vw, 18px)',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.75)',
                lineHeight: 1.9,
                marginBottom: '20px',
                letterSpacing: '0.2px',
              }}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Despedida */}
          <div style={{ textAlign: 'center', paddingBottom: '8px' }}>
            <div style={{
              display: 'inline-block',
              borderTop: '1px solid rgba(201,168,76,0.2)',
              paddingTop: '24px',
              width: '100%',
            }}>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: 'italic', fontWeight: 300,
                fontSize: '16px',
                color: 'rgba(201,168,76,0.6)',
                marginBottom: '8px',
              }}>
                de todo corazón,
              </p>
              <p style={{
                fontFamily: letter.author ? "'Cormorant Garamond', serif" : "'Jost', sans-serif",
                fontStyle: letter.author ? 'italic' : 'normal',
                fontWeight: letter.author ? 400 : 200,
                fontSize: letter.author ? '18px' : '12px',
                letterSpacing: letter.author ? '1px' : '4px',
                textTransform: letter.author ? 'none' : 'uppercase',
                color: letter.author ? '#f5e09a' : 'rgba(255,255,255,0.4)',
              }}>
                {letter.author || 'kevin'}
              </p>
              <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                {['💖', '💖', '💖'].map((h, i) => (
                  <span key={i} style={{ fontSize: '14px', opacity: 0.4 }}>{h}</span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Línea dorada inferior */}
        <div style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent, #c9a84c 30%, #f0d080 50%, #c9a84c 70%, transparent)',
          flexShrink: 0,
        }} />

      </div>
    </div>
  );
}

export default LetterDisplay;