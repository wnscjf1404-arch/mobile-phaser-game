import Phaser from 'phaser';

import { GAME_HEIGHT, GAME_WIDTH } from './gameDimensions';
import { BootScene } from '../scenes/BootScene';
import { GameScene } from '../scenes/GameScene';
import { StartScene } from '../scenes/StartScene';

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'app',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#020617',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, StartScene, GameScene],
};
