import Phaser from 'phaser';

import { PLAYER_MAX_X, PLAYER_MIN_X, PLAYER_MOVE_SPEED } from '../config/gameplayConfig';

export interface HorizontalMovable {
  x: number;
}

export class PlayerMover {
  constructor(private readonly target: HorizontalMovable) {}

  update(delta: number, direction: number): void {
    if (direction === 0) {
      return;
    }

    const distance = direction * PLAYER_MOVE_SPEED * (delta / 1000);
    this.target.x = Phaser.Math.Clamp(this.target.x + distance, PLAYER_MIN_X, PLAYER_MAX_X);
  }
}
