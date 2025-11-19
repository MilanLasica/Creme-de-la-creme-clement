/**
 * Pattern Master - Competence Assessment Game
 * 
 * Progressive pattern recognition challenge that tests:
 * - Improvement Rate (40%): Slope of performance over time
 * - Adaptation Speed (30%): How quickly player adjusts to new patterns
 * - Peak Performance (20%): Best accuracy achieved
 * - Learning Efficiency (10%): Improvement per attempt
 * 
 * Duration: 5 minutes
 */

import Phaser from 'phaser';
import { BaseGame } from '../shared/BaseGame';

interface PatternButton {
  sprite: Phaser.GameObjects.Rectangle;
  index: number;
  color: number;
  flashTween?: Phaser.Tweens.Tween;
}

export class CompetenceGame extends BaseGame {
  // Game state
  private buttons: PatternButton[] = [];
  private currentPattern: number[] = [];
  private playerPattern: number[] = [];
  private round: number = 0;
  private score: number = 0;
  private streak: number = 0;
  private errors: number = 0;
  private roundStartTime: number = 0;
  
  // Performance tracking
  private roundAccuracy: number[] = [];
  private roundTimes: number[] = [];
  private patternType: 'sequential' | 'spatial' | 'rhythmic' = 'sequential';
  
  // UI elements
  private scoreText!: Phaser.GameObjects.Text;
  private roundText!: Phaser.GameObjects.Text;
  private instructionText!: Phaser.GameObjects.Text;
  private feedbackText!: Phaser.GameObjects.Text;
  
  // Game states
  private isShowingPattern: boolean = false;
  private isAwaitingInput: boolean = false;
  private gameStartTime: number = 0;

  constructor() {
    super('competence');
  }

  create(): void {
    super.create();
    
    const { width, height } = this.cameras.main;
    this.gameStartTime = Date.now();
    
    // Background
    this.add.rectangle(width / 2, height / 2, width, height, 0x1a1a2e);
    
    // Title
    this.add.text(width / 2, 40, 'Pattern Master', {
      fontSize: '36px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    
    // Score display
    this.scoreText = this.add.text(width - 20, 20, 'Score: 0', {
      fontSize: '20px',
      color: '#10b981'
    }).setOrigin(1, 0);
    
    // Round display
    this.roundText = this.add.text(20, 20, 'Round: 1', {
      fontSize: '20px',
      color: '#3b82f6'
    }).setOrigin(0);
    
    // Instruction text
    this.instructionText = this.add.text(width / 2, 100, '', {
      fontSize: '18px',
      color: '#a0a0a0',
      align: 'center'
    }).setOrigin(0.5);
    
    // Feedback text
    this.feedbackText = this.add.text(width / 2, height - 80, '', {
      fontSize: '24px',
      color: '#ffffff',
      align: 'center',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    
    // Create pattern buttons (4x4 grid)
    this.createButtons();
    
    // Start first round
    this.time.delayedCall(1000, () => {
      this.startRound();
    });
    
    // Track game start
    this.emitEvent('game_started', {
      timestamp: Date.now()
    });
  }
  
  private createButtons(): void {
    const { width, height } = this.cameras.main;
    const buttonSize = 80;
    const gap = 20;
    const gridSize = 4;
    const totalWidth = (buttonSize + gap) * gridSize - gap;
    const startX = (width - totalWidth) / 2 + buttonSize / 2;
    const startY = height / 2 - buttonSize - gap;
    
    const colors = [
      0x3b82f6, // Blue
      0x10b981, // Green
      0xf59e0b, // Yellow
      0xef4444, // Red
      0x8b5cf6, // Purple
      0xec4899, // Pink
      0x14b8a6, // Teal
      0xf97316, // Orange
      0x6366f1, // Indigo
      0x84cc16, // Lime
      0x06b6d4, // Cyan
      0xf43f5e, // Rose
      0xa855f7, // Violet
      0x22d3ee, // Sky
      0xeab308, // Amber
      0x64748b, // Slate
    ];
    
    let index = 0;
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        const x = startX + col * (buttonSize + gap);
        const y = startY + row * (buttonSize + gap);
        
        const button = this.add.rectangle(x, y, buttonSize, buttonSize, colors[index])
          .setInteractive({ useHandCursor: true })
          .setStrokeStyle(3, 0xffffff, 0.5);
        
        button.on('pointerdown', () => this.onButtonClick(index));
        button.on('pointerover', () => {
          if (!this.isShowingPattern && this.isAwaitingInput) {
            button.setStrokeStyle(4, 0xffffff, 1);
          }
        });
        button.on('pointerout', () => {
          button.setStrokeStyle(3, 0xffffff, 0.5);
        });
        
        this.buttons.push({
          sprite: button,
          index: index,
          color: colors[index]
        });
        
        index++;
      }
    }
  }
  
  private startRound(): void {
    this.round++;
    this.roundText.setText(`Round: ${this.round}`);
    this.playerPattern = [];
    this.roundStartTime = Date.now();
    
    // Change pattern type every 5 rounds
    if (this.round % 5 === 1 && this.round > 1) {
      this.patternType = this.round < 10 ? 'spatial' : 'rhythmic';
      
      this.emitEvent('pattern_type_changed', {
        newType: this.patternType,
        round: this.round
      });
    }
    
    // Generate pattern (length increases with rounds)
    const patternLength = Math.min(3 + Math.floor(this.round / 2), 12);
    this.currentPattern = this.generatePattern(patternLength);
    
    this.instructionText.setText('Watch carefully...');
    this.feedbackText.setText('');
    
    // Show pattern after brief delay
    this.time.delayedCall(800, () => {
      this.showPattern();
    });
    
    this.emitEvent('round_started', {
      round: this.round,
      patternLength: patternLength,
      patternType: this.patternType
    });
  }
  
  private generatePattern(length: number): number[] {
    const pattern: number[] = [];
    
    switch (this.patternType) {
      case 'sequential':
        // Simple sequential pattern
        for (let i = 0; i < length; i++) {
          pattern.push(Phaser.Math.Between(0, 15));
        }
        break;
        
      case 'spatial':
        // Spatial patterns (adjacent buttons)
        let current = Phaser.Math.Between(0, 15);
        pattern.push(current);
        for (let i = 1; i < length; i++) {
          const adjacent = this.getAdjacentButtons(current);
          current = Phaser.Utils.Array.GetRandom(adjacent);
          pattern.push(current);
        }
        break;
        
      case 'rhythmic':
        // Rhythmic patterns (repeating sequences)
        const baseSequence = [
          Phaser.Math.Between(0, 15),
          Phaser.Math.Between(0, 15),
          Phaser.Math.Between(0, 15)
        ];
        for (let i = 0; i < length; i++) {
          pattern.push(baseSequence[i % baseSequence.length]);
        }
        break;
    }
    
    return pattern;
  }
  
  private getAdjacentButtons(index: number): number[] {
    const row = Math.floor(index / 4);
    const col = index % 4;
    const adjacent: number[] = [];
    
    // Check all 4 directions
    if (row > 0) adjacent.push((row - 1) * 4 + col); // Up
    if (row < 3) adjacent.push((row + 1) * 4 + col); // Down
    if (col > 0) adjacent.push(row * 4 + (col - 1)); // Left
    if (col < 3) adjacent.push(row * 4 + (col + 1)); // Right
    
    return adjacent;
  }
  
  private showPattern(): void {
    this.isShowingPattern = true;
    this.isAwaitingInput = false;
    
    let delay = 0;
    const flashDuration = Math.max(400 - (this.round * 10), 200);
    const gapDuration = Math.max(300 - (this.round * 8), 150);
    
    this.currentPattern.forEach((buttonIndex) => {
      this.time.delayedCall(delay, () => {
        this.flashButton(buttonIndex, flashDuration);
      });
      delay += flashDuration + gapDuration;
    });
    
    // After pattern shown, allow input
    this.time.delayedCall(delay + 500, () => {
      this.isShowingPattern = false;
      this.isAwaitingInput = true;
      this.instructionText.setText('Repeat the pattern!');
    });
  }
  
  private flashButton(index: number, duration: number): void {
    const button = this.buttons[index];
    if (!button) return;
    
    // Flash animation
    button.flashTween = this.tweens.add({
      targets: button.sprite,
      scaleX: 1.2,
      scaleY: 1.2,
      alpha: 1,
      duration: duration / 2,
      yoyo: true,
      onComplete: () => {
        button.sprite.setScale(1);
      }
    });
    
    // Play sound (placeholder - would add actual sound)
    // this.sound.play('beep' + index);
  }
  
  private onButtonClick(index: number): void {
    if (!this.isAwaitingInput || this.isShowingPattern) return;
    
    // Flash the clicked button
    this.flashButton(index, 200);
    
    // Add to player pattern
    this.playerPattern.push(index);
    
    // Check if pattern is correct so far
    const isCorrect = this.currentPattern[this.playerPattern.length - 1] === index;
    
    if (!isCorrect) {
      // Wrong button!
      this.handleRoundEnd(false);
      return;
    }
    
    // Check if pattern complete
    if (this.playerPattern.length === this.currentPattern.length) {
      this.handleRoundEnd(true);
    }
  }
  
  private handleRoundEnd(success: boolean): void {
    this.isAwaitingInput = false;
    const roundTime = Date.now() - this.roundStartTime;
    
    if (success) {
      // Success!
      this.streak++;
      const points = 100 + (this.streak * 10);
      this.score += points;
      this.scoreText.setText(`Score: ${this.score}`);
      
      this.feedbackText.setText(`✓ Perfect! +${points}`);
      this.feedbackText.setColor('#10b981');
      
      // Track metrics
      this.roundAccuracy.push(100);
      this.roundTimes.push(roundTime);
      
      this.emitEvent('round_completed', {
        round: this.round,
        success: true,
        streak: this.streak,
        patternLength: this.currentPattern.length,
        timeMs: roundTime,
        score: this.score
      });
      
      // Next round
      this.time.delayedCall(1500, () => {
        this.startRound();
      });
      
    } else {
      // Failure
      this.streak = 0;
      this.errors++;
      
      const accuracy = (this.playerPattern.length / this.currentPattern.length) * 100;
      this.roundAccuracy.push(accuracy);
      this.roundTimes.push(roundTime);
      
      this.feedbackText.setText(`✗ Wrong! Try again`);
      this.feedbackText.setColor('#ef4444');
      
      this.emitEvent('round_failed', {
        round: this.round,
        success: false,
        errors: this.errors,
        accuracy: accuracy,
        correctSteps: this.playerPattern.length,
        totalSteps: this.currentPattern.length,
        timeMs: roundTime
      });
      
      // Retry same pattern
      this.time.delayedCall(2000, () => {
        this.startRound();
      });
    }
  }
  
  // Implement abstract methods from BaseGame
  protected getGameState(): Record<string, unknown> {
    return {
      round: this.round,
      score: this.score,
      streak: this.streak,
      errors: this.errors,
      patternType: this.patternType,
      isShowingPattern: this.isShowingPattern,
      isAwaitingInput: this.isAwaitingInput
    };
  }
  
  protected setupGame(): void {
    // Game setup is done in create() - this is a no-op for this game
  }
  
  protected updateGame(_time: number, _delta: number): void {
    // Check for game end (5 minutes = 300000ms)
    const elapsed = Date.now() - this.gameStartTime;
    if (elapsed >= 300000 && !this.isGameEnding) {
      this.finishGame();
    }
  }
  
  private isGameEnding = false;
  
  private finishGame(): void {
    if (this.isGameEnding) return;
    this.isGameEnding = true;
    
    this.isAwaitingInput = false;
    
    // Calculate final metrics
    const improvementRate = this.calculateImprovementRate();
    const adaptationSpeed = this.calculateAdaptationSpeed();
    const peakPerformance = Math.max(...this.roundAccuracy, 0);
    const learningEfficiency = this.calculateLearningEfficiency();
    
    this.emitEvent('game_completed', {
      totalRounds: this.round,
      finalScore: this.score,
      errors: this.errors,
      improvementRate,
      adaptationSpeed,
      peakPerformance,
      learningEfficiency,
      roundAccuracies: this.roundAccuracy
    });
    
    // Show completion message
    this.instructionText.setText('');
    this.feedbackText.setText('Game Complete!');
    this.feedbackText.setColor('#10b981');
    
    // Complete game using BaseGame method
    this.time.delayedCall(2000, () => {
      this.completeGame(this.score);
    });
  }
  
  private calculateImprovementRate(): number {
    if (this.roundAccuracy.length < 2) return 0;
    
    // Simple linear regression to find slope
    const n = this.roundAccuracy.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
    
    for (let i = 0; i < n; i++) {
      sumX += i;
      sumY += this.roundAccuracy[i];
      sumXY += i * this.roundAccuracy[i];
      sumX2 += i * i;
    }
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    
    // Normalize to 0-100 scale
    return Math.max(0, Math.min(100, 50 + slope * 10));
  }
  
  private calculateAdaptationSpeed(): number {
    // Check performance on rounds where pattern type changed
    const transitionRounds = [6, 11]; // Rounds after pattern change
    let adaptScore = 0;
    let count = 0;
    
    transitionRounds.forEach(round => {
      if (round < this.roundAccuracy.length) {
        adaptScore += this.roundAccuracy[round];
        count++;
      }
    });
    
    return count > 0 ? adaptScore / count : 50;
  }
  
  private calculateLearningEfficiency(): number {
    if (this.roundAccuracy.length < 2) return 0;
    
    // Average improvement per round
    const totalImprovement = this.roundAccuracy[this.roundAccuracy.length - 1] - this.roundAccuracy[0];
    const avgImprovement = totalImprovement / this.roundAccuracy.length;
    
    // Normalize to 0-100
    return Math.max(0, Math.min(100, 50 + avgImprovement));
  }
}
