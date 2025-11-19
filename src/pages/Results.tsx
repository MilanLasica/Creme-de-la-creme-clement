/**
 * Results Page - Display behavioral profile and scores
 */

import { useNavigate } from 'react-router-dom';
import { useUserStore } from '@/stores/userStore';
import { RadarChart } from '@/components/results/RadarChart';
import { TraitBreakdown } from '@/components/results/TraitBreakdown';

export const Results = () => {
  const navigate = useNavigate();
  const profile = useUserStore((state) => state.profile);
  const clearData = useUserStore((state) => state.clearData);

  const handleClearData = () => {
    if (
      window.confirm(
        'Are you sure you want to delete all your data? This cannot be undone.'
      )
    ) {
      clearData();
      navigate('/');
    }
  };

  if (!profile || profile.completedGames.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="card max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">No Results Yet</h1>
          <p className="text-gray-300 mb-8">
            Complete some games to see your behavioral profile.
          </p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Play Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">Your Behavioral Profile</h1>
        <p className="text-gray-400">
          Completed {profile.completedGames.length} of 3 games • {profile.sessionHistory.length}{' '}
          total sessions
        </p>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Radar Chart */}
        <div className="card">
          <RadarChart traitScores={profile.traitScores} />
        </div>

        {/* Detailed Breakdown */}
        <div className="card">
          <TraitBreakdown traitScores={profile.traitScores} />
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <button onClick={() => navigate('/')} className="btn-primary">
            Play More Games
          </button>
          <button onClick={handleClearData} className="btn-secondary">
            Clear All Data
          </button>
        </div>
      </div>

      {/* Footer info */}
      <div className="text-center mt-12 text-gray-500 text-sm">
        <p>Your data is stored locally in your browser.</p>
        <p className="mt-1">No data is sent to any server.</p>
      </div>
    </div>
  );
};

