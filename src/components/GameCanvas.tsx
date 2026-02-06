import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { PingPongScene, GameState } from '../game/PingPongScene';

interface GameCanvasProps {
  side: 'left' | 'right';
  onPaddleMove: (y: number) => void;
  gameState: GameState | null;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ side, onPaddleMove, gameState }) => {
  const gameRef = useRef<Phaser.Game | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      parent: containerRef.current,
      width: 800,
      height: 500,
      backgroundColor: '#111827',
      physics: {
        default: 'arcade',
        arcade: { debug: false }
      },
      scene: [PingPongScene],
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
      }
    };

    const game = new Phaser.Game(config);
    gameRef.current = game;

    // Start scene with initial data
    game.scene.start('PingPongScene', { side, onUpdate: onPaddleMove });

    return () => {
      game.destroy(true);
    };
  }, [side]); // Re-init if side changes (though usually doesn't)

  useEffect(() => {
    if (gameRef.current && gameState) {
      const scene = gameRef.current.scene.getScene('PingPongScene') as PingPongScene;
      if (scene && scene.updateState) {
        scene.updateState(gameState);
      }
    }
  }, [gameState]);

  return (
    <div className="relative w-full max-w-4xl mx-auto aspect-[8/5] bg-gray-900 rounded-xl overflow-hidden shadow-2xl border-4 border-gray-800">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};