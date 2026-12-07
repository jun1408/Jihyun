import StartScene from './scenes/StartScene.js';
import GameScene from './scenes/GameScene.js';
import ResultScene from './scenes/ResultScene.js';

function createGame() {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: 540,
    height: 960,
    backgroundColor: '#1d2a22',
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    scene: [StartScene, GameScene, ResultScene],
  });
}

let game = null;
let booted = false;

document.addEventListener('onestore:pause', () => {
  if (!game) return;
  game.scene.getScenes(true).forEach((s) => s.scene.pause());
  game.sound.pauseAll();
});
document.addEventListener('onestore:resume', (event) => {
  if (!game) return;
  const ringerSilent = event.detail && event.detail.ringerSilent;
  if (typeof ringerSilent === 'boolean') {
    game.sound.mute = ringerSilent;
  }
  game.scene.getScenes(true).forEach((s) => s.scene.resume());
  game.sound.resumeAll();
});

function boot() {
  if (booted) return;
  booted = true;
  game = createGame();
}

// 이미 SDK/브라우저 준비가 끝났으면 즉시 실행, 아니면 이벤트 대기
if (window.ONEStoreReady) {
  boot();
} else {
  document.addEventListener('onestore:ready', boot, { once: true });
  document.addEventListener('onestore:init', boot, { once: true });
}
