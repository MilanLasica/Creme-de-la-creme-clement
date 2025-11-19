/**
 * GameLoader - React wrapper for Phaser games
 * Handles Phaser instance lifecycle and data passing
 */

import { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { useNavigate } from 'react-router-dom';
import type { GameConfig } from '@/types/behavioral.types';
import { CompetenceGame } from '@/games/competence/CompetenceGame';
import { ImpulsivityGame } from '@/games/impulsivity/ImpulsivityGame';
import { StressGame } from '@/games/stress/StressGame';

interface GameLoaderProps {
  gameConfig: GameConfig;
}

export const GameLoader = ({ gameConfig }: GameLoaderProps) => {
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const gameInstanceRef = useRef<Phaser.Game | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!gameContainerRef.current) return;

    // Map gameId to Scene class
    const sceneMap: Record<string, typeof Phaser.Scene> = {
      competence: CompetenceGame,
      impulsivity: ImpulsivityGame,
      stress_vulnerability: StressGame,
    };

    const SceneClass = sceneMap[gameConfig.gameId];
    if (!SceneClass) {
      console.error(`No scene found for gameId: ${gameConfig.gameId}`);
      setIsLoading(false);
      return;
    }

    // Generate session ID
    const sessionId = crypto.randomUUID();

    // Create Phaser game config
    const phaserConfig: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 800,
      height: 600,
      parent: gameContainerRef.current,
      backgroundColor: '#1a1a2e',
      scene: [],
    };

    // Create game instance
    const game = new Phaser.Game(phaserConfig);
    gameInstanceRef.current = game;

    // Add scene and start with data
    game.scene.add(gameConfig.gameId, SceneClass, false);
    game.scene.start(gameConfig.gameId, {
      config: gameConfig,
      sessionId: sessionId,
    });

    setIsLoading(false);

    // Listen for game end event
    setTimeout(() => {
      const scene = game.scene.getScene(gameConfig.gameId) as Phaser.Scene;
      if (scene) {
        scene.events.on('game-complete', () => {
          navigate('/results');
        });

        scene.events.on('game-error', (error: unknown) => {
          console.error('Game error:', error);
        });
      }
    }, 100);

    // Cleanup
    return () => {
      if (gameInstanceRef.current) {
        gameInstanceRef.current.destroy(true);
        gameInstanceRef.current = null;
      }
    };
  }, [gameConfig, navigate]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="card">
        <h2 className="text-2xl font-bold mb-2">{gameConfig.displayName}</h2>
        <p className="text-gray-400 mb-4">{gameConfig.description}</p>

        {isLoading && (
          <div className="flex items-center justify-center h-[600px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-400">Initializing {gameConfig.displayName}...</p>
            </div>
          </div>
        )}

        <div
          ref={gameContainerRef}
          className="border-4 border-gray-700 rounded-lg overflow-hidden"
          style={{
            width: '800px',
            height: '600px',
            display: isLoading ? 'none' : 'block',
          }}
        />
      </div>

      <button onClick={() => navigate('/')} className="btn-secondary">
        Back to Home
      </button>
    </div>
  );
};
