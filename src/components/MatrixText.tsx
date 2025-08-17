import React, { useState, useEffect, useMemo } from 'react';

export const MatrixText: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);
  const [hackGlitch, setHackGlitch] = useState(false);
  const [scanlinePosition, setScanlinePosition] = useState(0);
  const [intenseGlitch, setIntenseGlitch] = useState(false);
  const [superGlitch, setSuperGlitch] = useState(false);
  const targetText = 'MATRIX';

  // Caractères de glitch pour l'effet hack
  const glitchChars = useMemo(() => ['█', '▓', '▒', '░', '▄', '▀', '■', '□', '▪', '▫', '0', '1', 'X', '#', '@', '$', '%', '&', '※', '◆', '◇', '◈', '◉', '◎', '●', '○', '◐', '◑', '◒', '◓'], []);
  const [glitchText, setGlitchText] = useState('');
  const [currentGlitchText, setCurrentGlitchText] = useState('');

  useEffect(() => {
    let currentIndex = 0;
    
    // Glitch immédiat et continu pendant la frappe
    const continuousGlitch = setInterval(() => {
      if (currentIndex <= targetText.length) {
        // Glitch pendant la frappe
        const currentText = targetText.slice(0, currentIndex);
        const glitched = currentText.split('').map(char => 
          Math.random() < 0.4 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : char
        ).join('');
        setCurrentGlitchText(glitched);
        
        // Glitch intense aléatoire
        if (Math.random() < 0.3) {
          setIntenseGlitch(true);
          setTimeout(() => setIntenseGlitch(false), 50 + Math.random() * 100);
        }
        
        // Super glitch occasionnel
        if (Math.random() < 0.1) {
          setSuperGlitch(true);
          setTimeout(() => setSuperGlitch(false), 30 + Math.random() * 70);
        }
      }
    }, 60); // Très rapide pour un glitch constant
    
    const typingInterval = setInterval(() => {
      if (currentIndex <= targetText.length) {
        setDisplayText(targetText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(continuousGlitch);
        clearInterval(typingInterval);
        setIsComplete(true);
        
        // Effets de glitch périodiques très intenses
        const startGlitchCycle = () => {
          // Glitch constant mais variable
          setTimeout(() => {
            setGlitchActive(true);
            setTimeout(() => setGlitchActive(false), 100 + Math.random() * 200);
          }, 200 + Math.random() * 800);
          
          // Hack glitch intense très fréquent
          setTimeout(() => {
            setHackGlitch(true);
            // Génération de texte glitché
            const glitched = targetText.split('').map(char => 
              Math.random() < 0.6 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : char
            ).join('');
            setGlitchText(glitched);
            
            setTimeout(() => {
              setHackGlitch(false);
              setGlitchText('');
            }, 150 + Math.random() * 300);
          }, 500 + Math.random() * 1500);
          
          // Glitch intense périodique
          setTimeout(() => {
            setIntenseGlitch(true);
            setTimeout(() => setIntenseGlitch(false), 80 + Math.random() * 120);
          }, 300 + Math.random() * 1000);
          
          // Super glitch occasionnel
          setTimeout(() => {
            setSuperGlitch(true);
            setTimeout(() => setSuperGlitch(false), 50 + Math.random() * 100);
          }, 1000 + Math.random() * 3000);
          
          startGlitchCycle();
        };
        
        startGlitchCycle();
      }
    }, 100); // Plus rapide pour plus d'intensité

    // Animation du curseur plus fluide
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 400); // Plus rapide

    // Animation de la ligne de scan
    const scanlineInterval = setInterval(() => {
      setScanlinePosition(prev => (prev + 1) % 100);
    }, 30); // Plus rapide

    return () => {
      clearInterval(continuousGlitch);
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
      clearInterval(scanlineInterval);
    };
  }, [glitchChars, targetText]);

  // Glitch continu même après completion
  useEffect(() => {
    if (isComplete) {
      const continuousPostGlitch = setInterval(() => {
        // Glitch du texte final
        const glitched = targetText.split('').map(char => 
          Math.random() < 0.2 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : char
        ).join('');
        setCurrentGlitchText(glitched);
        
        // Déclenchement aléatoire d'effets intenses
        if (Math.random() < 0.15) {
          setIntenseGlitch(true);
          setTimeout(() => setIntenseGlitch(false), 60 + Math.random() * 90);
        }
        
        if (Math.random() < 0.08) {
          setSuperGlitch(true);
          setTimeout(() => setSuperGlitch(false), 40 + Math.random() * 80);
        }
      }, 100);

      return () => clearInterval(continuousPostGlitch);
    }
  }, [isComplete, glitchChars, targetText]);

  return (
    <div className="absolute top-8 left-8 select-none z-20">
      <div className="relative will-change-transform animate-hologram-flicker">
        {/* Ligne de scan animée */}
        <div 
          className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-green-400/60 to-transparent
                     blur-sm pointer-events-none transition-all duration-75 ease-linear"
          style={{
            top: `${scanlinePosition}%`,
            opacity: Math.sin(scanlinePosition * 0.1) * 0.5 + 0.5
          }}
        />
        
        {/* Lignes de scan multiples pour plus d'effet */}
        <div 
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-green-400/40 to-transparent
                     blur-sm pointer-events-none"
          style={{
            top: `${(scanlinePosition + 30) % 100}%`,
            opacity: Math.sin((scanlinePosition + 30) * 0.15) * 0.3 + 0.3
          }}
        />
        <div 
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-green-400/30 to-transparent
                     blur-sm pointer-events-none"
          style={{
            top: `${(scanlinePosition + 60) % 100}%`,
            opacity: Math.sin((scanlinePosition + 60) * 0.12) * 0.4 + 0.2
          }}
        />
          <div 
            className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-green-400/80 to-transparent
                       blur-sm pointer-events-none transition-all duration-75 ease-linear"
            style={{
              top: `${scanlinePosition}%`,
              opacity: Math.sin(scanlinePosition * 0.1) * 0.5 + 0.5
            }}
          />
        )}

        {/* Effet de distorsion de fond */}
        {hackGlitch && (
          <div className="absolute inset-0 bg-gradient-to-r from-green-400/15 via-transparent to-green-400/15
                         animate-pulse blur-sm pointer-events-none" />
        )}

        {/* Texte principal avec effets fluides */}
        <div className="relative z-10">
          {/* Ombre portée dynamique */}
          <h1 className="absolute top-0 left-0 text-4xl md:text-5xl animate-digital-noise
                         font-bold font-mono text-green-400/15 blur-sm
                         tracking-[0.15em] transform scale-105 will-change-transform">
            {hackGlitch ? glitchText : displayText}
          </h1>
          
          {/* Texte principal avec transitions fluides */}
          <h1 className={`relative text-4xl md:text-5xl matrix-border-glow rounded-lg px-4 py-2
                         font-bold font-mono text-white
                         tracking-[0.15em] transform transition-all duration-200 ease-out
                         will-change-transform matrix-text-shadow
                         ${isComplete ? 'matrix-glow-smooth' : ''}
                         ${glitchActive ? 'matrix-glitch-smooth' : ''}
                         ${hackGlitch ? 'matrix-hack-glitch' : ''}`}>
            {(hackGlitch ? glitchText : displayText).split('').map((char, index) => (
              <span
                key={index}
                className="inline-block transition-all duration-100 ease-out will-change-transform animate-energy-pulse"
                style={{
                  filter: 'drop-shadow(0 0 6px rgba(0,255,65,0.4))',
                  transform: hackGlitch && Math.random() < 0.3 
                    ? `translateY(${(Math.random() - 0.5) * 4}px) skewX(${(Math.random() - 0.5) * 10}deg)` 
                    : 'none',
                  animationDelay: `${index * 100}ms`
                }}
              >
                {char}
              </span>
            ))}
            
            {/* Curseur stylé et fluide */}
            <span className={`inline-block ml-1 transition-all duration-300 ease-in-out
                             ${showCursor ? 'opacity-100 scale-100' : 'opacity-30 scale-75'}
                             ${superGlitch ? 'text-red-400 animate-hack-glitch-intense' :
                               intenseGlitch ? 'text-white animate-matrix-glitch' :
                               'text-green-400'} will-change-transform`}
                  style={{
                    filter: superGlitch ? 'drop-shadow(0 0 12px rgba(255,0,65,0.8))' :
                            intenseGlitch ? 'drop-shadow(0 0 10px rgba(255,255,255,0.8))' :
                            'drop-shadow(0 0 8px rgba(0,255,65,0.8))',
                    textShadow: superGlitch ? '0 0 15px #FF0041, 0 0 30px #FF0041' :
                                intenseGlitch ? '0 0 12px #FFFFFF, 0 0 24px #00FF41' :
                                '0 0 10px #00FF41, 0 0 20px #00FF41'
                  }}>
              ▊
            </span>
          </h1>

          {/* Highlight métallique fluide */}
          <div className="absolute -top-1 left-0 w-full h-px 
                          bg-gradient-to-r from-transparent via-green-400/40 to-transparent
                          blur-sm opacity-40 transition-opacity duration-500" />
          
          {/* Reflets latéraux */}
          <div>
            <>
              <div className="absolute top-0 -left-2 w-1 h-full 
                              bg-gradient-to-b from-green-400/40 via-transparent to-green-400/40
                              blur-sm animate-pulse-elegant
                              ${superGlitch ? 'bg-gradient-to-b from-red-400/50 via-transparent to-red-400/50' : ''}" />
              <div className="absolute top-0 -right-2 w-1 h-full 
                              bg-gradient-to-b from-green-400/40 via-transparent to-green-400/40
                              blur-sm animate-pulse-elegant
                              ${superGlitch ? 'bg-gradient-to-b from-red-400/50 via-transparent to-red-400/50' : ''}" 
                   style={{ animationDelay: '1s' }} />
            </>
          </div>
        </div>
        
        {/* Aura subtile et fluide */}
        <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                       w-40 h-20 blur-2xl pointer-events-none animate-pulse-smooth will-change-transform
                       ${superGlitch ? 'bg-gradient-radial from-red-400/15 via-red-400/8 to-transparent' :
                         intenseGlitch ? 'bg-gradient-radial from-white/10 via-green-400/8 to-transparent' :
                         'bg-gradient-radial from-green-400/8 via-green-400/3 to-transparent'}`} />

        {/* Particules d'énergie minimalistes */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(superGlitch ? 12 : intenseGlitch ? 9 : 6)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full blur-sm animate-float-minimal will-change-transform
                         ${superGlitch ? 'w-1.5 h-1.5 bg-red-400/80' :
                           intenseGlitch ? 'w-1 h-1 bg-white/70' :
                           'w-1 h-1 bg-green-400/60'}`}
              style={{
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 0.8}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
          
          {/* Particules de glitch supplémentaires */}
          {(hackGlitch || intenseGlitch || superGlitch) && (
            [...Array(8)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-0.5 h-0.5 rounded-full blur-sm animate-energy-particles will-change-transform
                           ${superGlitch ? 'bg-red-400/90' :
                             intenseGlitch ? 'bg-white/80' :
                             'bg-green-400/80'}`}
                style={{
                  left: `${10 + Math.random() * 80}%`,
                  top: `${10 + Math.random() * 80}%`,
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: `${0.8 + Math.random() * 0.4}s`
                }}
              />
            ))
          )}
        </div>
        
        {/* Effet de données qui défilent */}
        {isComplete && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute w-full h-0.5 bg-green-400/30 animate-data-stream"
                 style={{ top: '20%', animationDelay: '0s' }} />
            <div className="absolute w-full h-0.5 bg-green-400/20 animate-data-stream"
                 style={{ top: '80%', animationDelay: '2s' }} />
          </div>
        )}
      </div>
    </div>
  );
};