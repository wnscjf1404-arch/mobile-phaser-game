import Phaser from 'phaser';

import { PlaceholderGraphics } from '../game/PlaceholderGraphics';
import { PlayerInputController } from '../game/PlayerInputController';
import { PlayerMover } from '../game/PlayerMover';
import { Hud } from '../ui/Hud';

export class GameScene extends Phaser.Scene {
  private inputController!: PlayerInputController;
  private playerMover!: PlayerMover;

  constructor() {
    super('GameScene');
  }

  create(): void {
    this.cameras.main.setBackgroundColor(0x020617);

    PlaceholderGraphics.createRoad(this);
    const player = PlaceholderGraphics.createPlayerBike(this);
    this.inputController = new PlayerInputController(this);
    this.playerMover = new PlayerMover(player);
    new Hud(this);
  }

  update(_time: number, delta: number): void {
    this.playerMover.update(delta, this.inputController.getDirection());
  }
}
