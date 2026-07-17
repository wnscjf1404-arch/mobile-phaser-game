import Phaser from 'phaser';

import { GAME_WIDTH } from '../config/gameDimensions';

export class Hud {
  private readonly container: Phaser.GameObjects.Container;

  constructor(scene: Phaser.Scene) {
    this.container = scene.add.container(0, 0);
    this.createPanel(scene);
    this.createLabels(scene);
  }

  get gameObject(): Phaser.GameObjects.Container {
    return this.container;
  }

  private createPanel(scene: Phaser.Scene): void {
    const panel = scene.add.rectangle(GAME_WIDTH / 2, 28, GAME_WIDTH - 24, 42, 0x020617, 0.78);
    panel.setStrokeStyle(1, 0x475569);
    this.container.add(panel);
  }

  private createLabels(scene: Phaser.Scene): void {
    const textStyle: Phaser.Types.GameObjects.Text.TextStyle = {
      color: '#f8fafc',
      fontFamily: 'Arial, sans-serif',
      fontSize: '15px',
      fontStyle: '700',
    };

    const health = scene.add.text(24, 18, '체력 3', textStyle);
    const fuel = scene.add.text(GAME_WIDTH / 2, 18, '연료 100', textStyle);
    fuel.setOrigin(0.5, 0);
    const time = scene.add.text(GAME_WIDTH - 24, 18, '시간 3:00', textStyle);
    time.setOrigin(1, 0);

    this.container.add([health, fuel, time]);
  }
}
