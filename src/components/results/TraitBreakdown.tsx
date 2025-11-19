/**
 * TraitBreakdown - Detailed breakdown of individual trait scores
 */

import { TraitScore, TraitId } from '@/types';

interface TraitBreakdownProps {
  traitScores: Map<TraitId, TraitScore>;
}

// Trait descriptions
const TRAIT_DESCRIPTIONS: Record<TraitId, string> = {
  competence:
    'Your ability to learn, adapt, and master new skills through pattern recognition and strategic thinking.',
  impulsivity:
    'Your capacity to delay gratification and make thoughtful decisions rather than acting on immediate impulses.',
  stress_vulnerability:
    'Your ability to maintain performance and strategic thinking under pressure and chaotic conditions.',
  openness_to_feelings:
    'Your engagement with emotional and aesthetic experiences, exploring feelings openly.',
  straightforwardness:
    'Your tendency toward honest, direct communication without exploitation or manipulation.',
  warmth: 'Your inclination to show care and make prosocial choices that benefit others.',
  positive_emotions:
    'Your ability to maintain optimism and bounce back quickly from setbacks.',
  angry_hostility:
    'Your capacity to remain calm and choose peaceful solutions when provoked or frustrated.',
  anxiety:
    'Your comfort with uncertainty and ability to make confident decisions in ambiguous situations.',
  depression:
    'Your sustained motivation and goal pursuit, maintaining engagement even with slow progress.',
};

// Trait display names
const TRAIT_NAMES: Record<TraitId, string> = {
  competence: 'Competence',
  impulsivity: 'Impulse Control',
  stress_vulnerability: 'Stress Resistance',
  openness_to_feelings: 'Openness to Feelings',
  straightforwardness: 'Straightforwardness',
  warmth: 'Warmth',
  positive_emotions: 'Positive Emotions',
  angry_hostility: 'Calm Demeanor',
  anxiety: 'Low Anxiety',
  depression: 'Positive Outlook',
};

export const TraitBreakdown = ({ traitScores }: TraitBreakdownProps) => {
  const scores = Array.from(traitScores.values());

  if (scores.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <p>No trait scores yet. Complete some games to see detailed breakdowns.</p>
      </div>
    );
  }

  // Sort by score (highest first)
  const sortedScores = [...scores].sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">Detailed Trait Scores</h3>

      {sortedScores.map((score) => {
        const traitName = TRAIT_NAMES[score.traitId];
        const description = TRAIT_DESCRIPTIONS[score.traitId];

        // Determine score level
        let scoreLevel = '';
        let scoreLevelColor = '';
        if (score.score >= 80) {
          scoreLevel = 'Excellent';
          scoreLevelColor = 'text-green-400';
        } else if (score.score >= 60) {
          scoreLevel = 'Good';
          scoreLevelColor = 'text-blue-400';
        } else if (score.score >= 40) {
          scoreLevel = 'Average';
          scoreLevelColor = 'text-yellow-400';
        } else {
          scoreLevel = 'Developing';
          scoreLevelColor = 'text-orange-400';
        }

        return (
          <div key={score.traitId} className="bg-gray-800/50 rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="text-lg font-semibold">{traitName}</h4>
                <p className="text-sm text-gray-400 mt-1">{description}</p>
              </div>
              <div className="text-right ml-4 flex-shrink-0">
                <div className="text-3xl font-bold">{score.score.toFixed(1)}</div>
                <div className={`text-sm ${scoreLevelColor}`}>{scoreLevel}</div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="bg-gray-700 rounded-full h-3 mt-3 overflow-hidden">
              <div
                className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${score.score}%` }}
              />
            </div>

            {/* Confidence and metrics */}
            <div className="mt-3 flex flex-wrap gap-4 text-sm">
              <div>
                <span className="text-gray-400">Confidence: </span>
                <span className="text-white font-medium">
                  {(score.confidence * 100).toFixed(0)}%
                </span>
              </div>

              {Object.entries(score.metrics).map(([key, value]) => (
                <div key={key}>
                  <span className="text-gray-400 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}:{' '}
                  </span>
                  <span className="text-white font-medium">{value.toFixed(1)}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

