import React, { useEffect, useRef } from 'react';
import { VideoBackground } from './components/VideoBackground';
import { MatrixText } from './components/MatrixText';
import { EntryScreen } from './components/EntryScreen';

function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const [showEntry, setShowEntry] = React.useState(true);
  const [isTransitioning, setIsTransitioning] = React.useState(false);

  useEffect(() => {
    // Activation immédiate du son
    const enableAudio = async () => {
      try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContext) {
          const audioContext = new AudioContext();
          if (audioContext.state === 'suspended') {
            await audioContext.resume();
          }
        }
        
        // Simulation d'interaction pour débloquer l'autoplay avec son
        const event = new MouseEvent('click', {
          view: window,
          bubbles: true,
          cancelable: true,
        });
        document.body.dispatchEvent(event);
        
      } catch (error) {
        console.log('Audio setup:', error);
      }
    };

    enableAudio();
    const timeoutId = setTimeout(enableAudio, 100);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  const handleEnter = () => {
    setIsTransitioning(true);
    // Transition Matrix stylée
    setTimeout(() => {
      setShowEntry(false);
      setIsTransitioning(false);
    }, 1200);
  };

  // Votre vidéo personnalisée
  const videoUrl = "/TikDownloader.io_7294631664083275013_hd.mp4";

  if (showEntry) {
    return (
      <>
        <EntryScreen onEnter={handleEnter} />
        {/* Transition overlay Matrix */}
        <div className={`
          fixed inset-0 z-40 pointer-events-none
          transition-all duration-1200 ease-out
          ${isTransitioning 
            ? 'bg-gradient-to-b from-green-400/20 via-black to-green-400/20 opacity-0 scale-110' 
            : 'bg-black opacity-100 scale-100'}
        `} />
      </>
    );
  }

  return (
    <div 
      ref={appRef}
      className={`
        min-h-screen bg-black overflow-hidden relative antialiased professional-shadow gpu-accelerated
        transition-all duration-1200 ease-out
        ${isTransitioning ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'}
      `}
    >
      <VideoBackground videoUrl={videoUrl} />
      
      {/* Overlay professionnel pour améliorer le contraste */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/40 pointer-events-none z-5 gpu-accelerated" />
      
      {/* Grille Matrix subtile */}
      <div className="absolute inset-0 matrix-grid opacity-20 pointer-events-none z-5 gpu-accelerated" />
      
      {/* Particules Matrix flottantes */}
      <div className="matrix-particles z-5">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="matrix-particle animate-matrix-rain"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          >
            {['0', '1', 'X', '#', '@', '$', '%', '&'][Math.floor(Math.random() * 8)]}
          </div>
        ))}
      </div>
      
      {/* Effet de scan horizontal périodique */}
      <div className="absolute inset-0 scan-line-effect pointer-events-none z-6 gpu-accelerated" />
      
      <div className="absolute inset-0 flex items-center justify-center z-10 p-4 gpu-accelerated">
        <MatrixText />
      </div>
      
      {/* Texte Arasaka en bas à droite */}
      <div className="absolute bottom-8 right-8 select-none z-20">
        <div className="relative will-change-transform animate-hologram-flicker">
          {/* Ligne de scan animée */}
          <div 
            className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-green-400/60 to-transparent
                       blur-sm pointer-events-none transition-all duration-75 ease-linear animate-scan-line-slow"
          />

          {/* Effet de distorsion de fond */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 via-transparent to-green-400/10
                         animate-digital-noise blur-sm pointer-events-none opacity-30" />

          {/* Texte principal avec effets fluides */}
          <div className="relative z-10">
            {/* Ombre portée dynamique */}
            <p className="absolute top-0 left-0 text-base md:text-lg 
                           font-bold font-mono text-green-400/15 blur-sm
                           tracking-[0.2em] transform scale-105 will-change-transform">
              To the Arasaka tower.
            </p>
            
            {/* Texte principal avec transitions fluides */}
            <p className="relative text-base md:text-lg matrix-border-glow rounded px-2 py-1
                           font-bold font-mono text-white
                           tracking-[0.2em] transform transition-all duration-200 ease-out
                           will-change-transform matrix-text-shadow"
                  style={{
                    filter: 'drop-shadow(0 0 6px rgba(0,255,65,0.2)) drop-shadow(0 0 12px rgba(0,255,65,0.2))',
                    textShadow: '0 0 4px #00FF41, 0 0 8px #00FF41, 0 0 12px #00FF41'
                  }}>
              {"To the Arasaka tower.".split('').map((char, index) => (
                <span
                  key={index}
                  className="inline-block transition-all duration-100 ease-out will-change-transform animate-energy-pulse"
                  style={{
                    filter: 'drop-shadow(0 0 3px rgba(0,255,65,0.2))',
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  {char}
                </span>
              ))}
            </p>

            {/* Highlight métallique fluide */}
            <div className="absolute -top-1 left-0 w-full h-px 
                            bg-gradient-to-r from-transparent via-white/20 to-transparent
                            blur-sm opacity-40 transition-opacity duration-500" />
            
            {/* Reflets latéraux */}
            <div className="absolute top-0 -left-1 w-0.5 h-full 
                            bg-gradient-to-b from-green-400/15 via-transparent to-green-400/15
                            blur-sm animate-pulse-elegant" />
            <div className="absolute top-0 -right-1 w-0.5 h-full 
                            bg-gradient-to-b from-green-400/15 via-transparent to-green-400/15
                            blur-sm animate-pulse-elegant" 
                 style={{ animationDelay: '1s' }} />
          </div>
          
          {/* Aura subtile et fluide */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                         w-24 h-12 
                         bg-gradient-radial from-green-400/4 via-green-400/1 to-transparent
                         blur-2xl pointer-events-none animate-pulse-smooth will-change-transform" />

          {/* Particules d'énergie minimalistes */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute w-0.5 h-0.5 bg-green-400/40 rounded-full blur-sm
                           animate-float-minimal will-change-transform"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                  animationDelay: `${i * 0.8}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Indicateur discret de qualité professionnelle */}
      <div className="absolute bottom-4 left-4 z-20 opacity-70 hover:opacity-100 transition-all duration-500 gpu-accelerated animate-circuit-pulse">
        <div className="text-green-400 text-xs font-mono tracking-wider animate-matrix-pulse">
          matrix site v0.3 beta
        </div>
      </div>
    </div>
  );
}

export default App;