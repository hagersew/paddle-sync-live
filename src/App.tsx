import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameCanvas } from './components/GameCanvas';
import { useGameSocket } from './hooks/useGameSocket';
import { HUD, Lobby } from './components/UI';
import { Howl } from 'howler';
import './main.css';

// Pre-create sound instances
const hitSound = new Howl({ 
  src: ['https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'], 
  volume: 0.5,
  html5: true 
});
const scoreSound = new Howl({ 
  src: ['https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3'], 
  volume: 0.5,
  html5: true
});
const bgMusic = new Howl({ 
  src: ['https://assets.mixkit.co/active_storage/sfx/123/123-preview.mp3'], 
  loop: true, 
  volume: 0.2,
  html5: true
});

const App: React.FC = () => {
  const [playerSide, setPlayerSide] = useState<'left' | 'right' | null>(null);
  const [isMuted, setIsMuted] = useState(() => localStorage.getItem('pong-muted') === 'true');

  const { gameState, connected, sendMove } = useGameSocket(playerSide || 'left');
  const lastScoreRef = useRef({ left: 0, right: 0 });

  // Handle Mute & Music
  useEffect(() => {
    localStorage.setItem('pong-muted', String(isMuted));
    hitSound.mute(isMuted);
    scoreSound.mute(isMuted);
    bgMusic.mute(isMuted);

    if (playerSide && !isMuted && !bgMusic.playing()) {
      bgMusic.play();
    }
  }, [isMuted, playerSide]);

  // Cleanup music
  useEffect(() => {
    return () => { bgMusic.stop(); };
  }, []);

  // SFX Trigger
  useEffect(() => {
    if (gameState.scoreLeft !== lastScoreRef.current.left || gameState.scoreRight !== lastScoreRef.current.right) {
      scoreSound.play();
      lastScoreRef.current = { left: gameState.scoreLeft, right: gameState.scoreRight };
    }
  }, [gameState.scoreLeft, gameState.scoreRight]);

  const toggleMute = useCallback(() => setIsMuted(m => !m), []);
  const handleJoin = useCallback((side: 'left' | 'right') => setPlayerSide(side), []);

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-4 font-sans selection:bg-blue-500/30 overflow-hidden">
      {!playerSide ? (
        <Lobby onJoin={handleJoin} />
      ) : (
        <div className="w-full max-w-5xl flex flex-col items-center animate-in fade-in duration-700">
          <HUD 
            scoreLeft={gameState.scoreLeft} 
            scoreRight={gameState.scoreRight} 
            connected={connected} 
            isMuted={isMuted}
            toggleMute={toggleMute}
            playerSide={playerSide}
          />
          
          <GameCanvas 
            side={playerSide} 
            onPaddleMove={sendMove} 
            gameState={gameState} 
          />

          <div className="mt-8 text-center text-gray-400 max-w-md">
            <p className="text-sm font-medium">
              Use <span className="text-white font-bold">W/S</span> or <span className="text-white font-bold">↑/↓</span> to move.
            </p>
            <p className="text-[10px] mt-2 opacity-50 uppercase tracking-[0.2em]">
              Responsive controls for touch and mouse
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;