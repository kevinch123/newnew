/**
 * 📱 APP PRINCIPAL
 * 
 * Este es el componente raíz de la aplicación.
 * Maneja la navegación entre diferentes pantallas.
 */

import { useState } from 'react';
import Home from './components/Home';
import LandingAmor from './components/LandingAmor';
import MusicPlayer from './components/MusicPlayer';
import Letters from './components/Letters';
import YellowFlowers from './components/YellowFlowers';
import Photos from './components/Photos';
import Reasons from './components/Reasons';
import BackButton from './components/ui/BackButton';

// Nuevos componentes agrupadores
import Journey from './components/Journey';
import Memories from './components/Memories';
import Months from './components/Months';
import MovieQuotes from './components/MovieQuotes';
import WelcomeLetter from './components/WelcomeLetter';
import ScratchGame from './components/ScratchGame';
import PuzzleGame from './components/PuzzleGame';
import MemoryGame from './components/MemoryGame';
import ConstellationGame from './components/ConstellationGame';
import YearRecap from './components/YearRecap';

const ENABLE_YEAR_RECAP = false; // Cambiar a true para activar el Especial Fin de Año 2026 -> 2027

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [welcomeStep, setWelcomeStep] = useState('scratch'); // 'scratch' -> 'puzzle' -> 'memory' -> 'constellation' -> ('recap') -> 'done'
  const [letterBackTarget, setLetterBackTarget] = useState('memories');

  const handleNavigate = (page) => {
    if (page === 'letter') {
      setLetterBackTarget('memories');
    }
    setCurrentPage(page);
  };

  const openLetterFrom = (fromPage) => {
    setLetterBackTarget(fromPage);
    setWelcomeStep('done');
    setCurrentPage('letter');
  };

  if (welcomeStep === 'scratch') {
    return (
      <ScratchGame
        onNext={() => setWelcomeStep('puzzle')}
        onComplete={() => setWelcomeStep('done')}
      />
    );
  }

  if (welcomeStep === 'puzzle') {
    return (
      <PuzzleGame
        onNext={() => setWelcomeStep('memory')}
        onComplete={() => setWelcomeStep('done')}
        onOpenLetter={() => openLetterFrom('home')}
        nextLabel="Siguiente capítulo: Mes 8 🃏 →"
      />
    );
  }

  if (welcomeStep === 'memory') {
    return (
      <MemoryGame
        onNext={() => setWelcomeStep('constellation')}
        onComplete={() => setWelcomeStep('done')}
        nextLabel="Siguiente capítulo: Mes 9 ✨ →"
      />
    );
  }

  if (welcomeStep === 'constellation') {
    return (
      <ConstellationGame
        onNext={ENABLE_YEAR_RECAP ? () => setWelcomeStep('recap') : undefined}
        onComplete={() => setWelcomeStep('done')}
        nextLabel={ENABLE_YEAR_RECAP ? 'Ver Especial Fin de Año 🎆 →' : undefined}
      />
    );
  }

  if (ENABLE_YEAR_RECAP && welcomeStep === 'recap') {
    return (
      <YearRecap
        onComplete={() => setWelcomeStep('done')}
      />
    );
  }

  return (
    <div className="app-container">
      {/* ── MENÚ PRINCIPAL ── */}
      {currentPage === 'home' && (
        <Home onNavigate={handleNavigate} />
      )}

      {/* ── AGRUPADORES NUEVOS ── */}
      {currentPage === 'journey' && (
        <Journey onNavigate={handleNavigate} onBack={() => handleNavigate('home')} />
      )}
      {currentPage === 'memories' && (
        <Memories onNavigate={handleNavigate} onBack={() => handleNavigate('home')} />
      )}
      {currentPage === 'months' && (
        <Months onBack={() => handleNavigate('home')} onNavigate={handleNavigate} />
      )}

      {/* ── PANTALLAS INDIVIDUALES ── */}
      {currentPage === 'music' && (
        <div className="relative">
          <BackButton onClick={() => handleNavigate('home')} style={{ position: 'fixed', top: '20px', left: '20px', zIndex: 50 }} />
          <MusicPlayer />
        </div>
      )}

      {/* Vienen desde Memories (o accesos directos) */}
      {currentPage === 'letter' && (
        <Letters onBack={() => handleNavigate(letterBackTarget)} />
      )}
      {currentPage === 'photos' && (
        <Photos onBack={() => handleNavigate('memories')} />
      )}

      {/* Vienen desde Journey */}
      {currentPage === 'landing' && (
        <LandingAmor onBack={() => handleNavigate('journey')} />
      )}
      {currentPage === 'reasons' && (
        <Reasons onBack={() => handleNavigate('journey')} />
      )}
      {currentPage === 'flowers' && (
        <YellowFlowers onBack={() => handleNavigate('journey')} />
      )}
      {currentPage === 'quotes' && (
        <MovieQuotes onBack={() => handleNavigate('journey')} />
      )}
      {currentPage === 'welcome' && (
        <WelcomeLetter onComplete={() => handleNavigate('home')} />
      )}

      {/* Dinámicas mensuales y Fin de Año (accesibles desde Months) */}
      {currentPage === 'puzzle' && (
        <PuzzleGame
          onComplete={() => handleNavigate('months')}
          onOpenLetter={() => openLetterFrom('months')}
        />
      )}
      {currentPage === 'scratch' && (
        <ScratchGame
          onNext={() => setCurrentPage('puzzle')}
          onComplete={() => setCurrentPage('months')}
        />
      )}
      {currentPage === 'memory' && (
        <MemoryGame
          onBack={() => handleNavigate('months')}
          onComplete={() => handleNavigate('months')}
        />
      )}
      {currentPage === 'constellation' && (
        <ConstellationGame
          onBack={() => handleNavigate('months')}
          onComplete={() => handleNavigate('months')}
        />
      )}
      {ENABLE_YEAR_RECAP && currentPage === 'recap' && (
        <YearRecap
          onBack={() => handleNavigate('months')}
          onComplete={() => handleNavigate('months')}
        />
      )}
    </div>
  );
}

export default App;
