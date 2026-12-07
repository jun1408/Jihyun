import { ASSETS, MAPS, preloadImages } from '../assets/AssetCatalog.js';
import { playButtonClick } from '../../assets/audio/audio.js';

const COLORS = {
  forest: 0x5fa85b,
  sky: 0xf6e7b5,
  earth: 0x9a633f,
  night: 0x243a5e,
  orange: 0xe8753d,
};

export default class StartScene extends Phaser.Scene {
  constructor() {
    super('StartScene');
  }

  preload() {
    const sdk = window._oneStoreSDK;
    if (sdk) {
      sdk.setLoadingProgress(0);
      this.load.on('progress', (progress) => {
        sdk.setLoadingProgress(Math.floor(progress * 100));
      });
    }
    preloadImages(this);
    this.load.audio('bgm', 'assets/audio/bgm.mp3');
  }

  create() {
    if (typeof window._oneStoreRingerSilent === 'boolean') {
      this.sound.mute = window._oneStoreRingerSilent;
    }

    const sdk = window._oneStoreSDK;
    if (!sdk) {
      this.createStartScreen();
      return;
    }

    sdk.setLoadingProgress(100);
    sdk.startGameAsync()
      .then(() => this.createStartScreen())
      .catch((error) => {
        console.error('ONE store startGameAsync failed.', error);
        this.add.text(270, 480, '게임을 시작하지 못했습니다.', {
          color: '#F6E7B5',
          fontFamily: 'Pretendard, sans-serif',
          fontSize: '22px',
        }).setOrigin(0.5);
      });
  }

  createStartScreen() {
    this.cameras.main.setBackgroundColor(COLORS.sky);
    this.add.image(270, 480, MAPS[0].observerDay).setDisplaySize(540, 960);

    // 제목 카드 (네모칸 안에 제목과 부제 배치)
    const titleBox = this.add.graphics();
    titleBox.fillStyle(COLORS.sky, 0.92);
    titleBox.fillRoundedRect(40, 84, 460, 224, 20);
    titleBox.lineStyle(5, COLORS.earth, 1);
    titleBox.strokeRoundedRect(40, 84, 460, 224, 20);

    this.add.text(270, 164, '떡 하나 주면\n안 잡아먹지', {
      align: 'center',
      color: '#243A5E',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '34px',
      fontStyle: 'bold',
      lineSpacing: 8,
    }).setOrigin(0.5);

    this.add.text(270, 256, '10일간 숲을 지키고\n4개의 벽을 완성해 집을 만드세요!', {
      align: 'center',
      color: '#9A633F',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '17px',
      fontStyle: 'bold',
      lineSpacing: 6,
    }).setOrigin(0.5);

    // 사용 설명서 칸 (누르면 설명서 화면 표시)
    const manualBox = this.add.graphics();
    manualBox.fillStyle(COLORS.sky, 0.9);
    manualBox.fillRoundedRect(100, 346, 340, 108, 18);
    manualBox.lineStyle(4, COLORS.earth, 1);
    manualBox.strokeRoundedRect(100, 346, 340, 108, 18);

    this.add.text(270, 382, '사용 설명서', {
      color: '#243A5E',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '20px',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add.text(270, 424, '눌러서 게임 방법 보기', {
      align: 'center',
      color: '#9A633F',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '15px',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    const manualZone = this.add.zone(270, 400, 340, 108)
      .setInteractive({ useHandCursor: true });
    manualZone.on('pointerdown', () => {
      playButtonClick();
      this.openManualModal();
    });

    this.add.image(126, 620, ASSETS.baseCamp).setScale(0.32);
    this.add.image(430, 620, ASSETS.playerObserver).setScale(0.32);

    this.createStartButton();

    this.input.once('pointerdown', () => {
      const existing = this.sound.get('bgm');
      if (!existing) {
        this.sound.add('bgm', { loop: true, volume: 0.3 }).play();
      } else if (!existing.isPlaying) {
        existing.play();
      }
    });
  }

  openManualModal() {
    if (this.manualOverlay) return;
    const overlay = this.add.container(0, 0).setDepth(30);
    const dimmer = this.add.rectangle(270, 480, 540, 960, COLORS.night, 0.72)
      .setInteractive();
    const card = this.add.graphics();
    card.fillStyle(COLORS.sky, 1);
    card.fillRoundedRect(32, 160, 476, 600, 22);
    card.lineStyle(5, COLORS.earth, 1);
    card.strokeRoundedRect(32, 160, 476, 600, 22);

    const heading = this.add.text(270, 214, '사용 설명서', {
      color: '#243A5E',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '28px',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    const manualText = [
      '1. 동물과 나오면 대치해야 하며, 질 때마다 체력이 30씩 감소합니다. 이기면 능력치를 얻게 됩니다.',
      '',
      '2. 한 그루의 나무에서 떨어지는 열매로 체력을 보충할 수 있습니다.',
      '',
      '3. 나무를 클릭하면 나무가 떨어지고, 3개의 나무를 모으면 벽돌 1개를 완성할 수 있습니다.',
    ].join('\n');

    const body = this.add.text(270, 430, manualText, {
      color: '#243A5E',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '19px',
      lineSpacing: 10,
      wordWrap: { width: 412 },
    }).setOrigin(0.5);

    const closeBg = this.add.graphics();
    closeBg.fillStyle(COLORS.earth, 1);
    closeBg.fillRoundedRect(160, 666, 220, 64, 16);
    closeBg.fillStyle(COLORS.orange, 1);
    closeBg.fillRoundedRect(160, 660, 220, 64, 16);
    closeBg.lineStyle(4, COLORS.earth, 1);
    closeBg.strokeRoundedRect(160, 660, 220, 64, 16);

    const closeLabel = this.add.text(270, 692, '닫기', {
      color: '#F6E7B5',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '20px',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    const closeZone = this.add.zone(270, 692, 220, 64)
      .setInteractive({ useHandCursor: true });
    closeZone.on('pointerdown', () => {
      playButtonClick();
      overlay.destroy(true);
      this.manualOverlay = null;
    });

    overlay.add([dimmer, card, heading, body, closeBg, closeLabel, closeZone]);
    this.manualOverlay = overlay;
  }

  createStartButton() {
    const graphics = this.add.graphics();
    const x = 122;
    const y = 700;
    const width = 296;
    const height = 88;

    graphics.fillStyle(COLORS.earth, 1);
    graphics.fillRoundedRect(x, y + 8, width, height, 18);
    graphics.fillStyle(COLORS.orange, 1);
    graphics.fillRoundedRect(x, y, width, height, 18);
    graphics.lineStyle(5, COLORS.earth, 1);
    graphics.strokeRoundedRect(x, y, width, height, 18);

    this.add.text(270, y + height / 2, '시작', {
      color: '#F6E7B5',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '22px',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    const startButton = this.add.zone(270, y + height / 2, width, height)
      .setInteractive({ useHandCursor: true });

    startButton.on('pointerdown', () => {
      playButtonClick();
      this.scene.start('GameScene', { stage: 1 });
    });
  }
}
