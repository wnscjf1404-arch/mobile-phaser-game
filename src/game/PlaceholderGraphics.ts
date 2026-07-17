import Phaser from 'phaser';

import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameDimensions';
import { ROAD_CENTER_X, ROAD_WIDTH } from '../config/gameplayConfig';

export class PlaceholderGraphics {
  static createRoad(scene: Phaser.Scene): Phaser.GameObjects.Container {
    const roadWidth = ROAD_WIDTH;
    const roadX = ROAD_CENTER_X;

    const container = scene.add.container(0, 0);

    const background = scene.add.rectangle(
      roadX,
      GAME_HEIGHT / 2,
      roadWidth,
      GAME_HEIGHT,
      0x1f2937,
    );
    const shoulderLeft = scene.add.rectangle(
      roadX - roadWidth / 2 - 18,
      GAME_HEIGHT / 2,
      36,
      GAME_HEIGHT,
      0x111827,
    );
    const shoulderRight = scene.add.rectangle(
      roadX + roadWidth / 2 + 18,
      GAME_HEIGHT / 2,
      36,
      GAME_HEIGHT,
      0x111827,
    );
    const centerLane = scene.add.rectangle(
      roadX,
      GAME_HEIGHT / 2,
      4,
      GAME_HEIGHT - 48,
      0xfacc15,
      0.9,
    );

    container.add([shoulderLeft, shoulderRight, background, centerLane]);

    return container;
  }

  static createPlayerBike(scene: Phaser.Scene): Phaser.GameObjects.Container {
    const x = GAME_WIDTH / 2;
    const y = GAME_HEIGHT - 96;
    const container = scene.add.container(x, y);

    const body = scene.add.rectangle(0, 0, 30, 54, 0x38bdf8);
    const handle = scene.add.rectangle(0, -28, 42, 6, 0xe0f2fe);
    const wheelFront = scene.add.circle(0, -22, 7, 0x0f172a);
    const wheelBack = scene.add.circle(0, 24, 7, 0x0f172a);
    const label = scene.add.text(0, 44, 'PLAYER', {
      color: '#bfdbfe',
      fontFamily: 'Arial, sans-serif',
      fontSize: '10px',
    });
    label.setOrigin(0.5);

    container.add([body, handle, wheelFront, wheelBack, label]);

    return container;
  }

  static createStartButton(scene: Phaser.Scene): Phaser.GameObjects.Container {
    const container = scene.add.container(GAME_WIDTH / 2, 430);
    const background = scene.add.rectangle(0, 0, 180, 56, 0x38bdf8);
    background.setStrokeStyle(3, 0xe0f2fe);

    const label = scene.add.text(0, 0, '배달 시작', {
      color: '#082f49',
      fontFamily: 'Arial, sans-serif',
      fontSize: '22px',
      fontStyle: '700',
    });
    label.setOrigin(0.5);

    container.add([background, label]);
    container.setSize(180, 56);
    container.setInteractive({ useHandCursor: true });

    return container;
  }
}
