import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface VideoBackgroundProps {
  videoUrl: string;
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({ videoUrl }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false); // Commencer avec le son activé
  const [volume, setVolume] = useState(0.8); // Volume initial à 80%
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Fonction pour démarrer la vidéo (toujours en muet au début)
  const startVideo = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return false;

    try {
      // Configuration pour tous les navigateurs
      video.muted = isMuted;
      video.volume = isMuted ? 0 : volume;
      video.setAttribute('autoplay', 'true');
      video.setAttribute('playsinline', 'true');
      video.setAttribute('webkit-playsinline', 'true');
      video.setAttribute('x5-playsinline', 'true');
      video.setAttribute('x5-video-player-type', 'h5');
      
      await video.play();
      setIsPlaying(true);
      return true;
    } catch (error) {
      console.log('Erreur lecture vidéo:', error);
      // Fallback en muet si échec
      try {
        video.muted = true;
        video.volume = 0;
        await video.play();
        setIsPlaying(true);
        setIsMuted(true);
        return true;
      } catch (mutedError) {
        console.log('Erreur lecture vidéo muette:', mutedError);
        setHasError(true);
        return false;
      }
    }
  }, [isMuted, volume]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Configuration optimale
    video.preload = 'auto';
    video.playsInline = true;
    video.loop = true;
    video.controls = false;
    video.disablePictureInPicture = true;
    video.muted = isMuted;
    video.volume = isMuted ? 0 : volume;
    // Optimisations supplémentaires pour la compatibilité
    video.crossOrigin = 'anonymous';
    video.preload = 'metadata';
    video.defaultMuted = isMuted;
    
    // Attributs pour forcer l'autoplay
    video.setAttribute('autoplay', 'true');
    video.setAttribute('playsinline', 'true');
    video.setAttribute('webkit-playsinline', 'true');

    const handleCanPlay = () => {
      setIsLoaded(true);
      startVideo();
    };

    const handleLoadedData = () => {
      if (!isLoaded) {
        setIsLoaded(true);
        startVideo();
      }
    };

    const handleError = (e: Event) => {
      console.log('Erreur vidéo:', e);
      setHasError(true);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    // Gestionnaire pour maintenir les paramètres audio lors du restart
    const handleTimeUpdate = () => {
      // S'assurer que les paramètres audio restent cohérents
      if (video.muted !== isMuted) {
        video.muted = isMuted;
      }
      if (video.volume !== (isMuted ? 0 : volume)) {
        video.volume = isMuted ? 0 : volume;
      }
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('error', handleError);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('timeupdate', handleTimeUpdate);

    // Tentative immédiate si prêt
    if (video.readyState >= 3) {
      startVideo();
    }

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('error', handleError);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [startVideo, isLoaded, isMuted, volume]);

  // Activation sur interaction utilisateur
  useEffect(() => {
    const handleUserInteraction = () => {
      startVideo();
    };

    const interactionEvents = ['click', 'touchstart', 'keydown'];
    interactionEvents.forEach(event => {
      document.addEventListener(event, handleUserInteraction, { once: true });
    });

    return () => {
      interactionEvents.forEach(event => {
        document.removeEventListener(event, handleUserInteraction);
      });
    };
  }, [startVideo]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    
    video.muted = newMutedState;
    video.volume = newMutedState ? 0 : volume;
  }, [isMuted, volume]);

  const handleVolumeChange = useCallback((newVolume: number) => {
    const video = videoRef.current;
    if (!video) return;

    // Arrondir le volume pour éviter les valeurs flottantes problématiques
    const roundedVolume = Math.round(newVolume * 100) / 100;
    setVolume(roundedVolume);
    
    // Si le volume est exactement à 0, on mute automatiquement
    if (roundedVolume === 0) {
      setIsMuted(true);
      video.muted = true;
      video.volume = 0;
    } else {
      // Si on augmente le volume et qu'on était muté, on démute
      if (isMuted) {
        setIsMuted(false);
        video.muted = false;
      }
      video.volume = roundedVolume;
    }
  }, [isMuted]);

  const handleVolumeBarClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    // Améliorer la précision et s'assurer que 0 est vraiment 0
    let newVolume = Math.max(0, Math.min(1, clickX / rect.width));
    
    // Si on est très proche de 0, forcer à 0
    if (newVolume < 0.02) {
      newVolume = 0;
    }
    
    handleVolumeChange(newVolume);
  }, [handleVolumeChange]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    handleVolumeBarClick(e);
    e.preventDefault();
  }, [handleVolumeBarClick]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    
    const volumeBar = document.querySelector('.volume-bar') as HTMLElement;
    if (!volumeBar) return;
    
    const rect = volumeBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    let newVolume = Math.max(0, Math.min(1, clickX / rect.width));
    
    // Si on est très proche de 0, forcer à 0
    if (newVolume < 0.02) {
      newVolume = 0;
    }
    
    handleVolumeChange(newVolume);
    e.preventDefault();
  }, [isDragging, handleVolumeChange]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.userSelect = 'none';
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.body.style.userSelect = '';
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  if (hasError) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.8)_100%)]" />
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-black to-green-900/10 animate-pulse" />
          <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-green-400/5 rounded-full blur-3xl animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        loop
        autoPlay
        playsInline
        controls={false}
        preload="auto"
        disablePictureInPicture
        style={{ 
          filter: 'brightness(0.7) contrast(1.1) saturate(0.9) hue-rotate(5deg)',
          WebkitFilter: 'brightness(0.7) contrast(1.1) saturate(0.9) hue-rotate(5deg)',
          MozFilter: 'brightness(0.7) contrast(1.1) saturate(0.9) hue-rotate(5deg)',
          transform: 'translateZ(0)',
          backfaceVisibility: 'hidden'
        }}
        webkit-playsinline="true"
        x5-playsinline="true"
        x5-video-player-type="h5"
        x5-video-player-fullscreen="true"
        crossOrigin="anonymous"
        defaultMuted={isMuted}
      >
        <source src={videoUrl} type="video/mp4" />
        Votre navigateur ne supporte pas la lecture vidéo.
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_30%,_rgba(0,0,0,0.6)_100%)] pointer-events-none" />
      
      {/* Effet Matrix subtil par-dessus la vidéo */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-400/5 via-transparent to-green-400/5 pointer-events-none animate-digital-noise" />

      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-black" />
      )}

      {/* Contrôles de volume repositionnés en bas à droite */}
      {isLoaded && (
        <div className="absolute top-4 right-4 z-30">
          <div className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity duration-300 matrix-border-glow rounded-lg px-2 py-1">
            <button
              onClick={toggleMute}
              className="text-green-400 hover:text-white transition-colors duration-300 animate-hologram-flicker
                         filter drop-shadow(0 0 8px rgba(0,255,65,0.6))"
              aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </button>
            
            <div className="relative">
              <div 
                className="volume-bar w-20 h-2 bg-black/80 rounded-full cursor-pointer 
                           border border-green-400/50 backdrop-blur-sm
                           hover:border-green-400/80 transition-all duration-300 ease-out animate-circuit-pulse
                           matrix-glow-smooth"
                onClick={handleVolumeBarClick}
                onMouseDown={handleMouseDown}
              >
                <div 
                  className="h-full bg-gradient-to-r from-green-400 to-green-300 rounded-full animate-energy-pulse
                             transition-all duration-300 ease-out"
                  style={{ width: `${isMuted ? 0 : volume * 100}%` }}
                />
                <div 
                  className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 
                             bg-gradient-to-br from-white to-green-100 rounded-full animate-energy-pulse
                             border-2 border-green-400 cursor-pointer
                             hover:scale-110 transition-all duration-200 ease-out"
                  style={{ left: `calc(${isMuted ? 0 : volume * 100}% - 6px)` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};