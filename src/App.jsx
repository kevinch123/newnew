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

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [welcomeStep, setWelcomeStep] = useState('scratch'); // 'scratch' -> 'puzzle' -> 'done'

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  if (welcomeStep === 'scratch') {
    return (
      <ScratchGame
        onNext={() => setWelcomeStep('puzzle')}
        onComplete={() => setWelcomeStep('done')}
        onOpenLetter={() => {
          setWelcomeStep('done');
          setCurrentPage('letter');
        }}
      />
    );
  }

  if (welcomeStep === 'puzzle') {
    return (
      <PuzzleGame
        onComplete={() => setWelcomeStep('done')}
        onOpenLetter={() => {
          setWelcomeStep('done');
          setCurrentPage('letter');
        }}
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

      {/* Vienen desde Memories */}
      {currentPage === 'letter' && (
        <Letters onBack={() => handleNavigate('memories')} />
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
      {currentPage === 'puzzle' && (
        <PuzzleGame
          onComplete={() => handleNavigate('home')}
          onOpenLetter={() => handleNavigate('letter')}
        />
      )}
      {currentPage === 'scratch' && (
        <ScratchGame
          onNext={() => setCurrentPage('puzzle')}
          onComplete={() => setCurrentPage('home')}
          onOpenLetter={() => setCurrentPage('letter')}
        />
      )}
    </div>
  );
}

export default App;
