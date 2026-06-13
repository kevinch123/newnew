import { useState, useEffect, useRef } from 'react';
import LetterDisplay from './LetterDisplay';

function Letters({ onBack }) {
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const particlesRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);

    // Inyectar fuentes si no están (por si entra directo aquí)
    if (!document.getElementById('romantic-fonts')) {
      const link = document.createElement('link');
      link.id = 'romantic-fonts';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap';
      document.head.appendChild(link);
    }

    // Partículas doradas
    if (particlesRef.current) {
      for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        const sz = 1 + Math.random() * 2;
        p.style.cssText = `
          position:absolute;border-radius:50%;background:#c9a84c;opacity:0;
          width:${sz}px;height:${sz}px;
          left:${Math.random()*100}%;bottom:${Math.random()*40}%;
          --dur:${(4+Math.random()*5).toFixed(1)}s;
          --delay:${(Math.random()*6).toFixed(1)}s;
          --drift:${((Math.random()-0.5)*50).toFixed(0)}px;
          animation:rise var(--dur) var(--delay) infinite ease-in;
        `;
        particlesRef.current.appendChild(p);
      }
    }
  }, []);

  const letters = [
    {
      id: 1,
      title: "Para esa nena linda",
      date: "----",
      preview: "He vivido muchas cosas, pero contigo han sido de las mejores...",
      content: `He vivido muchas cosas, pero contigo han sido de las mejores.
            Sin darme cuenta, te fuiste volviendo alguien muy especial para mí.

            Me gusta pensar en todo lo que podemos vivir juntos, en los momentos simples que terminan siendo los más bonitos.
            Eres de esas personas que se quedan en la mente durante el día y sacan sonrisas sin razón.

            A veces todo puede ser un poco confuso, pero contigo todo se siente más tranquilo, más claro.
            Y aunque no siempre sepa cómo explicarlo, sé que me gusta estar contigo y compartir lo que soy..`,
      icon: "🌹",
      accent: 'rgba(192,56,85,0.6)',
      accentSoft: 'rgba(192,56,85,0.12)',
    },
    {
      id: 2,
      title: "Días y más días",
      date: "----",
      preview: "Pasa el tiempo demasiado rápido cuando estoy contigo...",
      content: `Pasa el tiempo demasiado rápido cuando estoy contigo.
            Lo disfruto mucho, pero siempre siento que hace falta un poco más.

            No entiendo cómo unas cuantas horas se vuelven tan poco a tu lado.
            Cada momento contigo se pasa volando, como si el tiempo no quisiera quedarse.

            Me gusta perderme en esos ratos, hablar, reír, simplemente verte y compartir.
            Son cosas simples, pero se sienten diferentes cuando estoy contigo.

            Ojalá podamos seguir sumando muchos momentos así,
            sin pensar tanto en el tiempo, solo dejándolo pasar…
            mientras lo único que hacemos es disfrutar y ser felices.`,
      icon: "✨",
      accent: 'rgba(123,94,167,0.6)',
      accentSoft: 'rgba(123,94,167,0.12)',
    },
    {
      id: 3,
      title: "Simplemente Gracias",
      date: "Hoy",
      preview: "A veces no te digo todo lo que siento por ti...",
      content: `A veces no te digo todo lo que siento por ti, y por eso te escribo esto hoy. Simplemente para recordarte que eres increíble, inteligente, hermosa y capaz de lograr todo lo que te propongas.

            Nunca dudes de ti misma, porque yo veo en ti una luz maravillosa. Estoy muy orgulloso de la persona que eres y de todo lo que estás logrando.

            Gracias por existir y por hacerme tan feliz.`,
      icon: "💖",
      accent: 'rgba(201,168,76,0.6)',
      accentSoft: 'rgba(201,168,76,0.12)',
    },
    {
      id: 4,
      title: "Te Quiero Mucho",
      date: "Hoy",
      preview: "Amor, no sé si te canses de escucharlo una y mil veces...",
      content: `Amor, no sé si te canses de escucharlo una y mil veces. Y no me molesta repetirlo una y mil veces: eres lo mejor de mi vida. Te quiero mucho, gracias por estar y por ser una persona muy linda.

            Fue algo tan inusual y bonito que aún no sé cómo explicarlo. De la nada pasó, y hoy estamos aquí. Siento una felicidad inefable y espero que no sea efímera.

            Quiero recordarte lo feliz que me haces y lo mucho que me ayudas cuando me abrazas y simplemente somos tú y yo. Me haces perderme en una tranquilidad absoluta de la cual no quiero salir. Cuando me besas, sentir tus labios con los míos creando una conexión tan bonita que simplemente quiero cuidar; sentir tu piel con la mía y sentirme arropado por un calor que no quiero que desaparezca.

            Simplemente te quiero, te quiero, y te lo diría una y mil veces. Lo gritaría para que sepan lo feliz que me haces. Simplemente, gracias.`,
      icon: "❤️",
      accent: 'rgba(192,56,85,0.6)',
      accentSoft: 'rgba(192,56,85,0.12)',
    },
    {
      id: 5,
      title: "La Luz de Mis Ojos",
      date: "Hoy",
      preview: "Quiero que sepas que me enamoré de tu esencia...",
      content: `Quiero que sepas que me enamoré de tu esencia, de esa forma tan tuya de ser que llamó mi atención desde el principio. Te sentí tan diferente a lo común, y aunque había cosas que no me convencian, dentro de mí empezó a crecer un sentimiento hacia ti, algo que no quería volver a sentir… pero de la nada apareció.

            Me enamoré de tu bonita forma de ser, y cada día me enamoras más. Conocerte fue como un premio sorpresa; ya no tenía fe en muchas cosas, pero llegaste tú y me sorprendiste de una manera muy bonita.

            No me cansaría de verte sonreír, de mirar esos ojitos hermosos que me hipnotizan y me hacen sentir en paz. Quiero pasar mucho tiempo contigo, y espero que ese tiempo esté lleno de tranquilidad, cariño y momentos bonitos. Que al final solo seamos tú y yo contra el mundo, encontrándonos siempre el uno al otro sin importar lo que pase.

            Simplemente gracias por llegar a mi vida de la manera en que lo hiciste.`,
      icon: "🌟",
      accent: 'rgba(201,168,76,0.6)',
      accentSoft: 'rgba(201,168,76,0.12)',
    },
  ];

  const goldText = {
    background: 'linear-gradient(135deg, #c9a84c, #f5e09a 45%, #c9a84c)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0608',
      fontFamily: "'Jost', sans-serif",
      color: '#fff',
      position: 'relative',
      overflowX: 'hidden',
    }}>

      {/* Fondo con gradientes */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 70% 50% at 20% 10%, rgba(92,26,42,0.3) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 80% 80%, rgba(60,20,35,0.25) 0%, transparent 55%)
        `,
      }} />

      {/* Línea dorada superior */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: '1px', zIndex: 10,
        background: 'linear-gradient(90deg, transparent, #c9a84c 30%, #f0d080 50%, #c9a84c 70%, transparent)',
      }} />

      {/* Partículas */}
      <div ref={particlesRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }} />

      {/* Contenido */}
      <div style={{
        position: 'relative', zIndex: 2,
        maxWidth: '1000px', margin: '0 auto',
        padding: '60px 20px 80px',
      }}>

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: '56px',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
          transition: 'all 0.7s ease',
        }}>
          {/* Botón volver */}
          <button
            onClick={onBack}
            style={{
              background: 'rgba(15,6,8,0.75)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(201,168,76,0.3)',
              color: 'rgba(201,168,76,0.8)',
              borderRadius: '20px',
              padding: '6px 16px',
              fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '6px',
              flexShrink: 0,
            }}
          >
            ← Volver
          </button>

          {/* Título */}
          <div style={{ textAlign: 'center', flex: 1 }}>
            <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.5)', marginBottom: '6px' }}>
              ✦ &nbsp; escritas para ti &nbsp; ✦
            </p>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(24px, 5vw, 38px)',
              fontWeight: 300, fontStyle: 'italic',
              ...goldText,
              margin: 0,
            }}>
              Mis Cartas para Ti
            </h1>
          </div>

          {/* Espaciador */}
          <div style={{ width: '80px', flexShrink: 0 }} />
        </div>

        {/* Grid de cartas */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px',
        }}>
          {letters.map((letter, index) => (
            <LetterCard
              key={letter.id}
              letter={letter}
              index={index}
              isVisible={isVisible}
              onClick={() => setSelectedLetter(letter)}
            />
          ))}

          {/* Placeholder próximamente */}
          <div
            style={{
              borderRadius: '12px',
              border: '1px dashed rgba(201,168,76,0.2)',
              background: 'rgba(201,168,76,0.03)',
              minHeight: '200px',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: '10px',
              opacity: isVisible ? 0.5 : 0,
              transition: `opacity 0.7s ${letters.length * 80}ms ease`,
            }}
          >
            <span style={{ fontSize: '28px' }}>🔒</span>
            <p style={{ fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.4)' }}>
              Próximamente
            </p>
          </div>
        </div>
      </div>

      {/* Modal de lectura */}
      {selectedLetter && (
        <LetterDisplay
          letter={selectedLetter}
          onClose={() => setSelectedLetter(null)}
        />
      )}
    </div>
  );
}

// ── SUBCOMPONENTE: LetterCard ─────────────────────────────────
function LetterCard({ letter, index, isVisible, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: '12px',
        border: `1px solid ${hovered ? letter.accent : 'rgba(201,168,76,0.15)'}`,
        background: hovered ? letter.accentSoft : 'rgba(255,255,255,0.03)',
        padding: '28px 24px',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transform: isVisible
          ? hovered ? 'translateY(-4px)' : 'translateY(0)'
          : 'translateY(24px)',
        opacity: isVisible ? 1 : 0,
        transition: `transform 0.3s ease, opacity 0.6s ${index * 80}ms ease, border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease`,
        boxShadow: hovered ? `0 8px 32px ${letter.accentSoft}` : '0 0 0 transparent',
        minHeight: '200px',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      }}
    >
      {/* Glow de fondo al hover */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse at 50% 100%, ${letter.accentSoft} 0%, transparent 70%)`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s ease',
        pointerEvents: 'none',
      }} />

      {/* Header: icono + fecha */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', position: 'relative', zIndex: 1 }}>
        <span style={{
          fontSize: '32px',
          filter: `drop-shadow(0 0 8px ${letter.accent})`,
          transform: hovered ? 'scale(1.1)' : 'scale(1)',
          transition: 'transform 0.3s ease',
          display: 'block',
        }}>
          {letter.icon}
        </span>
        <span style={{
          fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase',
          color: 'rgba(201,168,76,0.5)',
          fontFamily: "'Jost', sans-serif", fontWeight: 200,
        }}>
          {letter.date}
        </span>
      </div>

      {/* Texto */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h3 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(18px, 3vw, 22px)',
          fontWeight: 400, fontStyle: 'italic',
          color: '#fff',
          marginBottom: '10px',
          lineHeight: 1.2,
        }}>
          {letter.title}
        </h3>
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '13px', fontWeight: 200,
          color: 'rgba(255,255,255,0.4)',
          lineHeight: 1.6,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {letter.preview}
        </p>
      </div>

      {/* Leer carta */}
      <div style={{
        marginTop: '20px', position: 'relative', zIndex: 1,
        display: 'flex', alignItems: 'center', gap: '6px',
        opacity: hovered ? 1 : 0,
        transform: hovered ? 'translateY(0)' : 'translateY(6px)',
        transition: 'all 0.25s ease',
        fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase',
        color: 'rgba(201,168,76,0.7)',
      }}>
        <span>Leer carta</span>
        <span>→</span>
      </div>
    </div>
  );
}

export default Letters;