import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload(): void {
    // 향후 이미지, 스프라이트 시트, 사운드 에셋을 이곳에서 불러온다.
    // 현재 단계에서는 외부 에셋을 추가하지 않는다.
  }

  create(): void {
    this.scene.start('StartScene');
  }
}
