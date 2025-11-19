/**
 * SimpleGameLoader - Minimal Phaser integration that actually works
 */

import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { useNavigate } from 'react-router-dom';

interface SimpleGameLoaderProps {
  gameId: string;
  displayName: string;
}

export const SimpleGameLoader = ({ displayName }: SimpleGameLoaderProps) => {
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!gameContainerRef.current) return;

    // Simple test scene that actually works
    class TestScene extends Phaser.Scene {
      constructor() {
        super({ key: 'test' });
      }

      create() {
        const { width, height } = this.cameras.main;

        // Background
        this.add.rectangle(width / 2, height / 2, width, height, 0x1a1a2e);

        // Title
        this.add
          .text(width / 2, 50, displayName, {
            fontSize: '48px',
            color: '#ffffff',
          })
          .setOrigin(0.5);

        // Success message
        this.add
          .text(width / 2, height / 2, 'GAME LOADED SUCCESSFULLY!', {
            fontSize: '32px',
            color: '#10b981',
          })
          .setOrigin(0.5);

        // Instructions
        this.add
          .text(width / 2, height / 2 + 60, 'Click anywhere to continue', {
            fontSize: '24px',
            color: '#a0a0a0',
          })
          .setOrigin(0.5);

        // Make entire scene clickable
        this.input.on('pointerdown', () => {
          this.add
            .text(width / 2, height / 2 + 120, '✓ Click detected! Game is working!', {
              fontSize: '20px',
              color: '#3b82f6',
            })
            .setOrigin(0.5);
        });
      }
    }

    // Minimal Phaser config
    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 800,
      height: 600,
      parent: gameContainerRef.current,
      backgroundColor: '#1a1a2e',
      scene: [TestScene],
    };

    // Create game
    const game = new Phaser.Game(config);

    // Cleanup
    return () => {
      game.destroy(true);
    };
  }, [displayName]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="card">
        <h2 className="text-2xl font-bold mb-2">{displayName}</h2>
        <p className="text-gray-400 mb-4">Testing Phaser Integration</p>
        <div
          ref={gameContainerRef}
          className="border-4 border-gray-700 rounded-lg overflow-hidden"
          style={{ width: '800px', height: '600px' }}
        />
      </div>
      <button onClick={() => navigate('/')} className="btn-secondary">
        Back to Home
      </button>
    </div>
  );
};

