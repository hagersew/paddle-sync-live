import Phaser from 'phaser';

export interface GameState {
  paddleLeftY: number;
  paddleRightY: number;
  ballX: number;
  ballY: number;
  scoreLeft: number;
  scoreRight: number;
}

export class PingPongScene extends Phaser.Scene {
  private paddleLeft!: Phaser.GameObjects.Rectangle;
  private paddleRight!: Phaser.GameObjects.Rectangle;
  private ball!: Phaser.GameObjects.Arc;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wKey!: Phaser.Input.Keyboard.Key;
  private sKey!: Phaser.Input.Keyboard.Key;
  
  private onUpdateCallback?: (y: number) => void;
  private playerSide: 'left' | 'right' = 'left';
  private remoteState: GameState | null = null;

  constructor() {
    super('PingPongScene');
  }

  init(data: { side: 'left' | 'right', onUpdate: (y: number) => void }) {
    this.playerSide = data.side || 'left';
    this.onUpdateCallback = data.onUpdate;
  }

  create() {
    const { width, height } = this.scale;

    // Background
    this.add.rectangle(width / 2, height / 2, width, height, 0x111827);
    this.add.line(width / 2, 0, 0, 0, 0, height, 0x374151).setOrigin(0, 0);

    // Paddles
    this.paddleLeft = this.add.rectangle(40, height / 2, 15, 100, 0x3b82f6).setOrigin(0.5);
    this.paddleRight = this.add.rectangle(width - 40, height / 2, 15, 100, 0xef4444).setOrigin(0.5);

    // Ball
    this.ball = this.add.arc(width / 2, height / 2, 8, 0, 360, false, 0xffffff);

    // Controls
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.wKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.W);
    this.sKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.S);
  }

  updateState(state: GameState) {
    this.remoteState = state;
  }

  update() {
    const speed = 7;
    let moved = false;
    const paddle = this.playerSide === 'left' ? this.paddleLeft : this.paddleRight;

    if (this.cursors.up.isDown || this.wKey.isDown) {
      paddle.y = Math.max(50, paddle.y - speed);
      moved = true;
    } else if (this.cursors.down.isDown || this.sKey.isDown) {
      paddle.y = Math.min(this.scale.height - 50, paddle.y + speed);
      moved = true;
    }

    // Touch input for mobile
    if (this.input.activePointer.isDown) {
        paddle.y = Phaser.Math.Clamp(this.input.activePointer.y, 50, this.scale.height - 50);
        moved = true;
    }

    if (moved && this.onUpdateCallback) {
      this.onUpdateCallback(paddle.y);
    }

    // Sync from server state
    if (this.remoteState) {
      if (this.playerSide === 'left') {
        this.paddleRight.y = this.remoteState.paddleRightY;
      } else {
        this.paddleLeft.y = this.remoteState.paddleLeftY;
      }
      
      // Interpolate ball position for smoothness if needed, or snap for simplicity
      this.ball.x = this.remoteState.ballX;
      this.ball.y = this.remoteState.ballY;
    }
  }
}