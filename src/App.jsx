/**
 * 📱 APP PRINCIPAL
 *
 * Maneja la navegación entre los capítulos iniciales y el menú principal.
 * Para activar/desactivar pantallas especiales, edita `src/config/appConfig.js`.
 */

import { useState } from 'react';
import { APP_CONFIG } from './config/appConfig';

// Layout y menús
import Home from './components/layout/Home';
import Journey from './components/layout/Journey';
import Memories from './components/layout/Memories';
import BackButton from './components/ui/BackButton';

// Dinámicas por mes y especiales
import ScratchGame from './components/chapters/ScratchGame';
import PuzzleGame from './components/chapters/PuzzleGame';
import MemoryGame from './components/chapters/MemoryGame';
import ConstellationGame from './components/chapters/ConstellationGame';
import YearRecap from './components/chapters/YearRecap';

// Secciones clásicas
import LandingAmor from './components/sections/LandingAmor';
import MusicPlayer from './components/sections/MusicPlayer';
import Letters from './components/sections/Letters';
import YellowFlowers from './components/sections/YellowFlowers';
import Photos from './components/sections/Photos';
import Reasons from './components/sections/Reasons';
import Months from './components/sections/Months';
import MovieQuotes from './components/sections/MovieQuotes';
import WelcomeLetter from './components/sections/WelcomeLetter';

const ENABLE_YEAR_RECAP = APP_CONFIG.features.enableYearRecap;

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

      {/* ── AGRUPADORES ── */}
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
