import { useState, useEffect } from 'react';
import BackButton from '../ui/BackButton';
import { VIDEOS } from '../../data/media';

const VIDEO_ITEMS = [
  { id: 'v1', src: VIDEOS.recuerdo01, title: 'Recuerdo 1', subtitle: 'Un momento especial' },
  { id: 'v2', src: VIDEOS.recuerdo02, title: 'Recuerdo 2', subtitle: 'Risas contigo' },
  { id: 'v3', src: VIDEOS.recuerdo03, title: 'Recuerdo 3', subtitle: 'Siempre juntos' },
  { id: 'v4', src: VIDEOS.recuerdo04, title: 'Recuerdo 4', subtitle: 'Pequeños instantes' },
  { id: 'v5', src: VIDEOS.recuerdo05, title: 'Recuerdo 5', subtitle: 'Para recordar siempre' },
  { id: 'v6', src: VIDEOS.recapClipCorto, title: 'Clip especial', subtitle: 'Un segundo contigo' },
  { id: 'v7', src: VIDEOS.recapClipDestacado, title: 'Momento destacado', subtitle: 'Nuestro 2026 en movimiento' },
];

export default function Videos({ onBack }) {
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    if (!selectedVideo) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedVideo]);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0608',
      position: 'relative',
      overflowX: 'hidden',
      padding: '80px 20px 64px',
      fontFamily: "'Jost', sans-serif",
      color: '#fff',
    }}>
      {/* Fondo */}
      <div style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 70% 50% at 20% 10%, rgba(92,26,42,0.32) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 80% 85%, rgba(60,20,35,0.28) 0%, transparent 60%)
        `,
      }} />

      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        zIndex: 20,
        background: 'linear-gradient(90deg, transparent, #c9a84c 30%, #f0d080 50%, #c9a84c 70%, transparent)',
      }} />

      <BackButton onClick={onBack} style={{ position: 'fixed', top: '16px', left: '16px', zIndex: 50 }} />

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px', position: 'relative', zIndex: 2 }}>
        <p style={{ color: 'rgba(201,168,76,0.65)', fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase', margin: '0 0 10px' }}>
          ✦ &nbsp; {VIDEO_ITEMS.length} videos guardados &nbsp; ✦
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(30px, 6vw, 46px)',
          fontWeight: 300,
          fontStyle: 'italic',
          background: 'linear-gradient(135deg, #c9a84c, #f5e09a 45%, #c9a84c)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          margin: 0,
        }}>
          Nuestros Videos 🎬
        </h1>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', marginTop: '10px' }}>
          Toca cualquiera para verlo con audio y en pantalla grande.
        </p>
      </div>

      {/* Grid de videos */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '980px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '22px',
      }}>
        {VIDEO_ITEMS.map((video) => (
          <button
            key={video.id}
            onClick={() => setSelectedVideo(video)}
            style={{
              textAlign: 'left',
              padding: 0,
              borderRadius: '18px',
              overflow: 'hidden',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(201,168,76,0.22)',
              cursor: 'pointer',
              color: '#fff',
              transition: 'transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
            }}
          >
            <div style={{ position: 'relative', aspectRatio: '9 / 12', background: '#17080d' }}>
              <video
                src={`${video.src}#t=0.5`}
                muted
                playsInline
                preload="metadata"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(15,6,8,0.85) 0%, transparent 45%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  background: 'rgba(15,6,8,0.7)',
                  border: '1.5px solid #f5e09a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  color: '#f5e09a',
                  paddingLeft: '3px',
                }}>
                  ▶
                </div>
              </div>
            </div>
            <div style={{ padding: '14px 16px' }}>
              <p style={{ margin: '0 0 3px', fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', color: '#f5e09a' }}>
                {video.title}
              </p>
              <p style={{ margin: 0, fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
                {video.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Modal reproductor */}
      {selectedVideo && (
        <div
          onClick={() => setSelectedVideo(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(6,2,6,0.94)',
            backdropFilter: 'blur(10px)',
            zIndex: 80,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <button
            onClick={() => setSelectedVideo(null)}
            aria-label="Cerrar video"
            style={{
              position: 'fixed',
              top: '18px',
              right: '18px',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              border: '1px solid rgba(201,168,76,0.45)',
              background: 'rgba(15,6,8,0.8)',
              color: '#f5e09a',
              fontSize: '18px',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>

          <video
            src={selectedVideo.src}
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 'min(92vw, 480px)',
              maxHeight: '76vh',
              borderRadius: '14px',
              border: '1.5px solid rgba(245,224,154,0.5)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.85)',
              background: '#000',
            }}
          />

          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '22px', color: '#f5e09a', margin: '14px 0 0' }}>
            {selectedVideo.title} · {selectedVideo.subtitle}
          </p>
        </div>
      )}
    </div>
  );
}
