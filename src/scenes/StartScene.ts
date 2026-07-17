import Phaser from 'phaser';

import { GAME_CENTER_X } from '../config/gameDimensions';
import { PlaceholderGraphics } from '../game/PlaceholderGraphics';

export class StartScene extends Phaser.Scene {
  constructor() {
    super('StartScene');
  }

  create(): void {
    this.cameras.main.setBackgroundColor(0x020617);

    this.add
      .text(GAME_CENTER_X, 170, '심야 택배 생존기', {
        color: '#f8fafc',
        fontFamily: 'Arial, sans-serif',
        fontSize: '34px',
        fontStyle: '700',
      })
      .setOrigin(0.5);

    this.add
      .text(GAME_CENTER_X, 222, '3분 안에 밤의 도로를 지나 목적지까지 도착하세요', {
        align: 'center',
        color: '#cbd5e1',
        fontFamily: 'Arial, sans-serif',
        fontSize: '16px',
        wordWrap: { width: 300 },
      })
      .setOrigin(0.5);

    const startButton = PlaceholderGraphics.createStartButton(this);
    startButton.on('pointerup', () => {
      this.scene.start('GameScene');
    });
  }
}
