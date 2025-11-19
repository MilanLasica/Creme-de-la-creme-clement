/**
 * RadarChart - Visualize behavioral trait scores
 */

import { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  ChartConfiguration,
} from 'chart.js';
import { TraitScore, TraitId } from '@/types';

// Register Chart.js components
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

interface RadarChartProps {
  traitScores: Map<TraitId, TraitScore>;
}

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

// All possible traits in display order
const ALL_TRAITS: TraitId[] = [
  'competence',
  'impulsivity',
  'stress_vulnerability',
  'openness_to_feelings',
  'straightforwardness',
  'warmth',
  'positive_emotions',
  'angry_hostility',
  'anxiety',
  'depression',
];

export const RadarChart = ({ traitScores }: RadarChartProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<ChartJS | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Prepare data
    const labels = ALL_TRAITS.map((trait) => TRAIT_NAMES[trait]);
    const data = ALL_TRAITS.map((trait) => {
      const score = traitScores.get(trait);
      return score ? score.score : 0;
    });

    // Determine which traits have data
    const hasData = ALL_TRAITS.map((trait) => traitScores.has(trait));

    // Chart configuration
    const config: ChartConfiguration<'radar'> = {
      type: 'radar',
      data: {
        labels,
        datasets: [
          {
            label: 'Your Scores',
            data,
            backgroundColor: 'rgba(59, 130, 246, 0.2)', // Blue with transparency
            borderColor: 'rgba(59, 130, 246, 1)',
            borderWidth: 2,
            pointBackgroundColor: data.map((_, index) =>
              hasData[index] ? 'rgba(59, 130, 246, 1)' : 'rgba(156, 163, 175, 0.5)'
            ),
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgba(59, 130, 246, 1)',
            pointRadius: 5,
            pointHoverRadius: 7,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            min: 0,
            ticks: {
              stepSize: 20,
              color: '#9ca3af',
              backdropColor: 'transparent',
            },
            grid: {
              color: 'rgba(156, 163, 175, 0.2)',
            },
            pointLabels: {
              color: '#e5e7eb',
              font: {
                size: 13,
                weight: 'bold',
              },
              callback: function (label, index) {
                // Add indicator if no data for this trait
                return hasData[index] ? label : `${label} (—)`;
              },
            },
          },
        },
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: '#e5e7eb',
              font: {
                size: 14,
              },
              padding: 20,
            },
          },
          tooltip: {
            backgroundColor: 'rgba(26, 26, 46, 0.9)',
            titleColor: '#fff',
            bodyColor: '#e5e7eb',
            borderColor: 'rgba(59, 130, 246, 0.5)',
            borderWidth: 1,
            padding: 12,
            displayColors: true,
            callbacks: {
              title: (context) => {
                return context[0].label;
              },
              label: (context) => {
                const trait = ALL_TRAITS[context.dataIndex];
                const score = traitScores.get(trait);

                if (!score) {
                  return 'Not yet tested';
                }

                return [
                  `Score: ${score.score.toFixed(1)}/100`,
                  `Confidence: ${(score.confidence * 100).toFixed(0)}%`,
                ];
              },
              afterLabel: (context) => {
                const trait = ALL_TRAITS[context.dataIndex];
                const score = traitScores.get(trait);

                if (!score) return '';

                // Show metrics
                const metricsText = Object.entries(score.metrics)
                  .map(([key, value]) => `${key}: ${value.toFixed(1)}`)
                  .join('\n');

                return metricsText ? `\n${metricsText}` : '';
              },
            },
          },
        },
      },
    };

    // Create chart
    const ctx = canvasRef.current.getContext('2d');
    if (ctx) {
      // Destroy existing chart if any
      if (chartRef.current) {
        chartRef.current.destroy();
      }

      chartRef.current = new ChartJS(ctx, config);
    }

    // Cleanup
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [traitScores]);

  const completedCount = ALL_TRAITS.filter((trait) => traitScores.has(trait)).length;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Behavioral Profile Overview</h3>
        <span className="text-sm text-gray-400">
          {completedCount} of {ALL_TRAITS.length} traits tested
        </span>
      </div>

      <div className="bg-gray-800/50 rounded-lg p-6">
        <canvas ref={canvasRef} />
      </div>

      {completedCount < ALL_TRAITS.length && (
        <p className="text-sm text-gray-400 text-center">
          Complete more games to fill out your complete behavioral profile
        </p>
      )}
    </div>
  );
};

