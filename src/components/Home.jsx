import { useState, useEffect, useRef } from 'react';

// ============================================================
// 📦 FUENTES EXTERNAS
// Importamos dos fuentes de Google Fonts directamente en el JS.
// Cormorant Garamond → serif elegante para títulos (feel de lujo)
// Jost              → sans-serif liviana para subtextos
// ============================================================
const FONT_LINK = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400&display=swap";

// ============================================================
// 🎨 ESTILOS GLOBALES (CSS-in-JS con <style> tag)
// En React puro (sin Tailwind custom) se pueden inyectar estilos
// globales así. Incluye las animaciones (@keyframes) porque
// Tailwind no permite definirlas dinámicamente.
// ============================================================
const globalStyles = `
  @keyframes heartbeat {
    0%, 100% { transform: scale(1); }
    14%       { transform: scale(1.12); }
    28%       { transform: scale(1); }
    42%       { transform: scale(1.07); }
    56%       { transform: scale(1); }
  }

  @keyframes rise {
    0%   { opacity: 0;   transform: translateY(0)      scale(0.5); }
    10%  { opacity: 0.6; }
    80%  { opacity: 0.3; }
    100% { opacity: 0;   transform: translateY(-200px) scale(1.5) translateX(var(--drift)); }
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* La clase .heart-animate la ponemos en CSS para poder usar la animación */
  .heart-animate { animation: heartbeat 2.4s ease-in-out infinite; }

  /* Cada partícula usa variables CSS para tener valores únicos */
  .particle {
    position: absolute;
    border-radius: 50%;
    background: #c9a84c;
    opacity: 0;
    animation: rise var(--dur) var(--delay) infinite ease-in;
  }

  /* Animación de entrada del contenido principal */
  .fade-up { animation: fadeUp 1.2s ease both; }
  .fade-up-1 { animation: fadeUp 1.2s 0.1s ease both; }
  .fade-up-2 { animation: fadeUp 1.2s 0.2s ease both; }
  .fade-up-3 { animation: fadeUp 1.2s 0.3s ease both; }
  .fade-up-4 { animation: fadeUp 1.2s 0.4s ease both; }
`;

// ============================================================
// ✨ COMPONENTE PRINCIPAL: Home
// Props:
//   onNavigate(seccion) → función del padre para cambiar de vista
// ============================================================
function Home({ onNavigate }) {

  // ----------------------------------------------------------
  // 📌 PERSONALIZACIÓN RÁPIDA
  // Solo cambia estas variables para personalizar la página
  // ----------------------------------------------------------
  const nombreDeElla = "Mi Amor"; // 👈 Cambia por el nombre de tu novia
  const quote = "Cada línea de código la escribí pensando en ti"; // 👈 Frase del footer

  // ----------------------------------------------------------
  // 🔧 useRef → accedemos al contenedor de partículas en el DOM
  // useRef es como un "puntero" al elemento HTML real.
  // No causa re-renders como useState.
  // ----------------------------------------------------------
  const particlesRef = useRef(null);

  // ----------------------------------------------------------
  // ⚙️ useEffect → se ejecuta UNA SOLA VEZ al montar el componente
  // El array vacío [] al final significa "solo al inicio"
  // Aquí:
  //   1. Inyectamos las fuentes en el <head>
  //   2. Inyectamos los estilos globales
  //   3. Creamos las partículas dinámicamente
  // ----------------------------------------------------------
  useEffect(() => {
    // 1. Fuentes Google
    if (!document.getElementById('romantic-fonts')) {
      const link = document.createElement('link');
      link.id = 'romantic-fonts';
      link.rel = 'stylesheet';
      link.href = FONT_LINK;
      document.head.appendChild(link);
    }

    // 2. Estilos globales con las animaciones
    if (!document.getElementById('romantic-styles')) {
      const style = document.createElement('style');
      style.id = 'romantic-styles';
      style.textContent = globalStyles;
      document.head.appendChild(style);
    }

    // 3. Crear partículas doradas flotantes
    // Generamos 28 divs con posición y velocidad aleatoria
    if (particlesRef.current) {
      for (let i = 0; i < 28; i++) {
        const p = document.createElement('div');
        p.className = 'particle';

        // Math.random() → número entre 0 y 1
        // Multiplicamos para escalar al rango que necesitamos
        const size = 1 + Math.random() * 2;            // tamaño 1-3px
        const left = Math.random() * 100;              // posición horizontal 0-100%
        const bottom = Math.random() * 30;             // altura inicial 0-30%
        const dur = (4 + Math.random() * 5).toFixed(1); // duración 4-9 segundos
        const delay = (Math.random() * 6).toFixed(1);   // delay 0-6 segundos
        const drift = ((Math.random() - 0.5) * 60).toFixed(0); // deriva -30 a +30px

        // Aplicamos todo como CSS inline
        // Las variables CSS (--dur, --delay, --drift) las lee la animación @keyframes
        p.style.cssText = `
          width: ${size}px;
          height: ${size}px;
          left: ${left}%;
          bottom: ${bottom}%;
          --dur: ${dur}s;
          --delay: ${delay}s;
          --drift: ${drift}px;
        `;
        particlesRef.current.appendChild(p);
      }
    }
  }, []); // ← el [] vacío = solo se ejecuta al montar

  // ----------------------------------------------------------
  // 📋 DATOS DE LOS BOTONES
  // Guardamos la info en un array de objetos para no repetir
  // código. Esto se llama "data-driven UI" (interfaz basada en datos).
  // ----------------------------------------------------------
  const buttons = [
    {
      key: 'music',
      icon: '🎵',
      label: 'Canción',
      sub: 'Nuestra melodía',
      // Colores del glow: [normal, hover]
      borderColor: 'rgba(192,56,85,0.2)',
      shadowColor: 'rgba(192,56,85,0.08)',
      shadowHover: 'rgba(192,56,85,0.25)',
      glowBg: 'radial-gradient(ellipse at 50% 120%, rgba(192,56,85,0.15) 0%, transparent 70%)',
      delay: 'fade-up-1',
    },
    {
      key: 'letter',
      icon: '💌',
      label: 'Carta',
      sub: 'Palabras para ti',
      borderColor: 'rgba(123,94,167,0.2)',
      shadowColor: 'rgba(123,94,167,0.08)',
      shadowHover: 'rgba(123,94,167,0.25)',
      glowBg: 'radial-gradient(ellipse at 50% 120%, rgba(123,94,167,0.15) 0%, transparent 70%)',
      delay: 'fade-up-2',
    },
    {
      key: 'photos',
      icon: '📸',
      label: 'Recuerdos',
      sub: 'Momentos únicos',
      borderColor: 'rgba(201,168,76,0.2)',
      shadowColor: 'rgba(201,168,76,0.08)',
      shadowHover: 'rgba(201,168,76,0.25)',
      glowBg: 'radial-gradient(ellipse at 50% 120%, rgba(201,168,76,0.15) 0%, transparent 70%)',
      delay: 'fade-up-3',
    },
    {
      key: 'flowers',
      icon: '🌹',
      label: 'Algo especial',
      sub: 'Solo para ti',
      borderColor: 'rgba(123,94,167,0.2)',
      shadowColor: 'rgba(123,94,167,0.08)',
      shadowHover: 'rgba(155,110,39,0.25)',
      glowBg: 'radial-gradient(ellipse at 50% 120%, rgba(155,110,39,0.15) 0%, transparent 70%)',
      delay: 'fade-up-4',
    },
    {
      key: 'landing',
      icon: '🌹',
      label: 'Una historia de amor',
      sub: 'Te quiero mucho',
      borderColor: 'rgba(123,94,167,0.2)',
      shadowColor: 'rgba(123,94,167,0.08)',
      shadowHover: 'rgba(155,110,39,0.25)',
      glowBg: 'radial-gradient(ellipse at 50% 120%, rgba(155,110,39,0.15) 0%, transparent 70%)',
      delay: 'fade-up-4',
    },
    {
      key: 'reasons',
      icon: '❤️',
      label: '100 Razones',
      sub: 'Por qué te amo',
      borderColor: 'rgba(192,56,85,0.2)',
      shadowColor: 'rgba(192,56,85,0.08)',
      shadowHover: 'rgba(192,56,85,0.25)',
      glowBg: 'radial-gradient(ellipse at 50% 120%, rgba(192,56,85,0.15) 0%, transparent 70%)',
      delay: 'fade-up-4',
    },
  ];

  // ----------------------------------------------------------
  // 🖥️ RENDER - Lo que se muestra en pantalla
  // Usamos style={{ }} (objeto JS) para estilos inline en React.
  // Nota: en React las propiedades CSS usan camelCase:
  //   CSS:   background-color → React: backgroundColor
  //   CSS:   border-radius   → React: borderRadius
  // ----------------------------------------------------------
  return (
    // CONTENEDOR RAÍZ: fondo oscuro con tono vino
    <div style={{
      minHeight: '100vh',
      background: '#1a0a0f',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '48px 24px',
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}>

      {/* ── CAPA DE GRADIENTES DE FONDO ──────────────────────
          radial-gradient crea círculos de color difuminados.
          El truco es apilar varios con transparencia (los colores
          con 'XX' al final son opacidad en hexadecimal):
          55 ≈ 33%, 44 ≈ 27%, 22 ≈ 13%
      */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(ellipse 80% 60% at 20% 10%, #5c1a2a55 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 80% 80%, #3d0d1a44 0%, transparent 55%),
          radial-gradient(ellipse 40% 40% at 50% 50%, #7a1f3222 0%, transparent 60%)
        `,
        pointerEvents: 'none',
      }} />

      {/* ── LÍNEA DORADA SUPERIOR ──────────────────────────── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent 0%, #c9a84c 30%, #f0d080 50%, #c9a84c 70%, transparent 100%)',
      }} />

      {/* ── LÍNEA DORADA INFERIOR ──────────────────────────── */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent 0%, #c9a84c 30%, #f0d080 50%, #c9a84c 70%, transparent 100%)',
      }} />

      {/* ── CONTENEDOR DE PARTÍCULAS ───────────────────────── 
          ref={particlesRef} conecta este div con nuestra variable
          particlesRef, para poder agregarle hijos desde useEffect
      */}
      <div
        ref={particlesRef}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}
      />

      {/* ── CONTENIDO PRINCIPAL ────────────────────────────── */}
      <div className="fade-up" style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        maxWidth: '520px',
        textAlign: 'center',
      }}>

        {/* Texto pequeño superior */}
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          color: '#c9a84c',
          fontSize: '13px',
          letterSpacing: '6px',
          textTransform: 'uppercase',
          fontWeight: 300,
          opacity: 0.8,
          margin: '0 0 8px',
        }}>
          ✦ &nbsp; para ti &nbsp; ✦
        </p>

        {/* Emoji con animación heartbeat via className CSS */}
        <div className="heart-animate" style={{
          fontSize: '44px',
          marginBottom: '16px',
          filter: 'drop-shadow(0 0 12px rgba(192,56,85,0.55))',
          display: 'inline-block',
        }}>
          🥀
        </div>

        {/* TÍTULO PRINCIPAL
            El nombre usa un gradiente dorado aplicado sobre el texto.
            El truco:
              1. background: linear-gradient(...)  → pones el gradiente como fondo
              2. -webkit-background-clip: text      → recortas el fondo a la forma del texto
              3. -webkit-text-fill-color: transparent → haces el texto transparente para ver el fondo
        */}
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(28px, 6vw, 42px)', // clamp(min, preferido, max) - responsive automático
          fontWeight: 300,
          fontStyle: 'italic',
          color: '#fff',
          lineHeight: 1.1,
          margin: '0 0 6px',
        }}>
          Para{' '}
          <span style={{
            background: 'linear-gradient(135deg, #c9a84c 0%, #f5e09a 40%, #e8c35a 70%, #b8882a 100%)',
            WebkitBackgroundClip: 'text',   // ← en React: camelCase con WebkitXxx
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: 600,
            fontStyle: 'normal',
            display: 'block',
            fontSize: 'clamp(32px, 8vw, 48px)',
          }}>
            {nombreDeElla}
          </span>
        </h1>

        {/* Subtítulo */}
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 200,
          fontSize: '13px',
          color: 'rgba(232,195,90,0.6)',
          letterSpacing: '4px',
          textTransform: 'uppercase',
          margin: '16px 0 0',
        }}>
          Hecho especialmente para ti
        </p>

        {/* ── DIVISOR DECORATIVO ─────────────────────────────
            Tres piezas: línea + rombo + línea
            Usamos flexbox para alinearlos horizontalmente
        */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '28px auto', maxWidth: '300px' }}>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4))' }} />
          <div style={{ width: '6px', height: '6px', background: '#c9a84c', transform: 'rotate(45deg)', flexShrink: 0 }} />
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(201,168,76,0.4), transparent)' }} />
        </div>

        {/* ── GRID DE BOTONES ────────────────────────────────
            .map() recorre el array de buttons y crea un botón
            por cada objeto. Esto evita repetir código 4 veces.
        */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr', // 2 columnas iguales
          gap: '12px',
          maxWidth: '440px',
          margin: '0 auto',
        }}>
          {buttons.map((btn) => (
            <BtnCard key={btn.key} btn={btn} onClick={() => onNavigate(btn.key)} />
          ))}
        </div>

        {/* Frase del footer */}
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: 'italic',
          fontSize: '14px',
          color: 'rgba(201,168,76,0.55)',
          marginTop: '28px',
          letterSpacing: '0.5px',
          lineHeight: 1.6,
        }}>
          "{quote}" ✦
        </p>

        {/* Firma */}
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 200,
          fontSize: '11px',
          letterSpacing: '4px',
          color: 'rgba(255,255,255,0.2)',
          textTransform: 'uppercase',
          marginTop: '20px',
        }}>
          hecho con todo mi corazón
        </p>
      </div>
    </div>
  );
}

// ============================================================
// 🃏 SUBCOMPONENTE: BtnCard
// Separamos la tarjeta en su propio componente para mantener
// el código limpio. Recibe (btn, onClick) como props.
//
// useState para el hover: guardamos si el mouse está encima.
// En React no existe :hover de CSS directo en styles inline,
// así que lo manejamos con onMouseEnter / onMouseLeave.
// ============================================================
function BtnCard({ btn, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      className={btn.delay} // animación de entrada escalonada
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '12px',
        padding: '18px 12px',
        cursor: 'pointer',
        border: `1px solid ${btn.borderColor}`,
        background: hovered
          ? 'rgba(255,255,255,0.07)'
          : 'rgba(255,255,255,0.04)',
        // La sombra cambia según el estado hover
        boxShadow: hovered
          ? `0 8px 32px ${btn.shadowHover}`
          : `0 0 24px ${btn.shadowColor}`,
        // Transformación suave al hacer hover
        transform: hovered ? 'translateY(-4px) scale(1.02)' : 'none',
        transition: 'all 0.3s ease',
        textAlign: 'center',
        outline: 'none',
      }}
    >
      {/* Capa de resplandor interior (visible al hacer hover) */}
      <div style={{
        position: 'absolute', inset: 0,
        background: btn.glowBg,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s ease',
        borderRadius: '12px',
        pointerEvents: 'none',
      }} />

      {/* Contenido del botón - z-index para estar encima del glow */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <span style={{ fontSize: '30px', display: 'block', marginBottom: '8px', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.25))' }}>
          {btn.icon}
        </span>
        <span style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '16px', fontWeight: 600,
          color: '#fff', display: 'block', letterSpacing: '0.5px',
        }}>
          {btn.label}
        </span>
        <span style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '10px', fontWeight: 300,
          color: 'rgba(255,255,255,0.35)',
          letterSpacing: '2px', textTransform: 'uppercase',
          display: 'block', marginTop: '3px',
        }}>
          {btn.sub}
        </span>
      </div>
    </button>
  );
}

export default Home;