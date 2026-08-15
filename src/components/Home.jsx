import { useState, useEffect, useRef, useCallback } from 'react';

// ── Estilos globales ──────────────────────────────────────────
const GLOBAL_CSS = `
  @keyframes heartbeat {
    0%, 100% { transform: scale(1); }
    14%       { transform: scale(1.12); }
    28%       { transform: scale(1); }
    42%       { transform: scale(1.07); }
    56%       { transform: scale(1); }
  }
  @keyframes rise {
    0%   { opacity: 0;   transform: translateY(0) scale(0.5); }
    10%  { opacity: 0.5; }
    80%  { opacity: 0.25; }
    100% { opacity: 0;   transform: translateY(-220px) scale(1.6) translateX(var(--drift)); }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }

  .home-particle {
    position: absolute;
    border-radius: 50%;
    background: #c9a84c;
    opacity: 0;
    animation: rise var(--dur) var(--delay) infinite ease-in;
  }
  .h-tag-in    { animation: fadeUp 0.8s 0s   ease both; }
  .h-title-in  { animation: fadeUp 0.8s 0.15s ease both; }
  .h-sub-in    { animation: fadeUp 0.8s 0.3s  ease both; }
  .h-dots-in   { animation: fadeUp 0.8s 0.5s  ease both; }
  .h-footer-in { animation: fadeUp 0.8s 0.6s  ease both; }
  .heart-home  { animation: heartbeat 2.4s ease-in-out infinite; }

  .gold-shimmer {
    background: linear-gradient(105deg, #c9a84c 0%, #f5e09a 35%, #e8c35a 50%, #f5e09a 65%, #b8882a 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 4s linear infinite;
  }

  /* Tarjeta del carrusel: posicionada absolutamente dentro del stage */
  .c-card {
    position: absolute;
    border-radius: 20px;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    outline: none;
    background: transparent;
    border: none;
    padding: 0;
    /* top/left se van a 50% del container y el translate(-50%,-50%) centra */
    top: 50%;
    left: 50%;
    transition:
      transform  0.55s cubic-bezier(0.34, 1.26, 0.64, 1),
      opacity    0.55s ease,
      filter     0.55s ease,
      box-shadow 0.4s  ease;
  }
  .c-card:focus-visible { outline: 2px solid rgba(201,168,76,0.6); }

  .nav-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 30;
    width: 40px; height: 40px;
    border-radius: 50%;
    border: 1px solid rgba(201,168,76,0.25);
    background: rgba(10,3,6,0.8);
    backdrop-filter: blur(10px);
    color: rgba(201,168,76,0.8);
    font-size: 20px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.25s ease;
    -webkit-tap-highlight-color: transparent;
  }
  .nav-arrow:hover {
    border-color: rgba(201,168,76,0.55);
    background: rgba(201,168,76,0.1);
    color: #f5e09a;
    transform: translateY(-50%) scale(1.1);
  }

  @keyframes bounceX {
    0%, 100% { transform: translateX(0); }
    50%       { transform: translateX(5px); }
  }
  .swipe-hint { animation: bounceX 1.8s ease-in-out infinite; }
`;

// ── Cartas ────────────────────────────────────────────────────
const CARDS = [
  { key:'music',    icon:'🎵', label:'Canción',           sub:'Nuestra melodía',    border:'rgba(192,56,85,0.45)',  glow:'rgba(192,56,85,0.3)',  grad:'linear-gradient(145deg,rgba(192,56,85,0.22),rgba(80,10,25,0.10))' },
  { key:'journey',  icon:'✨', label:'Nuestro Viaje',     sub:'Paso a paso',        border:'rgba(201,168,76,0.45)', glow:'rgba(201,168,76,0.3)', grad:'linear-gradient(145deg,rgba(201,168,76,0.22),rgba(80,60,10,0.10))' },
  { key:'memories', icon:'📸', label:'Baúl de Recuerdos', sub:'Tesoros guardados',  border:'rgba(123,94,167,0.45)', glow:'rgba(123,94,167,0.3)', grad:'linear-gradient(145deg,rgba(123,94,167,0.22),rgba(50,20,90,0.10))' },
  { key:'months',   icon:'🗓️', label:'Nuestros Meses',    sub:'Tiempo a tu lado',   border:'rgba(220,70,95,0.45)',  glow:'rgba(220,70,95,0.3)',  grad:'linear-gradient(145deg,rgba(220,70,95,0.22),rgba(100,15,30,0.10))' },
];

// ── Calcular estilo 3D para cada offset de posición ──────────
function card3D(offset, isMobile) {
  const abs = Math.abs(offset);
  if (abs > 2) return null;          // ocultar cartas muy lejos

  // Factor de escala horizontal para mobile
  const xMult = isMobile ? 0.6 : 1;

  if (offset === 0) {
    return {
      transform: 'translate(-50%, -50%) perspective(900px) rotateY(0deg) scale(1)',
      opacity: 1, zIndex: 20,
      filter: 'brightness(1) blur(0px)',
    };
  }
  const s   = offset > 0 ? 1 : -1;

  if (abs === 1) {
    const x = s * 175 * xMult;
    return {
      transform: `translate(calc(-50% + ${x}px), -50%) perspective(900px) rotateY(${-s * 36}deg) scale(0.72)`,
      opacity: 0.65, zIndex: 10,
      filter: 'brightness(0.6) blur(0px)',
    };
  }
  // abs === 2
  const x = s * 305 * xMult;
  return {
    transform: `translate(calc(-50% + ${x}px), -50%) perspective(900px) rotateY(${-s * 52}deg) scale(0.50)`,
    opacity: 0.28, zIndex: 5,
    filter: 'brightness(0.35) blur(1px)',
  };
}

// ═════════════════════════════════════════════════════════════
function Home({ onNavigate }) {
  const [active,   setActive]   = useState(0);
  const [mobile,   setMobile]   = useState(false);
  const particlesRef = useRef(null);
  const touchX       = useRef(null);
  const N = CARDS.length;

  // Detectar mobile
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // CSS global + partículas
  useEffect(() => {
    if (!document.getElementById('home-g-css')) {
      const el = document.createElement('style');
      el.id = 'home-g-css';
      el.textContent = GLOBAL_CSS;
      document.head.appendChild(el);
    }
    const ref = particlesRef.current;
    if (ref) {
      for (let i = 0; i < 28; i++) {
        const p   = document.createElement('div');
        p.className = 'home-particle';
        const sz  = 1 + Math.random() * 2.5;
        p.style.cssText = `
          width:${sz}px;height:${sz}px;
          left:${Math.random()*100}%;bottom:${Math.random()*35}%;
          --dur:${(4+Math.random()*6).toFixed(1)}s;
          --delay:${(Math.random()*8).toFixed(1)}s;
          --drift:${((Math.random()-0.5)*70).toFixed(0)}px;
        `;
        ref.appendChild(p);
      }
    }
  }, []);

  const prev = useCallback(() => setActive(a => (a - 1 + N) % N), [N]);
  const next = useCallback(() => setActive(a => (a + 1) % N), [N]);

  // Teclado
  useEffect(() => {
    const h = e => { if (e.key==='ArrowLeft') prev(); if (e.key==='ArrowRight') next(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [prev, next]);

  // Touch
  const onTS = e => { touchX.current = e.touches[0].clientX; };
  const onTE = e => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 45) { dx < 0 ? next() : prev(); }
    touchX.current = null;
  };

  const handleCardClick = idx => {
    if (idx !== active) { setActive(idx); return; }
    onNavigate(CARDS[active].key);
  };

  const card = CARDS[active];

  // Tamaños de tarjeta
  const CW = mobile ? 200 : 240;
  const CH = mobile ? 260 : 300;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0f0608',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'relative',
        padding: mobile ? '16px 16px 20px' : '20px 24px 24px',
        boxSizing: 'border-box',
        gap: mobile ? '12px' : '14px',
      }}
      onTouchStart={onTS}
      onTouchEnd={onTE}
    >
      {/* ── Fondo ── */}
      <div style={{ position:'absolute', inset:0, pointerEvents:'none',
        background:`
          radial-gradient(ellipse 80% 55% at 20% 10%, rgba(92,26,42,0.45) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 80% 80%, rgba(60,20,35,0.35) 0%, transparent 55%)
        ` }} />
      {/* Glow dinámico según carta */}
      <div style={{ position:'absolute', inset:0, pointerEvents:'none',
        background:`radial-gradient(ellipse 60% 45% at 50% 55%, ${card.glow.replace(')',',0.2)')} 0%, transparent 65%)`,
        transition:'background 0.6s ease' }} />

      {/* Líneas doradas */}
      {[{ top:0 }, { bottom:0 }].map((pos, i) => (
        <div key={i} style={{ position:'absolute', left:0, right:0, height:'1px', ...pos,
          background:'linear-gradient(90deg,transparent,#c9a84c 30%,#f0d080 50%,#c9a84c 70%,transparent)' }} />
      ))}

      {/* Partículas */}
      <div ref={particlesRef} style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }} />

      {/* ── HEADER ── */}
      <div style={{ position:'relative', zIndex:10, textAlign:'center', flexShrink:0 }}>
        <p className="h-tag-in" style={{
          fontFamily:"'Cormorant Garamond',serif", color:'rgba(201,168,76,0.7)',
          fontSize:'11px', letterSpacing:'7px', textTransform:'uppercase', margin:'0 0 8px',
        }}>✦ &nbsp; para ti &nbsp; ✦</p>

        <div className="heart-home" style={{
          fontSize: mobile ? '32px' : '38px', display:'inline-block',
          filter:'drop-shadow(0 0 12px rgba(192,56,85,0.6))', marginBottom:'8px',
        }}>🥀</div>

        <h1 className="h-title-in" style={{
          fontFamily:"'Cormorant Garamond',serif",
          fontSize: mobile ? 'clamp(22px,6vw,28px)' : 'clamp(26px,5vw,38px)',
          fontWeight:300, fontStyle:'italic', color:'#fff', lineHeight:1.1, margin:'0 0 4px',
        }}>
          Para{' '}
          <span className="gold-shimmer" style={{
            fontWeight:600, fontStyle:'normal', display:'block',
            fontSize: mobile ? 'clamp(26px,8vw,34px)' : 'clamp(30px,6vw,44px)',
          }}>Mi Amor</span>
        </h1>

        <p className="h-sub-in" style={{
          fontFamily:"'Jost',sans-serif", fontWeight:200,
          fontSize:'10px', color:'rgba(201,168,76,0.4)',
          letterSpacing:'5px', textTransform:'uppercase', margin:'8px 0 0',
        }}>Hecho especialmente para ti</p>
      </div>

      {/* ── CARRUSEL STAGE ── */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        flexShrink: 0,
        width: '100%',
        /* Alto fijo del stage = alto de la tarjeta */
        height: `${CH}px`,
      }}>
        {/* Flecha izq */}
        <button className="nav-arrow" onClick={prev}
          style={{ left: mobile ? '2px' : '16px' }} aria-label="Anterior">‹</button>
        {/* Flecha der */}
        <button className="nav-arrow" onClick={next}
          style={{ right: mobile ? '2px' : '16px' }} aria-label="Siguiente">›</button>

        {CARDS.map((c, idx) => {
          // offset wrapeado para elegir la representación más corta del ciclo
          let offset = idx - active;
          if (offset > N / 2)  offset -= N;
          if (offset < -N / 2) offset += N;

          const s3d = card3D(offset, mobile);
          if (!s3d) return null;

          const isActive = offset === 0;

          return (
            <button
              key={c.key}
              className="c-card"
              onClick={() => handleCardClick(idx)}
              aria-label={`Ir a ${c.label}`}
              style={{
                /* SOLO define el tamaño aquí —
                   el centrado lo hace translate(-50%,-50%) dentro de card3D */
                width:  `${CW}px`,
                height: `${CH}px`,
                ...s3d,
              }}
            >
              {/* Vidrio */}
              <div style={{
                position:'absolute', inset:0, borderRadius:'20px',
                background: c.grad,
                backdropFilter: isActive ? 'blur(18px)' : 'blur(6px)',
                border:`1px solid ${isActive ? c.border : 'rgba(255,255,255,0.07)'}`,
                boxShadow: isActive ? `0 0 45px ${c.glow}` : 'none',
                transition:'all 0.55s ease',
              }} />
              {/* Línea top */}
              <div style={{
                position:'absolute', top:0, left:'18%', right:'18%', height:'1px',
                background:`linear-gradient(90deg,transparent,${c.border},transparent)`,
                opacity: isActive ? 1 : 0.25, borderRadius:'1px',
                transition:'opacity 0.5s ease',
              }} />

              {/* Contenido */}
              <div style={{
                position:'relative', zIndex:1, height:'100%',
                display:'flex', flexDirection:'column',
                alignItems:'center', justifyContent:'center',
                gap:'10px', padding:'20px 16px', boxSizing:'border-box',
              }}>
                <div style={{
                  fontSize: isActive ? (mobile?'46px':'52px') : (mobile?'36px':'40px'),
                  filter: isActive ? `drop-shadow(0 0 16px ${c.glow})` : 'none',
                  transition:'all 0.5s ease', lineHeight:1,
                }}>{c.icon}</div>

                <div style={{
                  width:'28px', height:'1px',
                  background:`linear-gradient(90deg,transparent,${c.border},transparent)`,
                  opacity: isActive ? 1 : 0.3, transition:'opacity 0.3s ease',
                }} />

                <div>
                  <p style={{
                    fontFamily:"'Cormorant Garamond',serif",
                    fontSize: isActive ? (mobile?'18px':'22px') : (mobile?'15px':'18px'),
                    fontWeight:600, color:'#fff', textAlign:'center', margin:'0 0 3px',
                    transition:'font-size 0.5s ease',
                  }}>{c.label}</p>
                  <p style={{
                    fontFamily:"'Jost',sans-serif", fontSize:'10px', fontWeight:300,
                    color:'rgba(255,255,255,0.38)', letterSpacing:'2.5px',
                    textTransform:'uppercase', textAlign:'center', margin:0,
                  }}>{c.sub}</p>
                </div>

                {/* Botón CTA — solo en carta activa */}
                <div style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? 'translateY(0)' : 'translateY(10px)',
                  transition:'all 0.4s 0.05s ease',
                  display:'flex', alignItems:'center', gap:'5px',
                  padding:'6px 16px', borderRadius:'999px',
                  border:`1px solid ${c.border}`,
                  background:`${c.glow.replace(')',',0.12)')}`,
                  marginTop:'2px',
                }}>
                  <span style={{
                    fontFamily:"'Jost',sans-serif", fontSize:'9px', fontWeight:400,
                    color:'#f5e09a', letterSpacing:'3px', textTransform:'uppercase',
                  }}>Abrir</span>
                  <span style={{ color:'#c9a84c', fontSize:'11px' }}>→</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* ── Dots ── */}
      <div className="h-dots-in" style={{ display:'flex', gap:'7px', position:'relative', zIndex:10, flexShrink:0 }}>
        {CARDS.map((c, i) => (
          <button key={c.key} onClick={() => setActive(i)} aria-label={`Slide ${i+1}`}
            style={{
              width: i===active ? '22px' : '6px', height:'6px',
              borderRadius:'999px',
              background: i===active ? card.border : 'rgba(255,255,255,0.15)',
              border:'none', cursor:'pointer', padding:0,
              transition:'all 0.4s cubic-bezier(0.34,1.26,0.64,1)',
            }} />
        ))}
      </div>

      {/* Subtítulo de la carta activa */}
      <p style={{
        fontFamily:"'Cormorant Garamond',serif", fontStyle:'italic', fontWeight:300,
        fontSize:'13px', color:'rgba(201,168,76,0.4)',
        letterSpacing:'3px', textTransform:'uppercase',
        margin:0, position:'relative', zIndex:10, flexShrink:0,
        transition:'opacity 0.3s ease',
      }}>{card.sub}</p>

      {/* Hint swipe mobile */}
      {mobile && (
        <div style={{ display:'flex', alignItems:'center', gap:'5px',
          position:'relative', zIndex:10, flexShrink:0, opacity:0.3 }}>
          <span style={{ color:'rgba(201,168,76,0.7)', fontSize:'12px' }}>←</span>
          <span className="swipe-hint" style={{
            fontFamily:"'Jost',sans-serif", fontSize:'9px',
            letterSpacing:'3px', textTransform:'uppercase', color:'rgba(201,168,76,0.7)',
          }}>desliza</span>
          <span style={{ color:'rgba(201,168,76,0.7)', fontSize:'12px' }}>→</span>
        </div>
      )}

      {/* Footer quote */}
      <p className="h-footer-in" style={{
        fontFamily:"'Cormorant Garamond',serif", fontStyle:'italic', fontSize:'12px',
        color:'rgba(201,168,76,0.35)', margin:0, letterSpacing:'0.5px', lineHeight:1.6,
        textAlign:'center', padding:'0 28px',
        position:'relative', zIndex:10, flexShrink:0,
      }}>"Cada línea de código la escribí pensando en ti" ✦</p>
    </div>
  );
}

export default Home;