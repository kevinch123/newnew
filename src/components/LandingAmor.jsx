import { useEffect, useRef, useState } from 'react';
import cancion from '../assets/music/SongForMyLove.mp3';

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

const FONT_URL = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap";

const CSS_ANIMATIONS = `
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
    80%  { opacity: 0.2; }
    100% { opacity: 0;   transform: translateY(-180px) scale(1.5) translateX(var(--drift)); }
  }
  @keyframes scrollBounce {
    0%, 100% { transform: translateX(-50%) translateY(0); }
    50%       { transform: translateX(-50%) translateY(6px); }
  }
  .p-dot {
    position: absolute;
    border-radius: 50%;
    background: #c9a84c;
    opacity: 0;
    animation: rise var(--dur) var(--delay) infinite ease-in;
  }
  .reveal {
    opacity: 0;
    transform: translateY(32px);
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .seccion-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
  }
  @media (max-width: 640px) {
    .seccion-grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
    .seccion-grid.reverse-mobile > *:first-child { order: 1; }
    .seccion-grid.reverse-mobile > *:last-child  { order: 2; }
  }

  .photo-frame-inner {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 4px;
    border: 1px solid rgba(201,168,76,0.25);
    box-shadow: 0 8px 40px rgba(0,0,0,0.5);
  }

  @media (max-width: 640px) {
    .music-bar-inner { padding: 8px 14px !important; gap: 8px !important; }
    .music-progress  { display: none; }
    .music-time      { display: none; }
  }
`;

const NOMBRE = "Mi Amor";

const SECCIONES = [
  {
    tag: 'el primer momento',
    quote: ['Desde que te empecé a conocer empecé a mirar algo ', 'diferente'],
    cuerpo: 'Hay personas que se quedan grabadas para siempre, y siento que tú serás una de ellas. No sé si fue tu sonrisa, tu mirada o simplemente tú, pero algo cambió en mí desde que te empecé a conocer.',
    foto: foto1, fotoAlt: 'Tú', icono: '📷', fotoLabel: 'Tu foto aquí', num: '01', reverse: false,
  },
  {
    tag: 'lo que me das',
    quote: ['Me haces sentir ', 'en casa', ' donde sea que estés'],
    cuerpo: 'Contigo el mundo tiene otro color. No necesito un lugar especial cuando estás tú, porque donde estás tú, ya es mi lugar favorito.',
    foto: foto2, fotoAlt: 'Los dos', icono: '🌅', fotoLabel: 'Foto de los dos', num: '02', reverse: true,
  },
  {
    tag: 'lo que prometo',
    quote: ['Estar ahí, ', 'siempre', ', en cada momento'],
    cuerpo: 'No sé qué nos depara el futuro, pero sé que quiero que estés en él. Quiero seguir aprendiendo de ti, riendo contigo y construyendo algo bonito juntos.',
    foto: foto3, fotoAlt: 'Recuerdo favorito', icono: '💫', fotoLabel: 'Recuerdo favorito', num: '03', reverse: false,
  },
  {
    tag: 'y lo que deseo',
    quote: ['Seguir escribiendo esta historia, ', 'página a página', ', contigo.'],
    cuerpo: 'Gracias por ser tú, por cada momento compartido y por los que aún nos quedan por vivir. Te quiero más de lo que las palabras pueden expresar, y espero que este pequeño regalo te haga sonreír tanto como tú me haces sonreír a mí.',
    foto: foto4, fotoAlt: 'Nuestro futuro', icono: '🌟', fotoLabel: 'Nuestro futuro aquí', num: '04', reverse: true,
  },
  {
    tag: 'momentos de tú y yo',
    quote: ['Cada día contigo es una razón más para ', 'sonreír', '.'],
    cuerpo: 'Contigo aprendí que el amor no es solo un sentimiento, sino una elección diaria. Elegir estar juntos, elegir apoyarnos y elegir amarnos incluso en los días difíciles.',
    foto: foto5, fotoAlt: 'Nuestro segundo momento', icono: '💕', fotoLabel: 'Nuestro segundo momento', num: '05', reverse: false,
  },
  {
    tag: 'lo que me inspiras',
    quote: ['Te sentí tan ', 'diferente', ' a todo lo demás desde el principio.'],
    cuerpo: 'No quería volver a sentir esto, pero de la nada apareciste tú y me sorprendiste de una manera muy bonita. Conocerte fue como un premio sorpresa que no esperaba y que hoy atesoro con todo.',
    foto: foto6, fotoAlt: 'Lo que me inspiras', icono: '🎨', fotoLabel: 'Lo que me inspiras', num: '06', reverse: true,
  },
  {
    tag: 'lo que me haces sentir',
    quote: ['Cuando estoy contigo encuentro una ', 'tranquilidad', ' de la que no quiero salir.'],
    cuerpo: 'Me haces perderme en una calma absoluta. Sentir tu piel, tu calor, tu respiración... es algo tan especial que a veces me asusta lo mucho que lo necesito. Y aun así, lo anhelo siempre.',
    foto: foto7, fotoAlt: 'Lo que me haces sentir', icono: '❤️', fotoLabel: 'Lo que me haces sentir', num: '07', reverse: false,
  },
  {
    tag: 'nuestros momentos más bonitos',
    quote: ['El tiempo vuela a tu lado y ', 'siempre', ' quiero un poco más.'],
    cuerpo: 'No entiendo cómo unas cuantas horas se vuelven tan pocas estando contigo. Cada momento se pasa volando, como si el tiempo no quisiera quedarse. Ojalá podamos seguir sumando muchos más.',
    foto: foto8, fotoAlt: 'Nuestro tercer momento', icono: '💞', fotoLabel: 'Nuestro tercer momento', num: '08', reverse: true,
  },
  {
    tag: 'lo que me has enseñado',
    quote: ['Sin darme cuenta, te fuiste volviendo ', 'alguien muy especial', ' para mí.'],
    cuerpo: 'A veces todo puede ser confuso, pero contigo todo se siente más tranquilo, más claro. Eres de esas personas que se quedan en la mente durante el día y sacan sonrisas sin razón.',
    foto: foto9, fotoAlt: 'Lo que me has enseñado', icono: '📚', fotoLabel: 'Lo que me has enseñado', num: '09', reverse: false,
  },
  {
    tag: 'lo que espero',
    quote: ['No me cansaría de verte ', 'sonreír', ' jamás.'],
    cuerpo: 'Esos ojitos me hipnotizan y me hacen sentir en paz. Quiero pasar mucho tiempo contigo, lleno de tranquilidad, cariño y momentos bonitos. Que al final solo seamos tú y yo contra el mundo.',
    foto: foto10, fotoAlt: 'Nuestro futuro', icono: '🌟', fotoLabel: 'Nuestro futuro', num: '10', reverse: true,
  },
  {
    tag: 'lo que agradezco',
    quote: ['Eres increíble, inteligente, hermosa y capaz de ', 'todo', ' lo que te propongas.'],
    cuerpo: 'A veces no te digo todo lo que siento, y por eso quiero que lo leas aquí. Nunca dudes de ti misma, porque yo veo en ti una luz maravillosa. Estoy muy orgulloso de la persona que eres.',
    foto: foto11, fotoAlt: 'Lo que agradezco', icono: '🙏', fotoLabel: 'Lo que agradezco', num: '11', reverse: false,
  },
  {
    tag: 'lo que admiro',
    quote: ['Fue algo tan ', 'inusual y bonito', ' que aún no sé cómo explicarlo.'],
    cuerpo: 'De la nada pasó, y hoy estamos aquí. Siento una felicidad que no sé describir y espero que no se acabe. Quiero recordarte lo feliz que me haces, cada día, sin excepción.',
    foto: foto12, fotoAlt: 'Lo que admiro', icono: '👏', fotoLabel: 'Lo que admiro', num: '12', reverse: true,
  },
  {
    tag: 'lo que valoro',
    quote: ['Me enamoré de tu ', 'esencia', ', de esa forma tan tuya de ser.'],
    cuerpo: 'Dentro de mí empezó a crecer un sentimiento que no esperaba volver a tener. Pero llegaste tú, y todo cambió. No me arrepiento de ninguno de esos cambios.',
    foto: foto13, fotoAlt: 'Lo que valoro', icono: '💎', fotoLabel: 'Lo que valoro', num: '13', reverse: false,
  },
  {
    tag: 'lo que deseo para nosotros',
    quote: ['Te quiero y lo ', 'gritaría', ' para que todos lo supieran.'],
    cuerpo: 'Lo repetiría una y mil veces sin cansarme. Lo gritaría para que supieran lo feliz que me haces. Simplemente gracias por llegar a mi vida de la manera en que lo hiciste.',
    foto: foto14, fotoAlt: 'Lo que deseo para nosotros', icono: '😍', fotoLabel: 'Lo que deseo para nosotros', num: '14', reverse: true,
  },
  {
    tag: 'lo que sueño',
    quote: ['Tú y yo contra el mundo, ', 'encontrándonos siempre', ' sin importar lo que pase.'],
    cuerpo: 'Sueño con un futuro lleno de amor, risas y momentos que solo podamos describir nosotros dos. Gracias por ser mi lugar favorito, mi calma y mi razón para sonreír cada día.',
    foto: foto15, fotoAlt: 'Lo que sueño', icono: '💭', fotoLabel: 'Lo que sueño', num: '15', reverse: false,
  },
];

const SEPARADORES = {
  2:  "Eres la persona con quien quiero compartir todos mis momentos, los grandes y los pequeños.",
  5:  "Pasa el tiempo demasiado rápido cuando estoy contigo. Lo disfruto mucho, pero siempre siento que hace falta un poco más.",
  8:  "Contigo todo se siente más tranquilo, más claro. Eres de esas personas que sacan sonrisas sin razón.",
  11: "Llegaste de la nada y lo cambiaste todo. No me arrepiento de ninguno de esos cambios.",
  14: "Gracias por ser tú, por cada momento compartido y por los que aún nos quedan por vivir.",
};

function PhotoFrame({ foto, fotoAlt, icono, fotoLabel, num }) {
  return (
    <div style={{ position: 'relative' }}>
      {foto ? (
        <img
          src={foto}
          alt={fotoAlt}
          className="photo-frame-inner"
        />
      ) : (
        <div
          className="photo-frame-inner"
          style={{
            minHeight: '280px',
            borderRadius: '4px',
            background: 'linear-gradient(145deg, #1e0a10, #2d1218)',
            border: '1px solid rgba(201,168,76,0.2)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: '12px', color: 'rgba(201,168,76,0.4)',
            fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase',
            position: 'relative', overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.06) 0%, transparent 60%)' }} />
          <span style={{ fontSize: '36px', opacity: 0.4 }}>{icono}</span>
          <span style={{ position: 'relative', zIndex: 1 }}>{fotoLabel}</span>
          {[
            { top: '-1px', left: '-1px', borderWidth: '1px 0 0 1px' },
            { top: '-1px', right: '-1px', borderWidth: '1px 1px 0 0' },
            { bottom: '-1px', left: '-1px', borderWidth: '0 0 1px 1px' },
            { bottom: '-1px', right: '-1px', borderWidth: '0 1px 1px 0' },
          ].map((pos, i) => (
            <div key={i} style={{ position: 'absolute', width: '20px', height: '20px', borderColor: 'rgba(201,168,76,0.5)', borderStyle: 'solid', ...pos }} />
          ))}
        </div>
      )}
      <div style={{
        position: 'absolute', bottom: '-14px', right: '16px',
        fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic',
        fontSize: '64px', fontWeight: 300, color: 'rgba(201,168,76,0.06)',
        lineHeight: 1, pointerEvents: 'none', userSelect: 'none',
      }}>
        {num}
      </div>
    </div>
  );
}

function MusicBar({ audioRef, audioSrc }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [timeText, setTimeText] = useState('0:00');

  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audioSrc) return;
    if (audio.paused) { audio.play(); setPlaying(true); }
    else { audio.pause(); setPlaying(false); }
  };

  const onTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio.duration) return;
    setProgress((audio.currentTime / audio.duration) * 100);
    setTimeText(`${fmt(audio.currentTime)} / ${fmt(audio.duration)}`);
  };

  const seekAudio = (e) => {
    const audio = audioRef.current;
    if (!audio.duration) return;
    const bar = e.currentTarget.getBoundingClientRect();
    audio.currentTime = ((e.clientX - bar.left) / bar.width) * audio.duration;
  };

  return (
    <div className="music-bar-inner" style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(15,6,8,0.9)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(201,168,76,0.15)',
      display: 'flex', alignItems: 'center', gap: '12px',
      padding: '10px 24px',
    }}>
      <button onClick={togglePlay} style={{
        width: '34px', height: '34px', borderRadius: '50%',
        border: '1px solid rgba(201,168,76,0.5)',
        background: 'transparent', color: '#c9a84c',
        cursor: 'pointer', fontSize: '14px',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        {playing ? '⏸' : '▶'}
      </button>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 300, color: '#c9a84c', letterSpacing: '2px', textTransform: 'uppercase', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          Solo para ti, mi amor
        </div>
        <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '1px', marginTop: '1px' }}>
          Solo para ti ✦
        </div>
      </div>
      <div className="music-progress" onClick={seekAudio} style={{ flex: 1, height: '2px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', cursor: 'pointer', minWidth: '60px' }}>
        <div style={{ height: '100%', borderRadius: '2px', background: 'linear-gradient(90deg, #c9a84c, #f5e09a)', width: `${progress}%`, transition: 'width 0.5s linear' }} />
      </div>
      <div className="music-time" style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '1px', flexShrink: 0 }}>
        {timeText}
      </div>
      <audio
        ref={audioRef} src={audioSrc || undefined} loop
        onTimeUpdate={onTimeUpdate}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        style={{ display: 'none' }}
      />
    </div>
  );
}

function LandingAmor({ onBack }) {
  const AUDIO_SRC = cancion;
  const particlesRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!document.getElementById('landing-fonts')) {
      const link = document.createElement('link');
      link.id = 'landing-fonts'; link.rel = 'stylesheet'; link.href = FONT_URL;
      document.head.appendChild(link);
    }
    if (!document.getElementById('landing-styles')) {
      const style = document.createElement('style');
      style.id = 'landing-styles'; style.textContent = CSS_ANIMATIONS;
      document.head.appendChild(style);
    }
    if (particlesRef.current) {
      for (let i = 0; i < 24; i++) {
        const p = document.createElement('div');
        p.className = 'p-dot';
        const sz = 1 + Math.random() * 2;
        p.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;bottom:${Math.random()*40}%;--dur:${(4+Math.random()*5).toFixed(1)}s;--delay:${(Math.random()*6).toFixed(1)}s;--drift:${((Math.random()-0.5)*50).toFixed(0)}px;`;
        particlesRef.current.appendChild(p);
      }
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    if (AUDIO_SRC && audioRef.current) {
      audioRef.current.play().catch(() => {
        console.log('Autoplay bloqueado. Dale play manualmente.');
      });
    }
    return () => observer.disconnect();
  }, []);

  const goldText = {
    background: 'linear-gradient(135deg, #c9a84c, #f5e09a 45%, #c9a84c)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  return (
    <div style={{ background: '#0f0608', color: '#fff', fontFamily: "'Jost', sans-serif", overflowX: 'hidden', minHeight: '100vh' }}>

      <MusicBar audioRef={audioRef} audioSrc={AUDIO_SRC} />

      {/* ── BOTÓN VOLVER ── */}
      <button
        onClick={onBack}
        style={{
          position: 'fixed', top: '60px', left: '16px', zIndex: 99,
          background: 'rgba(15,6,8,0.75)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(201,168,76,0.3)',
          color: 'rgba(201,168,76,0.8)',
          borderRadius: '20px',
          padding: '6px 14px',
          fontSize: '12px',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: '6px',
        }}
      >
        ← Volver
      </button>

      {/* ── HERO ── */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '120px 20px 80px', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 50% at 50% 30%, rgba(139,30,50,0.35) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 20% 80%, rgba(92,26,42,0.25) 0%, transparent 55%)' }} />
        <div ref={particlesRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }} />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <p style={{ fontSize: '11px', letterSpacing: '6px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.7)', marginBottom: '20px' }}>
            ✦ &nbsp; una historia de amor &nbsp; ✦
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(42px,10vw,88px)', fontWeight: 300, fontStyle: 'italic', lineHeight: 1.05, marginBottom: '24px' }}>
            Para<br />
            <span style={{ ...goldText, fontWeight: 600, fontStyle: 'normal' }}>{NOMBRE}</span>
          </h1>
          <p style={{ fontSize: 'clamp(12px,3vw,15px)', fontWeight: 200, color: 'rgba(255,255,255,0.5)', letterSpacing: '3px', textTransform: 'uppercase' }}>
            Hecho con todo mi corazón
          </p>
        </div>
        <div style={{ position: 'absolute', bottom: '36px', left: '50%', animation: 'scrollBounce 2s ease-in-out infinite', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'rgba(201,168,76,0.4)', fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase' }}>
          <span>Scroll</span>
          <div style={{ width: '1px', height: '40px', background: 'linear-gradient(180deg, transparent, rgba(201,168,76,0.4))' }} />
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, #c9a84c 30%, #f0d080 50%, #c9a84c 70%, transparent)' }} />
      </section>

      {/* ── SECCIONES ── */}
      {SECCIONES.map((sec, idx) => (
        <div key={idx}>
          <div className="reveal" style={{ padding: 'clamp(60px,10vw,100px) 20px', maxWidth: '900px', margin: '0 auto' }}>
            <div
              className={`seccion-grid ${sec.reverse ? 'reverse-mobile' : ''}`}
              style={{ direction: sec.reverse ? 'rtl' : 'ltr' }}
            >
              <div style={{ direction: 'ltr' }}>
                <PhotoFrame foto={sec.foto} fotoAlt={sec.fotoAlt} icono={sec.icono} fotoLabel={sec.fotoLabel} num={sec.num} />
              </div>
              <div style={{ direction: 'ltr' }}>
                <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.55)', marginBottom: '16px' }}>{sec.tag}</p>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(20px,3vw,30px)', fontWeight: 300, fontStyle: 'italic', lineHeight: 1.4, color: '#fff', marginBottom: '20px' }}>
                  {sec.quote.map((parte, i) => (
                    i === 1
                      ? <span key={i} style={goldText}>{parte}</span>
                      : <span key={i}>{parte}</span>
                  ))}
                </h2>
                <div style={{ width: '40px', height: '1px', background: 'rgba(201,168,76,0.4)', margin: '20px 0' }} />
                <p style={{ fontSize: 'clamp(13px,2vw,14px)', fontWeight: 200, color: 'rgba(255,255,255,0.45)', lineHeight: 1.8 }}>{sec.cuerpo}</p>
              </div>
            </div>
          </div>

          {SEPARADORES[idx + 1] && (
            <div className="reveal" style={{ textAlign: 'center', padding: '40px 24px' }}>
              <span style={{ color: 'rgba(201,168,76,0.4)', fontSize: '20px', display: 'block', marginBottom: '20px' }}>
                {(idx + 1) % 2 === 0 ? '🥀' : '✦'}
              </span>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(16px,3.5vw,26px)', fontStyle: 'italic', fontWeight: 300, color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
                "{SEPARADORES[idx + 1]}"
              </p>
            </div>
          )}
        </div>
      ))}

      {/* ── FINAL ── */}
      <div className="reveal" style={{ textAlign: 'center', padding: 'clamp(60px,10vw,100px) 20px 100px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(139,30,50,0.2) 0%, transparent 70%)' }} />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <span style={{ fontSize: 'clamp(40px,10vw,56px)', display: 'block', marginBottom: '24px', animation: 'heartbeat 2.4s ease-in-out infinite' }}>💖</span>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(28px,6vw,56px)', fontWeight: 300, fontStyle: 'italic', marginBottom: '16px' }}>
            Te quiero,<br /><span style={goldText}>mi amor</span>
          </h2>
          <p style={{ fontSize: 'clamp(11px,2vw,13px)', fontWeight: 200, color: 'rgba(255,255,255,0.3)', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '40px' }}>Ahora y siempre. Gracias por estos 3 meses, vamos por mas amor linda</p>
          <div style={{ width: '1px', height: '60px', background: 'linear-gradient(180deg, rgba(201,168,76,0.4), transparent)', margin: '0 auto 24px' }} />
          <p style={{ fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.4)' }}>✦ &nbsp; hecho con todo mi corazón &nbsp; ✦</p>
        </div>
      </div>

    </div>
  );
}

export default LandingAmor;