import Phaser from 'phaser';

import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameDimensions';
import { INPUT_IGNORE_TOP_HEIGHT } from '../config/gameplayConfig';

const LEFT = -1;
const NONE = 0;
const RIGHT = 1;

type Direction = typeof LEFT | typeof NONE | typeof RIGHT;

export class PlayerInputController {
  private pointerDirection: Direction = NONE;
  private keyboardDirection: Direction = NONE;
  private readonly leftFeedback: Phaser.GameObjects.Rectangle;
  private readonly rightFeedback: Phaser.GameObjects.Rectangle;

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    if (event.key === 'ArrowLeft') {
      this.keyboardDirection = LEFT;
      event.preventDefault();
    }

    if (event.key === 'ArrowRight') {
      this.keyboardDirection = RIGHT;
      event.preventDefault();
    }
  };

  private readonly handleKeyUp = (event: KeyboardEvent): void => {
    if (event.key === 'ArrowLeft' && this.keyboardDirection === LEFT) {
      this.keyboardDirection = NONE;
      event.preventDefault();
    }

    if (event.key === 'ArrowRight' && this.keyboardDirection === RIGHT) {
      this.keyboardDirection = NONE;
      event.preventDefault();
    }
  };

  constructor(private readonly scene: Phaser.Scene) {
    this.leftFeedback = this.createFeedbackZone(GAME_WIDTH / 4);
    this.rightFeedback = this.createFeedbackZone((GAME_WIDTH / 4) * 3);

    this.scene.input.on('pointerdown', this.handlePointerDown, this);
    this.scene.input.on('pointermove', this.handlePointerMove, this);
    this.scene.input.on('pointerup', this.handlePointerUp, this);
    this.scene.input.on('pointerupoutside', this.handlePointerUp, this);

    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);

    this.scene.events.once('shutdown', this.destroy, this);
    this.scene.events.once('destroy', this.destroy, this);
  }

  getDirection(): Direction {
    return this.pointerDirection !== NONE ? this.pointerDirection : this.keyboardDirection;
  }

  destroy(): void {
    this.scene.input.off('pointerdown', this.handlePointerDown, this);
    this.scene.input.off('pointermove', this.handlePointerMove, this);
    this.scene.input.off('pointerup', this.handlePointerUp, this);
    this.scene.input.off('pointerupoutside', this.handlePointerUp, this);

    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
  }

  private createFeedbackZone(x: number): Phaser.GameObjects.Rectangle {
    const height = GAME_HEIGHT - INPUT_IGNORE_TOP_HEIGHT;
    const zone = this.scene.add.rectangle(
      x,
      INPUT_IGNORE_TOP_HEIGHT + height / 2,
      GAME_WIDTH / 2,
      height,
      0x38bdf8,
      0.14,
    );

    zone.setVisible(false);
    zone.setDepth(20);

    return zone;
  }

  private readonly handlePointerDown = (pointer: Phaser.Input.Pointer): void => {
    this.setPointerDirection(pointer);
  };

  private readonly handlePointerMove = (pointer: Phaser.Input.Pointer): void => {
    if (pointer.isDown) {
      this.setPointerDirection(pointer);
    }
  };

  private readonly handlePointerUp = (): void => {
    this.pointerDirection = NONE;
    this.updateFeedback();
  };

  private setPointerDirection(pointer: Phaser.Input.Pointer): void {
    if (pointer.y < INPUT_IGNORE_TOP_HEIGHT) {
      this.pointerDirection = NONE;
      this.updateFeedback();
      return;
    }

    this.pointerDirection = pointer.x < GAME_WIDTH / 2 ? LEFT : RIGHT;
    this.updateFeedback();
  }

  private updateFeedback(): void {
    this.leftFeedback.setVisible(this.pointerDirection === LEFT);
    this.rightFeedback.setVisible(this.pointerDirection === RIGHT);
  }
}
