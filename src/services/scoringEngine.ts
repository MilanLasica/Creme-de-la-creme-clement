/**
 * ScoringEngine - Analyze game sessions and calculate trait scores
 * Pure functions for testability
 */

import { GameSession, TraitScore } from '@/types';
import { logger } from '@/utils/logger';

export class ScoringEngine {
  /**
   * Calculate trait score from a game session
   */
  static calculateScore(session: GameSession): TraitScore {
    const calculator = this.getCalculator(session.gameId);

    if (!calculator) {
      logger.error(`No calculator found for game: ${session.gameId}`, 'ScoringEngine');
      throw new Error(`No scoring calculator for game: ${session.gameId}`);
    }

    return calculator(session);
  }

  /**
   * Get the appropriate calculator function for a game
   */
  private static getCalculator(gameId: string): ((session: GameSession) => TraitScore) | null {
    const calculators: Record<string, (session: GameSession) => TraitScore> = {
      competence: this.calculateCompetenceScore,
      impulsivity: this.calculateImpulsivityScore,
      stress: this.calculateStressScore,
      // Future games will be added here
    };

    return calculators[gameId] || null;
  }

  /**
   * Calculate Competence score from Pattern Master game
   * Metrics: Improvement Rate (40%), Adaptation Speed (30%), Peak Performance (20%), Learning Efficiency (10%)
   */
  private static calculateCompetenceScore(session: GameSession): TraitScore {
    const events = session.events;

    // Extract pattern attempts
    const attempts = events.filter((e) => e.eventType === 'pattern_attempt');

    if (attempts.length === 0) {
      return {
        traitId: 'competence',
        score: 0,
        confidence: 0,
        metrics: {},
        sessionId: session.sessionId,
        computedAt: Date.now(),
      };
    }

    // Calculate improvement rate (error rate decrease over time)
    const improvementRate = this.calculateImprovementRate(attempts);

    // Calculate adaptation speed (how quickly errors decrease when pattern changes)
    const adaptationSpeed = this.calculateAdaptationSpeed(attempts);

    // Peak performance (best accuracy achieved)
    const peakPerformance = this.calculatePeakPerformance(attempts);

    // Learning efficiency (improvement per attempt)
    const learningEfficiency = this.calculateLearningEfficiency(attempts);

    // Weighted score
    const score =
      improvementRate * 0.4 +
      adaptationSpeed * 0.3 +
      peakPerformance * 0.2 +
      learningEfficiency * 0.1;

    // Confidence based on sample size
    const confidence = Math.min(attempts.length / 20, 1); // Full confidence at 20+ attempts

    return {
      traitId: 'competence',
      score: Math.round(score * 100) / 100,
      confidence: Math.round(confidence * 100) / 100,
      metrics: {
        improvementRate,
        adaptationSpeed,
        peakPerformance,
        learningEfficiency,
      },
      sessionId: session.sessionId,
      computedAt: Date.now(),
    };
  }

  /**
   * Calculate Impulsivity score from Patience Tower Defense
   * Metrics: Wait Ratio (40%), Avg Wait Time (30%), Temptation Resistance (20%), Consistency (10%)
   */
  private static calculateImpulsivityScore(session: GameSession): TraitScore {
    const decisions = session.events.filter((e) => e.eventType === 'decision');

    if (decisions.length === 0) {
      return {
        traitId: 'impulsivity',
        score: 0,
        confidence: 0,
        metrics: {},
        sessionId: session.sessionId,
        computedAt: Date.now(),
      };
    }

    // Wait ratio: % of times player waited vs acted immediately
    const waitCount = decisions.filter((e) => e.data.action === 'passed').length;
    const waitRatio = (waitCount / decisions.length) * 100;

    // Average wait time before decision
    const waitTimes = decisions.map((e) => (e.data.waitTime as number) || 0);
    const avgWaitTime = waitTimes.reduce((sum, t) => sum + t, 0) / waitTimes.length;
    const normalizedWaitTime = Math.min(avgWaitTime / 10, 1) * 100; // Normalize to 0-100

    // Temptation resistance: performance when high-value immediate rewards appear
    const highValueDecisions = decisions.filter(
      (e) => (e.data.immediateReward as number) >= 20
    );
    const resistedHighValue = highValueDecisions.filter(
      (e) => e.data.action === 'passed'
    ).length;
    const temptationResistance =
      highValueDecisions.length > 0
        ? (resistedHighValue / highValueDecisions.length) * 100
        : 50;

    // Consistency: standard deviation of wait times (lower = more consistent = better)
    const stdDev = this.calculateStdDev(waitTimes);
    const consistency = Math.max(0, 100 - stdDev * 10); // Lower stddev = higher score

    const score =
      waitRatio * 0.4 + normalizedWaitTime * 0.3 + temptationResistance * 0.2 + consistency * 0.1;

    const confidence = Math.min(decisions.length / 15, 1);

    return {
      traitId: 'impulsivity',
      score: Math.round(score * 100) / 100,
      confidence: Math.round(confidence * 100) / 100,
      metrics: {
        waitRatio,
        avgWaitTime: normalizedWaitTime,
        temptationResistance,
        consistency,
      },
      sessionId: session.sessionId,
      computedAt: Date.now(),
    };
  }

  /**
   * Calculate Stress Vulnerability score from Chaos Control
   * Metrics: Performance Stability (40%), Strategic Maintenance (30%), Error Rate (20%), Recovery Speed (10%)
   */
  private static calculateStressScore(session: GameSession): TraitScore {
    const actions = session.events.filter((e) => e.eventType === 'action');

    if (actions.length === 0) {
      return {
        traitId: 'stress_vulnerability',
        score: 0,
        confidence: 0,
        metrics: {},
        sessionId: session.sessionId,
        computedAt: Date.now(),
      };
    }

    // Group actions by stress level (low, medium, high)
    const lowStress = actions.filter((e) => (e.data.stressLevel as string) === 'low');
    const highStress = actions.filter((e) => (e.data.stressLevel as string) === 'high');

    // Performance stability: compare accuracy at low vs high stress
    const lowStressAccuracy = this.calculateAccuracy(lowStress);
    const highStressAccuracy = this.calculateAccuracy(highStress);
    const performanceStability = (highStressAccuracy / (lowStressAccuracy || 1)) * 100;

    // Strategic maintenance: % of strategic (vs reactive) decisions under stress
    const strategicUnderStress = highStress.filter(
      (e) => e.data.decisionType === 'strategic'
    ).length;
    const strategicMaintenance =
      highStress.length > 0 ? (strategicUnderStress / highStress.length) * 100 : 50;

    // Error rate under stress
    const errorsUnderStress = highStress.filter((e) => e.data.isError === true).length;
    const errorRate = highStress.length > 0 ? (errorsUnderStress / highStress.length) * 100 : 0;
    const errorScore = 100 - errorRate;

    // Recovery speed: time to return to baseline after stress spike
    const recoverySpeed = this.calculateRecoverySpeed(actions);

    const score =
      performanceStability * 0.4 +
      strategicMaintenance * 0.3 +
      errorScore * 0.2 +
      recoverySpeed * 0.1;

    const confidence = Math.min(highStress.length / 10, 1);

    return {
      traitId: 'stress_vulnerability',
      score: Math.round(score * 100) / 100,
      confidence: Math.round(confidence * 100) / 100,
      metrics: {
        performanceStability,
        strategicMaintenance,
        errorRate: errorScore,
        recoverySpeed,
      },
      sessionId: session.sessionId,
      computedAt: Date.now(),
    };
  }

  // Helper functions
  private static calculateImprovementRate(_attempts: unknown[]): number {
    // Placeholder - would calculate slope of error rate over time
    return 75; // TODO: Implement based on actual game data structure
  }

  private static calculateAdaptationSpeed(_attempts: unknown[]): number {
    // Placeholder - would measure how quickly player adapts to pattern changes
    return 70; // TODO: Implement
  }

  private static calculatePeakPerformance(_attempts: unknown[]): number {
    // Placeholder - would find best accuracy achieved
    return 85; // TODO: Implement
  }

  private static calculateLearningEfficiency(_attempts: unknown[]): number {
    // Placeholder - would calculate improvement per attempt
    return 80; // TODO: Implement
  }

  private static calculateAccuracy(_events: unknown[]): number {
    // Placeholder - would calculate % correct actions
    return 75; // TODO: Implement
  }

  private static calculateRecoverySpeed(_events: unknown[]): number {
    // Placeholder - would measure time to return to baseline
    return 70; // TODO: Implement
  }

  private static calculateStdDev(values: number[]): number {
    if (values.length === 0) return 0;
    const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
    const squaredDiffs = values.map((v) => Math.pow(v - mean, 2));
    const avgSquaredDiff = squaredDiffs.reduce((sum, v) => sum + v, 0) / values.length;
    return Math.sqrt(avgSquaredDiff);
  }
}

