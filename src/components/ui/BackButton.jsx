import { useState } from 'react';

function BackButton({ onClick, style = {} }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'absolute',
        top: '24px',
        left: '24px',
        zIndex: 50,
        background: isHovered ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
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
        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
        ...style
      }}
    >
      <span>←</span> Volver
    </button>
  );
}

export default BackButton;
