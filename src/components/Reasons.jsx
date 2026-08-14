import { useState, useEffect } from 'react';

const REASONS = [
  "Por la forma en que sonríes cuando me ves.",
  "Porque me haces sentir que todo es posible.",
  "Por tus abrazos que reinician mi mundo.",
  "Porque siempre sabes cómo hacerme reír, incluso en mis peores días.",
  "Por la luz que tienes en tus ojos.",
  "Porque me inspiras a ser una mejor persona cada día.",
  "Por la forma en que me escuchas y me entiendes.",
  "Porque a tu lado, el tiempo pasa volando.",
  "Por tu inteligencia y tu forma de ver la vida.",
  "Porque cada pequeño detalle tuyo me enamora más.",
  "Por la paz que siento cuando estoy contigo.",
  "Porque eres mi lugar seguro.",
  "Por tus mensajes de buenos días y buenas noches que alegran mi rutina.",
  "Porque amo tu voz y cómo suena mi nombre cuando lo dices o cuando me dices amor.",
  "Por las caritas tan hermosa y tiernas que haces.",
  "Porque eres hermosa, por dentro y por fuera.",
  "Por todas las aventuras que hemos vivido y las que faltan.",
  "Porque me aceptas tal y como soy.",
  "Por tu ternura y tu cariño incondicional.",
  "Simplemente porque eres tú, y no hay nadie más en el mundo como tú.",
  "Por siempre me apoyas a pesar de que a veces soy un poco serio.",
  "Porque me haces sentir amado de una manera única.",
  "Por la forma en que me miras cuando crees que no me doy cuenta.",
  "Porque siempre encuentras la manera de sorprenderme con tu bonita forma de ser.",
  "Por tu paciencia infinita conmigo.",
  "Porque eres mi mejor amiga y mi gran amor al mismo tiempo.",
  "Por los planes a futuro que construimos juntos.",
  "Porque me haces querer superar mis propios límites.",
  "Por tu sentido del humor que encaja perfecto con el mío.",
  "Porque incluso en el silencio, me siento conectado contigo.",
  "Por la forma en que me cuidas y te preocupas por mi.",
  "Porque tus besos son mi adicción favorita.",
  "Por cómo te emocionas con las cosas pequeñas.",
  "Porque me enseñaste el verdadero significado del amor.",
  "Por tu valentía para enfrentar los problemas.",
  "Porque siempre tienes una palabra de aliento cuando la necesito.",
  "Por la calidez de tus manos cuando entrelazas tus dedos con los míos.",
  "Porque me haces sentir que soy suficiente.",
  "Por tu creatividad y tu mente brillante.",
  "Porque cada día a tu lado es una nueva aventura.",
  "Por la forma en que te preocupas por mí cuando estoy enfermo.",
  "Porque eres la primera persona en la que pienso al despertar.",
  "Por tu honestidad y confianza que me das.",
  "Porque me haces sentir orgulloso de estar a tu lado.",
  "Por la magia que le pones a los momentos cotidianos.",
  "Porque eres mi confidente más leal.",
  "Por tu forma de ser tan única.",
  "Porque me encanta verte dormir tranquilamente.",
  "Por ser tan tierna y cariñosa conmigo.",
  "Porque eres el mejor regalo que me ha dado la vida.",
  "Por tus locuras que hacen mis días más divertidos.",
  "Porque me haces sentir como en casa, sin importar dónde estemos.",
  "Por tu empatía y tu gran corazón.",
  "Porque me encanta hacerte sonreír.",
  "Por la forma en que caminas tan hermosa.",
  "Porque eres mi mayor motivación.",
  "Por los secretos que solo nosotros compartimos.",
  "Porque me encanta cómo hueles.",
  "Por tu determinación para lograr tus metas.",
  "Porque me haces olvidar mis miedos.",
  "Por la forma en que me apoyas incondicionalmente.",
  "Porque eres la dueña de mis pensamientos.",
  "Por tu dulzura que derrite mi corazón.",
  "Porque me encanta despertar a tu lado.",
  "Por la forma en que me haces sentir especial.",
  "Porque eres mi compañera de vida perfecta.",
  "Por tu capacidad de ver lo bueno en todo.",
  "Porque me encanta pasar tiempo juntos.",
  "Por la forma en que me abrazas con tu calidez y amor.",
  "Porque eres mi sueño hecho realidad.",
  "Por tu fuerza interior que admiro tanto.",
  "Porque me encanta escuchar tus historias.",
  "Por la forma en que me haces reír casualemente.",
  "Porque eres mi refugio en medio de la tormenta.",
  "Por tu elegancia natural.",
  "Porque me encanta cómo te ves mimiendo.",
  "Por la forma en que me haces sentir vivo.",
  "Porque eres una de mis prioridades.",
  "Por tu capacidad de sorprenderme cada día.",
  "Porque me encanta planear viajes contigo.",
  "Por la forma en que me miras a los ojos.",
  "Porque eres mi persona favorita en todo el universo.",
  "Por tu lealtad inquebrantable.",
  "Porque me encanta cómo te preocupas por mi.",
  "Por la forma en que me haces sentir que soy el único.",
  "Porque eres mi complemento perfecto.",
  "Por tu sonrisa que es mi debilidad.",
  "Porque me encanta ver películas abrazados.",
  "Por la forma en que me haces olvidar el estrés.",
  "Porque eres la razón de mi felicidad.",
  "Por tu forma única de ver el mundo.",
  "Porque me encanta cómo te emocionas con tus canciones favoritas.",
  "Por la forma en que me haces sentir amado sin decir una palabra.",
  "Porque eres mi ángel terrenal.",
  "Por tu capacidad de hacerme ver el lado positivo de las cosas.",
  "Porque me encanta imaginar nuestro futuro juntos.",
  "Por la forma en que me haces sentir completo.",
  "Porque eres mi todo.",
  "Por tu amor incondicional que me llena el alma.",
  "Porque te elegiría a ti en esta y en mil vidas más."
];

function Reasons({ onBack }) {
  const [shuffledReasons, setShuffledReasons] = useState([]);
  const [currentReason, setCurrentReason] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showFinalLetter, setShowFinalLetter] = useState(false);

  // Mezclar las razones al inicio para que salgan en orden aleatorio pero sin repetir
  useEffect(() => {
    const shuffled = [...REASONS].sort(() => Math.random() - 0.5);
    setShuffledReasons(shuffled);
  }, []);

  const handleReveal = () => {
    if (isAnimating || showFinalLetter) return;
    
    setIsAnimating(true);
    
    setTimeout(() => {
      if (clickCount >= REASONS.length - 1) {
        // Si ya se mostraron todas, mostrar la carta final
        setShowFinalLetter(true);
      } else {
        // Mostrar la siguiente razón de la lista mezclada
        setCurrentReason(shuffledReasons[clickCount]);
        setClickCount(prev => prev + 1);
      }
      setIsAnimating(false);
    }, 400);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#1a0a0f',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      overflow: 'hidden',
    }}>
      {/* Botón de volver */}
      <button
        onClick={onBack}
        style={{
          position: 'absolute',
          top: '24px',
          left: '24px',
          zIndex: 50,
          background: 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.2)',
          color: '#fff',
          padding: '8px 16px',
          borderRadius: '999px',
          cursor: 'pointer',
          backdropFilter: 'blur(10px)',
          fontFamily: "'Jost', sans-serif",
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
      >
        <span>←</span> Volver
      </button>

      {/* Fondos decorativos */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(circle at 50% 50%, #5c1a2a44 0%, transparent 60%),
          radial-gradient(circle at 80% 20%, #c9a84c11 0%, transparent 40%)
        `,
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative',
        zIndex: 10,
        textAlign: 'center',
        maxWidth: '600px',
        width: '100%',
      }}>
        
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          color: '#c9a84c',
          fontSize: 'clamp(24px, 5vw, 36px)',
          fontWeight: 300,
          fontStyle: 'italic',
          marginBottom: '40px',
          textShadow: '0 2px 10px rgba(201,168,76,0.3)'
        }}>
          Razones por las que te amo
        </h2>

        {showFinalLetter ? (
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(201,168,76,0.3)',
            borderRadius: '16px',
            padding: '40px 30px',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
            animation: 'fadeUp 1s ease forwards',
          }}>
            <h3 style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: '#c9a84c',
              fontSize: '28px',
              fontStyle: 'italic',
              marginBottom: '20px',
            }}>
              Para mi amor...
            </h3>
            <p style={{
              fontFamily: "'Jost', sans-serif",
              color: '#fff',
              fontSize: '16px',
              lineHeight: 1.8,
              fontWeight: 300,
              whiteSpace: 'pre-line', // Permite saltos de línea con \n
              textAlign: 'left',
            }}>
              Quiero decirte que tienes todo mi corazón y te amo de verdad. Eres esa persona la cual me hace feliz con solo mirarla. Eres la princesa de mi corazón y quiero que siempre recuerdes que te amo y siempre estaré para ti.
              
              Sé que es una etapa en la cual sientes mucha presión por todo lo de la vida, pero sé que puedes y podrás con todo. Solo confía en ti, yo confío en ti y sé que podrás con todo en esta vida. 
              
              Yo estaré para ayudarte en cualquier momento y no te dejaré sola, no lo olvides.
              
              Te amo con todo mi corazón. ¡Te amo!
            </p>
          </div>
        ) : (
          <>
            {/* Contenedor interactivo (Corazón) */}
            <div 
              onClick={handleReveal}
              style={{
                cursor: 'pointer',
                margin: '0 auto 40px',
                width: '120px',
                height: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(192,56,85,0.2) 0%, transparent 70%)',
                boxShadow: '0 0 30px rgba(192,56,85,0.3)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                animation: currentReason ? 'none' : 'heartbeat 2s infinite',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1)';
                e.currentTarget.style.boxShadow = '0 0 50px rgba(192,56,85,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(192,56,85,0.3)';
              }}
            >
              <span style={{ 
                fontSize: '60px', 
                filter: 'drop-shadow(0 0 15px rgba(192,56,85,0.8))',
                transform: isAnimating ? 'scale(0.8)' : 'scale(1)',
                transition: 'transform 0.2s ease'
              }}>
                ❤️
              </span>
            </div>

            <p style={{
              fontFamily: "'Jost', sans-serif",
              color: 'rgba(255,255,255,0.5)',
              fontSize: '14px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '30px',
              opacity: currentReason ? 0 : 1,
              transition: 'opacity 0.5s ease',
            }}>
              Toca el corazón
            </p>

            {/* Contenedor de la razón */}
            <div style={{
              minHeight: '120px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 20px',
            }}>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: '#fff',
                fontSize: 'clamp(20px, 4vw, 28px)',
                lineHeight: 1.4,
                opacity: isAnimating ? 0 : (currentReason ? 1 : 0),
                transform: isAnimating ? 'translateY(20px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                textShadow: '0 2px 10px rgba(0,0,0,0.5)'
              }}>
                {currentReason && `"${currentReason}"`}
              </p>
            </div>

            {/* Contador sutil */}
            {clickCount > 0 && (
              <p style={{
                fontFamily: "'Jost', sans-serif",
                color: 'rgba(201,168,76,0.6)',
                fontSize: '12px',
                marginTop: '40px',
                letterSpacing: '1px',
                opacity: isAnimating ? 0 : 1,
                transition: 'opacity 0.3s ease'
              }}>
                Razón #{clickCount} de {REASONS.length}
              </p>
            )}
          </>
        )}

      </div>
    </div>
  );
}

export default Reasons;
