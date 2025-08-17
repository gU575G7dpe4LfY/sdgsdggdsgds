import React, { useState, useEffect } from 'react';

interface EntryScreenProps {
  onEnter: () => void;
}

export const EntryScreen: React.FC<EntryScreenProps> = ({ onEnter }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);
  const [hackText, setHackText] = useState('ENTRER');
  const [glitchChars, setGlitchChars] = useState<string[]>([]);

  // Caractères pour l'effet hack
  const hackChars = ['█', '▓', '▒', '░', '▄', '▀', '■', '□', '▪', '▫', '0', '1', 'X', '#', '@', '$', '%', '&'];

  // Animation de glitch périodique
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 2000 + Math.random() * 3000);

    return () => clearInterval(glitchInterval);
  }, []);

  // Effet hack au hover
  useEffect(() => {
    if (isHovered) {
      const hackInterval = setInterval(() => {
        // Transformation progressive du texte
        const originalText = 'ENTRER';
        let hackedText = '';
        
        for (let i = 0; i < originalText.length; i++) {
          if (Math.random() < 0.3) {
            hackedText += hackChars[Math.floor(Math.random() * hackChars.length)];
          } else {
            hackedText += originalText[i];
          }
        }
        
        setHackText(hackedText);
        
        // Génération de caractères flottants
        setGlitchChars(prev => {
          const newChars = [];
          for (let i = 0; i < 8; i++) {
            newChars.push(hackChars[Math.floor(Math.random() * hackChars.length)]);
          }
          return newChars;
        });
      }, 80);

      return () => {
        clearInterval(hackInterval);
        setHackText('ENTRER');
        setGlitchChars([]);
      };
    }
  }, [isHovered, hackChars]);

  const handleClick = () => {
    setIsClicked(true);
    // Disparition immédiate du bouton puis transition Matrix
    setTimeout(() => {
      onEnter();
    }, 600);
  };

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50 overflow-hidden">
      {/* Grille Matrix en arrière-plan */}
      <div className="absolute inset-0 matrix-grid opacity-10 animate-scan-grid" />
      
      {/* Effet de transition Matrix lors du clic */}
      {isClicked && (
        <>
          {/* Pluie de code Matrix */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="absolute text-green-400 font-mono text-sm opacity-80 animate-matrix-rain"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${1 + Math.random()}s`
                }}
              >
                {hackChars[Math.floor(Math.random() * hackChars.length)]}
              </div>
            ))}
          </div>
          
          {/* Effet de scan horizontal */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute w-full h-2 bg-green-400/80 animate-scan-transition blur-sm" />
          </div>
          
          {/* Effet de dissolution */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-400/10 to-transparent animate-matrix-dissolve pointer-events-none" />
        </>
      )}

      {/* Bouton ENTRER avec style hack minimaliste */}
      <div className="relative z-10">
        <button
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          disabled={isClicked}
          className={`matrix-border-glow
            relative group px-8 py-4
            bg-transparent
            text-green-400 font-mono font-bold text-2xl tracking-[0.4em] matrix-text-shadow
            transition-all duration-500 ease-out
            active:scale-95
            ${isClicked ? 'animate-matrix-button-disappear opacity-0 scale-75' : 'opacity-100 scale-100'}
            ${isHovered ? 'text-white scale-110' : ''}
            ${glitchActive || isHovered ? 'animate-hack-glitch-intense animate-circuit-pulse' : ''}
          `}
        >
          {/* Effet de distorsion de fond au hover */}
          {isHovered && (
            <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 via-green-400/20 to-green-400/10 
                           animate-pulse-fast blur-sm pointer-events-none rounded-sm" />
          )}

          {/* Particules d'énergie animées */}
          {isHovered && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(16)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-green-400/90 rounded-full animate-energy-particles blur-sm"
                  style={{
                    left: `${10 + Math.random() * 80}%`,
                    top: `${10 + Math.random() * 80}%`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: `${1 + Math.random() * 0.5}s`
                  }}
                />
              ))}
            </div>
          )}
          
          {/* Texte avec effet hack */}
          <span className={`
            relative z-10 transition-all duration-500 ease-out
            ${isHovered ? 'text-white animate-hologram-flicker' : 'text-green-400'}
            ${glitchActive || isHovered ? 'animate-text-hack-glitch-intense' : ''}
            ${isHovered ? 'filter drop-shadow(0 0 8px #ffffff) drop-shadow(0 0 16px #00FF41)' : ''}
          `}>
            {hackText}
          </span>
          
          {/* Caractères hack flottants améliorés */}
          {isHovered && (
            <div className="absolute inset-0 pointer-events-none overflow-visible">
              {glitchChars.map((char, i) => (
                <div
                  key={i}
                  className="absolute text-green-400/90 font-mono text-sm animate-hack-float-enhanced pointer-events-none blur-sm"
                  style={{
                    left: `${-20 + Math.random() * 140}%`,
                    top: `${-20 + Math.random() * 140}%`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: `${1.2 + Math.random() * 0.6}s`,
                    filter: 'drop-shadow(0 0 4px #00FF41)'
                  }}
                >
                  {char}
                </div>
              ))}
            </div>
          )}

          {/* Aura énergétique subtile */}
          {isHovered && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-energy-pulse
                           w-32 h-16 bg-gradient-radial from-green-400/15 via-green-400/5 to-transparent
                           blur-xl pointer-events-none animate-pulse-smooth-fast" />
          )}
        </button>
      </div>
    </div>
  );
};