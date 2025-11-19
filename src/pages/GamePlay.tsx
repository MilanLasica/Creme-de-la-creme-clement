/**
 * GamePlay Page - Container for Phaser games
 */

import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { GameConfig } from '@/types';
import { GameLoader } from '@/components/games/GameLoader';

// Game configurations (should match Home.tsx)
const GAMES: Record<string, GameConfig> = {
  competence: {
    gameId: 'competence',
    displayName: 'Pattern Master',
    traitId: 'competence',
    duration: 300000,
    description: 'Test your ability to learn and adapt through pattern recognition challenges.',
    instructions:
      'Watch the pattern shown by the colored buttons, then repeat it. Patterns get longer as you progress!',
    scoringConfig: {
      metrics: [
        { name: 'improvementRate', weight: 0.4, calculator: 'calculateImprovementRate' },
        { name: 'adaptationSpeed', weight: 0.3, calculator: 'calculateAdaptationSpeed' },
        { name: 'peakPerformance', weight: 0.2, calculator: 'calculatePeakPerformance' },
        { name: 'learningEfficiency', weight: 0.1, calculator: 'calculateLearningEfficiency' },
      ],
    },
  },
  impulsivity: {
    gameId: 'impulsivity',
    displayName: 'Patience Tower Defense',
    traitId: 'impulsivity',
    duration: 300000,
    description:
      'Measure your impulse control by choosing between immediate rewards or greater delayed gratification.',
    instructions:
      'Let enemies pass for larger rewards, or eliminate them immediately for small gains.',
    scoringConfig: {
      metrics: [
        { name: 'waitRatio', weight: 0.4, calculator: 'calculateWaitRatio' },
        { name: 'avgWaitTime', weight: 0.3, calculator: 'calculateAvgWaitTime' },
        { name: 'temptationResistance', weight: 0.2, calculator: 'calculateTemptResist' },
        { name: 'consistency', weight: 0.1, calculator: 'calculateConsistency' },
      ],
    },
  },
  stress_vulnerability: {
    gameId: 'stress_vulnerability',
    displayName: 'Chaos Control',
    traitId: 'stress_vulnerability',
    duration: 300000,
    description: 'Test your performance stability when managing multiple tasks under pressure.',
    instructions: 'Keep all systems running. Chaos will increase - stay strategic, not reactive.',
    scoringConfig: {
      metrics: [
        { name: 'performanceStability', weight: 0.4, calculator: 'calculateStability' },
        { name: 'strategicMaintenance', weight: 0.3, calculator: 'calculateStrategic' },
        { name: 'errorRate', weight: 0.2, calculator: 'calculateErrorRate' },
        { name: 'recoverySpeed', weight: 0.1, calculator: 'calculateRecovery' },
      ],
    },
  },
};

export const GamePlay = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const [gameConfig, setGameConfig] = useState<GameConfig | null>(null);

  useEffect(() => {
    if (!gameId) {
      navigate('/');
      return;
    }

    const config = GAMES[gameId];
    if (!config) {
      navigate('/');
      return;
    }

    setGameConfig(config);
  }, [gameId, navigate]);

  if (!gameConfig) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="card max-w-2xl mx-auto text-center">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <GameLoader gameConfig={gameConfig} />
    </div>
  );
};

