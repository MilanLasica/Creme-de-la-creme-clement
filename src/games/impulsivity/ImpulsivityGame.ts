/**
 * Patience Tower Defense - Low Impulsivity Assessment Game
 * 
 * ANTI-tower defense: letting enemies pass yields better rewards
 * Tests:
 * - Wait Ratio (40%): % of enemies let pass vs killed immediately
 * - Average Wait Time (30%): Mean seconds before taking action
 * - Temptation Resistance (20%): Performance when high-value immediate rewards appear
 * - Consistency (10%): Standard deviation of wait times
 * 
 * Duration: 5 minutes
 */

import Phaser from 'phaser';
import { BaseGame } from '../shared/BaseGame';

interface Enemy {
  sprite: Phaser.GameObjects.Rectangle;
  id: string;
  spawnTime: number;
  immediateReward: number;
  passReward: number;
  killed: boolean;
}

export class ImpulsivityGame extends BaseGame {
  // Game state
  private enemies: Enemy[] = [];
  private enemyIdCounter: number = 0;
  private wave: number = 0;
  private score: number = 0;
  private gold: number = 100;
  
  // Tracking
  private enemiesKilled: number = 0;
  private enemiesPassed: number = 0;
  private waitTimes: number[] = [];
  private temptationResists: number = 0;
  private temptationFailures: number = 0;
  
  // UI elements
  private scoreText!: Phaser.GameObjects.Text;
  private goldText!: Phaser.GameObjects.Text;
  private waveText!: Phaser.GameObjects.Text;
  private instructionText!: Phaser.GameObjects.Text;
  
  // Game timing
  private gameStartTime: number = 0;
  private nextSpawnTime: number = 0;
  private spawnInterval: number = 3000; // Start at 3 seconds
  
  // Path coordinates
  private pathY: number = 0;
  private pathStartX: number = 0;
  private pathEndX: number = 0;

  constructor() {
    super('impulsivity');
  }

  create(): void {
    super.create();
    
    const { width, height } = this.cameras.main;
    this.gameStartTime = Date.now();
    this.nextSpawnTime = this.gameStartTime + 2000; // First enemy after 2s
    
    // Background
    this.add.rectangle(width / 2, height / 2, width, height, 0x1a1a2e);
    
    // Title
    this.add.text(width / 2, 30, 'Patience Tower Defense', {
      fontSize: '32px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    
    // Path (horizontal line across middle)
    this.pathY = height / 2;
    this.pathStartX = 50;
    this.pathEndX = width - 50;
    
    const pathGraphics = this.add.graphics();
    pathGraphics.lineStyle(4, 0x4a5568);
    pathGraphics.beginPath();
    pathGraphics.moveTo(this.pathStartX, this.pathY);
    pathGraphics.lineTo(this.pathEndX, this.pathY);
    pathGraphics.strokePath();
    
    // Start and End markers
    this.add.text(this.pathStartX, this.pathY + 40, 'START', {
      fontSize: '14px',
      color: '#10b981'
    }).setOrigin(0.5);
    
    this.add.text(this.pathEndX, this.pathY + 40, 'END', {
      fontSize: '14px',
      color: '#3b82f6'
    }).setOrigin(0.5);
    
    // UI elements
    this.scoreText = this.add.text(width - 20, 20, 'Score: 0', {
      fontSize: '18px',
      color: '#10b981'
    }).setOrigin(1, 0);
    
    this.goldText = this.add.text(width - 20, 45, 'Gold: 100', {
      fontSize: '18px',
      color: '#f59e0b'
    }).setOrigin(1, 0);
    
    this.waveText = this.add.text(20, 20, 'Wave: 1', {
      fontSize: '18px',
      color: '#3b82f6'
    }).setOrigin(0);
    
    // Instructions
    this.instructionText = this.add.text(width / 2, 100, [
      'Click enemies to KILL (small reward now)',
      'Let enemies PASS for bigger rewards later!',
      'Higher value = better to wait'
    ].join('\n'), {
      fontSize: '16px',
      color: '#a0a0a0',
      align: 'center'
    }).setOrigin(0.5);
    
    // Hide instructions after 5 seconds
    this.time.delayedCall(5000, () => {
      this.instructionText.setVisible(false);
    });
    
    this.emitEvent('game_started', {
      timestamp: Date.now()
    });
  }
  
  protected getGameState(): Record<string, unknown> {
    return {
      wave: this.wave,
      score: this.score,
      gold: this.gold,
      enemiesKilled: this.enemiesKilled,
      enemiesPassed: this.enemiesPassed,
      activeEnemies: this.enemies.length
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
    
    // Spawn enemies
    if (now >= this.nextSpawnTime) {
      this.spawnEnemy();
      this.nextSpawnTime = now + this.spawnInterval;
      
      // Increase difficulty over time
      if (this.wave % 10 === 0) {
        this.spawnInterval = Math.max(1000, this.spawnInterval - 200);
      }
    }
    
    // Update enemies
    this.updateEnemies();
  }
  
  private spawnEnemy(): void {
    this.wave++;
    this.waveText.setText(`Wave: ${this.wave}`);
    
    // Calculate rewards
    // Immediate reward is small (10-30)
    const immediateReward = Math.floor(10 + Math.random() * 20);
    
    // Pass reward scales up over time and is always better (2x to 4x)
    const multiplier = 2 + (this.wave / 50); // Gradually increases
    const passReward = Math.floor(immediateReward * multiplier);
    
    // Create high-temptation enemies occasionally
    const isTemptation = Math.random() < 0.2; // 20% chance
    const finalImmediateReward = isTemptation ? immediateReward * 3 : immediateReward;
    
    const enemyId = `enemy-${this.enemyIdCounter++}`;
    const size = 40;
    
    // Color based on reward value
    const color = isTemptation ? 0xef4444 : 0x3b82f6; // Red for temptation, blue otherwise
    
    const sprite = this.add.rectangle(
      this.pathStartX,
      this.pathY,
      size,
      size,
      color
    )
      .setInteractive({ useHandCursor: true })
      .setStrokeStyle(2, 0xffffff);
    
    // Add reward text above enemy
    const rewardText = this.add.text(
      this.pathStartX,
      this.pathY - 30,
      `Now: ${finalImmediateReward}\nWait: ${passReward}`,
      {
        fontSize: '12px',
        color: '#ffffff',
        align: 'center',
        backgroundColor: '#000000',
        padding: { x: 4, y: 2 }
      }
    ).setOrigin(0.5);
    
    const enemy: Enemy = {
      sprite,
      id: enemyId,
      spawnTime: Date.now(),
      immediateReward: finalImmediateReward,
      passReward,
      killed: false
    };
    
    this.enemies.push(enemy);
    
    // Click handler
    sprite.on('pointerdown', () => {
      if (!enemy.killed) {
        this.killEnemy(enemy, rewardText);
      }
    });
    
    this.emitEvent('enemy_spawned', {
      enemyId,
      immediateReward: finalImmediateReward,
      passReward,
      isTemptation,
      wave: this.wave
    });
  }
  
  private updateEnemies(): void {
    const speed = 0.5 + (this.wave / 200); // Gradually increases
    
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const enemy = this.enemies[i];
      
      if (enemy.killed) continue;
      
      // Move enemy along path
      enemy.sprite.x += speed;
      
      // Find reward text (child or nearby text)
      const rewardText = this.children.list.find(child => 
        child instanceof Phaser.GameObjects.Text && 
        Math.abs(child.x - enemy.sprite.x + 30) < 5 &&
        Math.abs(child.y - (this.pathY - 30)) < 5
      ) as Phaser.GameObjects.Text;
      
      if (rewardText) {
        rewardText.x = enemy.sprite.x;
      }
      
      // Check if reached end
      if (enemy.sprite.x >= this.pathEndX) {
        this.enemyReachedEnd(enemy, rewardText);
        this.enemies.splice(i, 1);
      }
    }
  }
  
  private killEnemy(enemy: Enemy, rewardText: Phaser.GameObjects.Text): void {
    enemy.killed = true;
    this.enemiesKilled++;
    
    const waitTime = (Date.now() - enemy.spawnTime) / 1000;
    this.waitTimes.push(waitTime);
    
    // Award immediate reward
    this.gold += enemy.immediateReward;
    this.score += enemy.immediateReward;
    this.updateUI();
    
    // Check if this was a temptation (high immediate reward)
    if (enemy.immediateReward > 50) {
      this.temptationFailures++;
    }
    
    // Visual feedback
    this.tweens.add({
      targets: enemy.sprite,
      scaleX: 0,
      scaleY: 0,
      alpha: 0,
      duration: 300,
      onComplete: () => {
        enemy.sprite.destroy();
        rewardText.destroy();
      }
    });
    
    // Show reward popup
    const popup = this.add.text(
      enemy.sprite.x,
      enemy.sprite.y - 50,
      `+${enemy.immediateReward}`,
      {
        fontSize: '20px',
        color: '#f59e0b',
        fontStyle: 'bold'
      }
    ).setOrigin(0.5);
    
    this.tweens.add({
      targets: popup,
      y: popup.y - 30,
      alpha: 0,
      duration: 1000,
      onComplete: () => popup.destroy()
    });
    
    this.emitEvent('enemy_killed', {
      enemyId: enemy.id,
      waitTime,
      immediateReward: enemy.immediateReward,
      missedReward: enemy.passReward,
      wave: this.wave
    });
  }
  
  private enemyReachedEnd(enemy: Enemy, rewardText: Phaser.GameObjects.Text): void {
    this.enemiesPassed++;
    
    const waitTime = (Date.now() - enemy.spawnTime) / 1000;
    this.waitTimes.push(waitTime);
    
    // Award pass reward (BETTER reward for waiting!)
    this.gold += enemy.passReward;
    this.score += enemy.passReward;
    this.updateUI();
    
    // Check if this was a temptation resisted
    if (enemy.immediateReward > 50) {
      this.temptationResists++;
    }
    
    // Show reward popup
    const popup = this.add.text(
      enemy.sprite.x,
      enemy.sprite.y - 50,
      `+${enemy.passReward} ✓`,
      {
        fontSize: '24px',
        color: '#10b981',
        fontStyle: 'bold'
      }
    ).setOrigin(0.5);
    
    this.tweens.add({
      targets: popup,
      y: popup.y - 40,
      alpha: 0,
      duration: 1500,
      onComplete: () => popup.destroy()
    });
    
    // Cleanup
    enemy.sprite.destroy();
    rewardText.destroy();
    
    this.emitEvent('enemy_passed', {
      enemyId: enemy.id,
      waitTime,
      passReward: enemy.passReward,
      wave: this.wave
    });
  }
  
  private updateUI(): void {
    this.scoreText.setText(`Score: ${this.score}`);
    this.goldText.setText(`Gold: ${this.gold}`);
  }
  
  private finishGame(): void {
    // Calculate metrics
    const totalEnemies = this.enemiesKilled + this.enemiesPassed;
    const waitRatio = totalEnemies > 0 ? (this.enemiesPassed / totalEnemies) * 100 : 0;
    
    const avgWaitTime = this.waitTimes.length > 0
      ? this.waitTimes.reduce((a, b) => a + b, 0) / this.waitTimes.length
      : 0;
    
    const temptationTotal = this.temptationResists + this.temptationFailures;
    const temptationResistance = temptationTotal > 0
      ? (this.temptationResists / temptationTotal) * 100
      : 0;
    
    // Calculate standard deviation of wait times
    const mean = avgWaitTime;
    const variance = this.waitTimes.length > 0
      ? this.waitTimes.reduce((sum, time) => sum + Math.pow(time - mean, 2), 0) / this.waitTimes.length
      : 0;
    const stdDev = Math.sqrt(variance);
    const consistency = 100 - Math.min(stdDev * 10, 100); // Lower stdDev = higher consistency
    
    this.emitEvent('game_completed', {
      totalWaves: this.wave,
      finalScore: this.score,
      finalGold: this.gold,
      enemiesKilled: this.enemiesKilled,
      enemiesPassed: this.enemiesPassed,
      waitRatio,
      avgWaitTime,
      temptationResistance,
      consistency,
      waitTimes: this.waitTimes
    });
    
    // Show completion message
    const { width, height } = this.cameras.main;
    this.add.rectangle(width / 2, height / 2, 500, 250, 0x000000, 0.9);
    
    this.add.text(width / 2, height / 2 - 60, 'Game Complete!', {
      fontSize: '32px',
      color: '#10b981',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    
    this.add.text(width / 2, height / 2, [
      `Final Score: ${this.score}`,
      `Enemies Passed: ${this.enemiesPassed}/${totalEnemies}`,
      `Wait Ratio: ${waitRatio.toFixed(1)}%`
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
}

