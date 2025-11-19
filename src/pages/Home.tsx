/**
 * Home Page - Landing page with game selection
 */

import { useNavigate } from 'react-router-dom';
import { useUserStore } from '@/stores/userStore';
import { GameConfig } from '@/types';

// Game configurations (MVP - 3 games)
const GAMES: GameConfig[] = [
  {
    gameId: 'competence',
    displayName: 'Pattern Master',
    traitId: 'competence',
    duration: 300000, // 5 minutes
    description: 'Test your ability to learn and adapt through pattern recognition challenges.',
    instructions: 'Match the patterns shown. Patterns will become more complex as you progress.',
    scoringConfig: {
      metrics: [
        { name: 'improvementRate', weight: 0.4, calculator: 'calculateImprovementRate' },
        { name: 'adaptationSpeed', weight: 0.3, calculator: 'calculateAdaptationSpeed' },
        { name: 'peakPerformance', weight: 0.2, calculator: 'calculatePeakPerformance' },
        { name: 'learningEfficiency', weight: 0.1, calculator: 'calculateLearningEfficiency' },
      ],
    },
  },
  {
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
  {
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
];

export const Home = () => {
  const navigate = useNavigate();
  const profile = useUserStore((state) => state.profile);

  const handlePlayGame = (gameId: string) => {
    navigate(`/game/${gameId}`);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Welcome to BehaviorGames</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Discover your behavioral traits through engaging mini-games. Each game tests a specific
          aspect of your personality through gameplay rather than questionnaires.
        </p>
      </div>

      {profile && profile.completedGames.length > 0 && (
        <div className="card max-w-md mx-auto mb-8">
          <h2 className="text-xl font-semibold mb-2">Your Progress</h2>
          <p className="text-gray-400">
            Completed: {profile.completedGames.length} / {GAMES.length} games
          </p>
          <button
            onClick={() => navigate('/results')}
            className="btn-primary mt-4 w-full"
          >
            View Your Results
          </button>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {GAMES.map((game) => {
          const isCompleted = profile?.completedGames.includes(game.gameId);

          return (
            <div key={game.gameId} className="card">
              <h3 className="text-2xl font-bold mb-2">{game.displayName}</h3>
              <div className="text-sm text-blue-400 mb-4">
                Tests: {game.traitId.replace('_', ' ')}
              </div>
              <p className="text-gray-300 mb-4">{game.description}</p>
              <div className="text-sm text-gray-400 mb-4">
                Duration: {game.duration / 60000} minutes
              </div>
              {isCompleted && (
                <div className="bg-green-900/30 text-green-400 px-3 py-1 rounded mb-4 text-sm">
                  ✓ Completed
                </div>
              )}
              <button
                onClick={() => handlePlayGame(game.gameId)}
                className={isCompleted ? 'btn-secondary w-full' : 'btn-primary w-full'}
              >
                {isCompleted ? 'Play Again' : 'Play Game'}
              </button>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-12 text-gray-400">
        <p>More games coming soon! (7 additional behavioral traits)</p>
      </div>
    </div>
  );
};

