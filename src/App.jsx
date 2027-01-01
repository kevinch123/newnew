/**
 * 📱 APP PRINCIPAL
 *
 * Maneja la navegación entre los capítulos iniciales y el menú principal.
 * Incluye soporte para botón "Atrás" del navegador/celular y memoria de onboarding.
 * Para activar/desactivar pantallas especiales, edita `src/config/appConfig.js`.
 */

import { useState, useEffect, useCallback } from 'react';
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
import Videos from './components/sections/Videos';
import Reasons from './components/sections/Reasons';
import Months from './components/sections/Months';
import MovieQuotes from './components/sections/MovieQuotes';
import WelcomeLetter from './components/sections/WelcomeLetter';

const ENABLE_YEAR_RECAP = APP_CONFIG.features.enableYearRecap;
const ALWAYS_SHOW_ENTRY_RECAP = APP_CONFIG.features.alwaysShowEntryRecap;
const STORAGE_KEY = APP_CONFIG.onboardingStorageKey;

function readSeenOnboarding() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function saveSeenOnboarding() {
  try {
    window.localStorage.setItem(STORAGE_KEY, 'true');
  } catch {
    // Ignorar si el navegador bloquea localStorage (modo privado estricto)
  }
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  // Si alwaysShowEntryRecap está activo, siempre abre con el Especial Fin de Año
  const [welcomeStep, setWelcomeStep] = useState(() => {
    if (ENABLE_YEAR_RECAP && ALWAYS_SHOW_ENTRY_RECAP) return 'recap';
    if (readSeenOnboarding()) return 'done';
    return ENABLE_YEAR_RECAP ? 'recap' : 'scratch';
  });
  const [letterBackTarget, setLetterBackTarget] = useState('memories');
  const [chapterBackTarget, setChapterBackTarget] = useState('months');

  const finishOnboarding = useCallback((nextPage = 'home') => {
    saveSeenOnboarding();
    setWelcomeStep('done');
    setCurrentPage(nextPage);
    try {
      window.history.replaceState({ page: nextPage }, '', `#${nextPage}`);
    } catch {
      // Ignorar si history API no está disponible
    }
  }, []);

  const handleNavigate = useCallback((page, options = {}) => {
    if (page === 'letter' && !options.keepLetterBack) {
      setLetterBackTarget('memories');
    }
    if (options.fromPage) {
      setChapterBackTarget(options.fromPage);
    }
    setCurrentPage(page);
    if (!options.fromPopState) {
      try {
        window.history.pushState({ page }, '', `#${page}`);
      } catch {
        // Ignorar si history API no está disponible
      }
    }
  }, []);

  const openLetterFrom = useCallback((fromPage) => {
    setLetterBackTarget(fromPage);
    finishOnboarding('letter');
  }, [finishOnboarding]);

  const replayOnboarding = useCallback(() => {
    setWelcomeStep('scratch');
  }, []);

  // Soporte del botón / gesto "Atrás" en celular y navegador
  useEffect(() => {
    if (welcomeStep !== 'done') return undefined;
    try {
      if (!window.history.state?.page) {
        window.history.replaceState({ page: currentPage }, '', `#${currentPage}`);
      }
    } catch {
      // Ignorar
    }

    const onPopState = (e) => {
      const targetPage = e.state?.page || 'home';
      handleNavigate(targetPage, { fromPopState: true, keepLetterBack: true });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [welcomeStep, currentPage, handleNavigate]);

  if (welcomeStep === 'scratch') {
    return (
      <ScratchGame
        onNext={() => setWelcomeStep('puzzle')}
        onComplete={() => finishOnboarding('home')}
      />
    );
  }

  if (welcomeStep === 'puzzle') {
    return (
      <PuzzleGame
        onNext={() => setWelcomeStep('memory')}
        onComplete={() => finishOnboarding('home')}
        onOpenLetter={() => openLetterFrom('home')}
        nextLabel="Siguiente capítulo: Mes 8 🃏 →"
      />
    );
  }

  if (welcomeStep === 'memory') {
    return (
      <MemoryGame
        onNext={() => setWelcomeStep('constellation')}
        onComplete={() => finishOnboarding('home')}
        nextLabel="Siguiente capítulo: Mes 9 ✨ →"
      />
    );
  }

  if (welcomeStep === 'constellation') {
    return (
      <ConstellationGame
        onNext={ENABLE_YEAR_RECAP ? () => setWelcomeStep('recap') : undefined}
        onComplete={() => finishOnboarding('home')}
        nextLabel={ENABLE_YEAR_RECAP ? 'Ver Especial Fin de Año 🎆 →' : undefined}
      />
    );
  }

  if (ENABLE_YEAR_RECAP && welcomeStep === 'recap') {
    return (
      <YearRecap
        onComplete={() => finishOnboarding('home')}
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
        <Journey
          onNavigate={(page) => handleNavigate(page, { fromPage: 'journey' })}
          onBack={() => handleNavigate('home')}
        />
      )}
      {currentPage === 'memories' && (
        <Memories onNavigate={handleNavigate} onBack={() => handleNavigate('home')} />
      )}
      {currentPage === 'months' && (
        <Months
          onBack={() => handleNavigate('home')}
          onNavigate={(page) => handleNavigate(page, { fromPage: 'months' })}
          onReplayTour={replayOnboarding}
        />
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
        <Letters onBack={() => handleNavigate(letterBackTarget, { keepLetterBack: true })} />
      )}
      {currentPage === 'photos' && (
        <Photos onBack={() => handleNavigate('memories')} />
      )}
      {currentPage === 'videos' && (
        <Videos onBack={() => handleNavigate('memories')} />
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
        <WelcomeLetter
          onBack={() => handleNavigate(chapterBackTarget)}
          onComplete={() => handleNavigate(chapterBackTarget)}
        />
      )}

      {/* Dinámicas mensuales y Fin de Año (accesibles desde Months y Journey) */}
      {currentPage === 'puzzle' && (
        <PuzzleGame
          onComplete={() => handleNavigate(chapterBackTarget)}
          onOpenLetter={() => openLetterFrom(chapterBackTarget)}
        />
      )}
      {currentPage === 'scratch' && (
        <ScratchGame
          onNext={() => handleNavigate('puzzle')}
          onComplete={() => handleNavigate(chapterBackTarget)}
        />
      )}
      {currentPage === 'memory' && (
        <MemoryGame
          onBack={() => handleNavigate(chapterBackTarget)}
          onComplete={() => handleNavigate(chapterBackTarget)}
        />
      )}
      {currentPage === 'constellation' && (
        <ConstellationGame
          onBack={() => handleNavigate(chapterBackTarget)}
          onComplete={() => handleNavigate(chapterBackTarget)}
        />
      )}
      {ENABLE_YEAR_RECAP && currentPage === 'recap' && (
        <YearRecap
          onBack={() => handleNavigate(chapterBackTarget)}
          onComplete={() => handleNavigate(chapterBackTarget)}
        />
      )}
    </div>
  );
}

export default App;
