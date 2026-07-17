import Phaser from 'phaser';

import { PlaceholderGraphics } from '../game/PlaceholderGraphics';
import { Hud } from '../ui/Hud';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  create(): void {
    this.cameras.main.setBackgroundColor(0x020617);

    PlaceholderGraphics.createRoad(this);
    PlaceholderGraphics.createPlayerBike(this);
    new Hud(this);
  }
}
