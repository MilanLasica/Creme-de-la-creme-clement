/**
 * Chaos Control Center - Stress Vulnerability Assessment Game
 * 
 * Multitasking management game with progressive stressors
 * Tests:
 * - Performance Stability (40%): Decision quality doesn't degrade under pressure
 * - Strategic Maintenance (30%): Continues using strategy vs panic-reactions
 * - Error Rate Under Stress (20%): Accuracy when chaos increases
 * - Recovery Speed (10%): Quickly returns to baseline after disruptions
 * 
 * Duration: 5 minutes
 */

import Phaser from 'phaser';
import { BaseGame } from '../shared/BaseGame';

interface Task {
  id: string;
  type: 'button' | 'sequence' | 'choice';
  sprite: Phaser.GameObjects.Rectangle;
  text: Phaser.GameObjects.Text;
  createdAt: number;
  deadline: number;
  completed: boolean;
  x: number;
  y: number;
  correctAction?: string;
}

export class StressGame extends BaseGame {
  // Game state
  private tasks: Task[] = [];
  private taskIdCounter: number = 0;
  private score: number = 0;
  private tasksCompleted: number = 0;
  private errors: number = 0;
  private totalTasks: number = 0;
  
  // Tracking metrics
  private performanceByPressure: { low: number[]; medium: number[]; high: number[] } = {
    low: [],
    medium: [],
    high: []
  };
  private errorsByPhase: number[] = [0, 0, 0]; // Phase 1, 2, 3
  private reactionTimes: number[] = [];
  private currentPhase: number = 1;
  private disruptions: number = 0;
  private performanceAfterDisruption: number[] = [];
  
  // UI elements
  private scoreText!: Phaser.GameObjects.Text;
  private phaseText!: Phaser.GameObjects.Text;
  private stressText!: Phaser.GameObjects.Text;
  
  // Game timing
  private gameStartTime: number = 0;
  private nextTaskTime: number = 0;
  private taskInterval: number = 4000; // Start with 4 seconds between tasks
  private maxSimultaneousTasks: number = 2;
  
  // Task positions
  private taskPositions: Array<{ x: number; y: number; occupied: boolean }> = [];

  constructor() {
    super('stress_vulnerability');
  }

  create(): void {
    super.create();
    
    const { width, height } = this.cameras.main;
    this.gameStartTime = Date.now();
    this.nextTaskTime = this.gameStartTime + 2000;
    
    // Background
    this.add.rectangle(width / 2, height / 2, width, height, 0x1a1a2e);
    
    // Title
    this.add.text(width / 2, 30, 'Chaos Control Center', {
      fontSize: '32px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    
    // UI elements
    this.scoreText = this.add.text(width - 20, 20, 'Score: 0', {
      fontSize: '18px',
      color: '#10b981'
    }).setOrigin(1, 0);
    
    this.phaseText = this.add.text(20, 20, 'Phase: 1 (Calm)', {
      fontSize: '18px',
      color: '#3b82f6'
    }).setOrigin(0);
    
    this.stressText = this.add.text(20, 45, 'Stress: Low', {
      fontSize: '16px',
      color: '#10b981'
    }).setOrigin(0);
    
    // Instructions (will fade after 5 seconds)
    this.add.text(width / 2, 90, [
      'Complete tasks before they expire!',
      'Green = Click | Blue = Press keys | Yellow = Choose option',
      'Stay calm under pressure!'
    ].join('\n'), {
      fontSize: '14px',
      color: '#a0a0a0',
      align: 'center'
    }).setOrigin(0.5);
    
    // Setup task positions (3x2 grid)
    const startX = 100;
    const startY = 180;
    const gapX = 230;
    const gapY = 180;
    
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        this.taskPositions.push({
          x: startX + col * gapX,
          y: startY + row * gapY,
          occupied: false
        });
      }
    }
    
    // Setup keyboard input
    this.input.keyboard?.on('keydown', (event: KeyboardEvent) => {
      this.handleKeyPress(event.key);
    });
    
    this.emitEvent('game_started', {
      timestamp: Date.now()
    });
  }
  
  protected getGameState(): Record<string, unknown> {
    return {
      phase: this.currentPhase,
      score: this.score,
      tasksCompleted: this.tasksCompleted,
      errors: this.errors,
      activeTasks: this.tasks.length,
      stressLevel: this.getStressLevel()
    };
  }
  
  protected setupGame(): void {
    // Setup done in create()
  }
  
  protected updateGame(_time: number, _delta: number): void {
    const now = Date.now();
    const elapsed = now - this.gameStartTime;
    
    // Game ends after 5 minutes
    if (elapsed >= 300000) {
      this.finishGame();
      return;
    }
    
    // Phase progression
    if (elapsed >= 60000 && this.currentPhase === 1) {
      this.enterPhase(2);
    } else if (elapsed >= 180000 && this.currentPhase === 2) {
      this.enterPhase(3);
    }
    
    // Spawn tasks
    if (now >= this.nextTaskTime && this.tasks.length < this.maxSimultaneousTasks) {
      this.spawnTask();
      this.nextTaskTime = now + this.taskInterval;
    }
    
    // Random disruptions in phase 3
    if (this.currentPhase === 3 && Math.random() < 0.0005) {
      this.causeDisruption();
    }
    
    // Update tasks
    this.updateTasks();
  }
  
  private enterPhase(phase: number): void {
    this.currentPhase = phase;
    
    if (phase === 2) {
      this.phaseText.setText('Phase: 2 (Busy)');
      this.phaseText.setColor('#f59e0b');
      this.stressText.setText('Stress: Medium');
      this.stressText.setColor('#f59e0b');
      this.taskInterval = 2500;
      this.maxSimultaneousTasks = 3;
    } else if (phase === 3) {
      this.phaseText.setText('Phase: 3 (CHAOS)');
      this.phaseText.setColor('#ef4444');
      this.stressText.setText('Stress: HIGH');
      this.stressText.setColor('#ef4444');
      this.taskInterval = 1500;
      this.maxSimultaneousTasks = 4;
    }
    
    this.emitEvent('phase_changed', {
      phase,
      timestamp: Date.now()
    });
  }
  
  private getStressLevel(): 'low' | 'medium' | 'high' {
    if (this.currentPhase === 1) return 'low';
    if (this.currentPhase === 2) return 'medium';
    return 'high';
  }
  
  private spawnTask(): void {
    // Find available position
    const availablePositions = this.taskPositions.filter(p => !p.occupied);
    if (availablePositions.length === 0) return;
    
    const position = Phaser.Utils.Array.GetRandom(availablePositions);
    position.occupied = true;
    
    // Choose task type
    const types: Array<'button' | 'sequence' | 'choice'> = ['button', 'sequence', 'choice'];
    const type = Phaser.Utils.Array.GetRandom(types) as 'button' | 'sequence' | 'choice';
    
    const taskId = `task-${this.taskIdCounter++}`;
    const createdAt = Date.now();
    
    // Deadline based on phase (harder = shorter)
    const deadlineSeconds = this.currentPhase === 1 ? 8 : this.currentPhase === 2 ? 5 : 3;
    const deadline = createdAt + (deadlineSeconds * 1000);
    
    // Create task visuals
    const colors: Record<'button' | 'sequence' | 'choice', number> = {
      button: 0x10b981,  // Green
      sequence: 0x3b82f6, // Blue
      choice: 0xf59e0b   // Yellow
    };
    
    const sprite = this.add.rectangle(
      position.x,
      position.y,
      200,
      150,
      colors[type]
    )
      .setStrokeStyle(3, 0xffffff)
      .setInteractive({ useHandCursor: type === 'button' || type === 'choice' });
    
    let taskText = '';
    let correctAction = '';
    
    switch (type) {
      case 'button':
        taskText = 'CLICK ME!';
        correctAction = 'click';
        sprite.on('pointerdown', () => this.completeTask(taskId));
        break;
        
      case 'sequence':
        const key = Phaser.Utils.Array.GetRandom(['A', 'S', 'D']);
        taskText = `Press "${key}"`;
        correctAction = key;
        break;
        
      case 'choice':
        const option = Phaser.Utils.Array.GetRandom(['YES', 'NO']);
        taskText = `Choose:\n${option}`;
        correctAction = option;
        sprite.on('pointerdown', () => this.completeTask(taskId, option));
        break;
    }
    
    const text = this.add.text(position.x, position.y, taskText, {
      fontSize: '18px',
      color: '#ffffff',
      align: 'center',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    
    const task: Task = {
      id: taskId,
      type: type as 'button' | 'sequence' | 'choice',
      sprite,
      text,
      createdAt,
      deadline,
      completed: false,
      x: position.x,
      y: position.y,
      correctAction
    };
    
    this.tasks.push(task);
    this.totalTasks++;
    
    this.emitEvent('task_spawned', {
      taskId,
      type,
      phase: this.currentPhase,
      deadline: deadlineSeconds
    });
  }
  
  private updateTasks(): void {
    const now = Date.now();
    
    for (let i = this.tasks.length - 1; i >= 0; i--) {
      const task = this.tasks[i];
      
      if (task.completed) continue;
      
      // Check for expiration
      if (now >= task.deadline) {
        this.failTask(task);
        this.tasks.splice(i, 1);
        continue;
      }
      
      // Update timer visual (color fades to red as deadline approaches)
      const timeLeft = task.deadline - now;
      const totalTime = task.deadline - task.createdAt;
      const progress = timeLeft / totalTime;
      
      if (progress < 0.3) {
        task.sprite.setStrokeStyle(3, 0xef4444); // Red warning
      } else if (progress < 0.6) {
        task.sprite.setStrokeStyle(3, 0xf59e0b); // Yellow warning
      }
    }
  }
  
  private handleKeyPress(key: string): void {
    const upperKey = key.toUpperCase();
    
    // Find task that matches this key
    const task = this.tasks.find(
      t => !t.completed && t.type === 'sequence' && t.correctAction === upperKey
    );
    
    if (task) {
      this.completeTask(task.id);
    }
  }
  
  private completeTask(taskId: string, choice?: string): void {
    const taskIndex = this.tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) return;
    
    const task = this.tasks[taskIndex];
    if (task.completed) return;
    
    // Validate choice tasks
    if (task.type === 'choice' && choice !== task.correctAction) {
      return; // Wrong choice, don't complete
    }
    
    const reactionTime = Date.now() - task.createdAt;
    this.reactionTimes.push(reactionTime);
    
    task.completed = true;
    this.tasksCompleted++;
    this.score += 100;
    this.updateUI();
    
    // Track performance by stress level
    const stressLevel = this.getStressLevel();
    this.performanceByPressure[stressLevel].push(1); // Success
    
    // Visual feedback
    this.tweens.add({
      targets: [task.sprite, task.text],
      scaleX: 0,
      scaleY: 0,
      alpha: 0,
      duration: 200,
      onComplete: () => {
        task.sprite.destroy();
        task.text.destroy();
        
        // Free up position
        const pos = this.taskPositions.find(p => p.x === task.x && p.y === task.y);
        if (pos) pos.occupied = false;
      }
    });
    
    // Show success popup
    const popup = this.add.text(task.x, task.y, '✓ +100', {
      fontSize: '24px',
      color: '#10b981',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    
    this.tweens.add({
      targets: popup,
      y: popup.y - 40,
      alpha: 0,
      duration: 1000,
      onComplete: () => popup.destroy()
    });
    
    this.emitEvent('task_completed', {
      taskId,
      reactionTime,
      phase: this.currentPhase,
      stressLevel
    });
    
    this.tasks.splice(taskIndex, 1);
  }
  
  private failTask(task: Task): void {
    this.errors++;
    this.errorsByPhase[this.currentPhase - 1]++;
    
    const stressLevel = this.getStressLevel();
    this.performanceByPressure[stressLevel].push(0); // Failure
    
    // Visual feedback
    task.sprite.setFillStyle(0xef4444);
    
    this.tweens.add({
      targets: [task.sprite, task.text],
      scaleX: 0,
      scaleY: 0,
      alpha: 0,
      duration: 300,
      onComplete: () => {
        task.sprite.destroy();
        task.text.destroy();
        
        // Free up position
        const pos = this.taskPositions.find(p => p.x === task.x && p.y === task.y);
        if (pos) pos.occupied = false;
      }
    });
    
    // Show failure popup
    const popup = this.add.text(task.x, task.y, '✗ EXPIRED', {
      fontSize: '20px',
      color: '#ef4444',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    
    this.tweens.add({
      targets: popup,
      y: popup.y - 40,
      alpha: 0,
      duration: 1000,
      onComplete: () => popup.destroy()
    });
    
    this.emitEvent('task_failed', {
      taskId: task.id,
      phase: this.currentPhase,
      stressLevel
    });
  }
  
  private causeDisruption(): void {
    this.disruptions++;
    
    // Flash screen
    const { width, height } = this.cameras.main;
    const flash = this.add.rectangle(width / 2, height / 2, width, height, 0xff0000, 0.3);
    
    this.tweens.add({
      targets: flash,
      alpha: 0,
      duration: 500,
      onComplete: () => flash.destroy()
    });
    
    // Show disruption text
    const disruptionText = this.add.text(width / 2, height / 2, '⚠️ SYSTEM ALERT ⚠️', {
      fontSize: '40px',
      color: '#ef4444',
      fontStyle: 'bold',
      backgroundColor: '#000000',
      padding: { x: 20, y: 10 }
    }).setOrigin(0.5);
    
    this.tweens.add({
      targets: disruptionText,
      alpha: 0,
      duration: 1500,
      delay: 500,
      onComplete: () => disruptionText.destroy()
    });
    
    // Add extra task immediately
    this.spawnTask();
    
    this.emitEvent('disruption_occurred', {
      timestamp: Date.now(),
      phase: this.currentPhase
    });
  }
  
  private updateUI(): void {
    this.scoreText.setText(`Score: ${this.score}`);
  }
  
  private finishGame(): void {
    // Calculate final metrics
    const performanceStability = this.calculatePerformanceStability();
    const strategicMaintenance = this.calculateStrategicMaintenance();
    const errorRateUnderStress = this.calculateErrorRateUnderStress();
    const recoverySpeed = this.calculateRecoverySpeed();
    
    this.emitEvent('game_completed', {
      finalScore: this.score,
      tasksCompleted: this.tasksCompleted,
      totalTasks: this.totalTasks,
      errors: this.errors,
      disruptions: this.disruptions,
      performanceStability,
      strategicMaintenance,
      errorRateUnderStress,
      recoverySpeed,
      performanceByPressure: this.performanceByPressure,
      errorsByPhase: this.errorsByPhase
    });
    
    // Show completion message
    const { width, height } = this.cameras.main;
    this.add.rectangle(width / 2, height / 2, 500, 300, 0x000000, 0.9);
    
    this.add.text(width / 2, height / 2 - 80, 'Mission Complete!', {
      fontSize: '36px',
      color: '#10b981',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    
    const successRate = ((this.tasksCompleted / this.totalTasks) * 100).toFixed(1);
    
    this.add.text(width / 2, height / 2, [
      `Final Score: ${this.score}`,
      `Tasks Completed: ${this.tasksCompleted}/${this.totalTasks}`,
      `Success Rate: ${successRate}%`,
      `Errors: ${this.errors}`
    ].join('\n'), {
      fontSize: '18px',
      color: '#ffffff',
      align: 'center',
      lineSpacing: 10
    }).setOrigin(0.5);
    
    // Complete game
    this.time.delayedCall(3000, () => {
      this.completeGame(this.score);
    });
  }
  
  private calculatePerformanceStability(): number {
    // Compare performance across stress levels
    const lowPerf = this.calculateAccuracy(this.performanceByPressure.low);
    const medPerf = this.calculateAccuracy(this.performanceByPressure.medium);
    const highPerf = this.calculateAccuracy(this.performanceByPressure.high);
    
    // High stability = minimal performance drop
    const avgPerf = (lowPerf + medPerf + highPerf) / 3;
    const variance = Math.pow(lowPerf - avgPerf, 2) + 
                     Math.pow(medPerf - avgPerf, 2) + 
                     Math.pow(highPerf - avgPerf, 2);
    
    // Lower variance = higher stability
    return Math.max(0, Math.min(100, 100 - (variance / 3)));
  }
  
  private calculateStrategicMaintenance(): number {
    // Based on consistent reaction times (not panicking)
    if (this.reactionTimes.length === 0) return 50;
    
    const mean = this.reactionTimes.reduce((a, b) => a + b, 0) / this.reactionTimes.length;
    const variance = this.reactionTimes.reduce((sum, time) => 
      sum + Math.pow(time - mean, 2), 0) / this.reactionTimes.length;
    const stdDev = Math.sqrt(variance);
    
    // Low stdDev = consistent strategy
    return Math.max(0, Math.min(100, 100 - (stdDev / 100)));
  }
  
  private calculateErrorRateUnderStress(): number {
    // Error rate in high stress phase
    const highStressErrors = this.errorsByPhase[2];
    const highStressTasks = this.performanceByPressure.high.length;
    
    if (highStressTasks === 0) return 50;
    
    const errorRate = highStressErrors / highStressTasks;
    return Math.max(0, Math.min(100, (1 - errorRate) * 100));
  }
  
  private calculateRecoverySpeed(): number {
    // Performance immediately after disruptions
    if (this.performanceAfterDisruption.length === 0) return 50;
    
    const avgRecovery = this.performanceAfterDisruption.reduce((a, b) => a + b, 0) / 
                        this.performanceAfterDisruption.length;
    
    return avgRecovery * 100;
  }
  
  private calculateAccuracy(performances: number[]): number {
    if (performances.length === 0) return 0;
    const successes = performances.filter(p => p === 1).length;
    return (successes / performances.length) * 100;
  }
}

