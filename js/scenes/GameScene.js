import BuildingSystem from '../building/BuildingSystem.js';
import CombatSystem from '../combat/CombatSystem.js';
import PlayerInput from '../input/PlayerInput.js';
import GameState, { MAX_DAYS } from '../state/GameState.js';
import { ASSETS, MAPS } from '../assets/AssetCatalog.js';
import { playButtonClick, playCombatSolemn, playLeafRustle } from '../../assets/audio/audio.js';

const COLORS = {
  forest: 0x5fa85b,
  sky: 0xf6e7b5,
  earth: 0x9a633f,
  night: 0x243a5e,
  orange: 0xe8753d,
};

const DIRECTIONS = {
  up: { label: '위쪽', arrow: '↑' },
  down: { label: '아래쪽', arrow: '↓' },
  left: { label: '왼쪽', arrow: '←' },
  right: { label: '오른쪽', arrow: '→' },
};

export default class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  init(data) {
    this.gameState = new GameState(data.stage ?? 1);
  }

  create() {
    this.playerInput = new PlayerInput(this);
    this.combatSystem = new CombatSystem();
    this.buildingSystem = new BuildingSystem();
    this.map = MAPS[this.gameState.stage - 1];

    this.cameras.main.setBackgroundColor('#243A5E');
    this.renderObserver();
    this.createStatusBar();
    this.time.addEvent({
      delay: 20000,
      loop: true,
      callback: () => this.handleDayNightCycle(),
    });
    this.time.addEvent({
      delay: 15000,
      loop: true,
      callback: () => this.spawnRandomEncounter(),
    });
  }

  createStatusBar() {
    this.statusContainer = this.add.container(0, 0).setDepth(20);
    const panel = this.add.rectangle(270, 54, 516, 88, COLORS.night, 0.94)
      .setStrokeStyle(4, COLORS.earth);
    const mapText = this.add.text(30, 28, this.map.name, {
      color: '#F6E7B5',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '22px',
      fontStyle: 'bold',
    });
    this.dayText = this.add.text(30, 65, '', {
      color: '#F6E7B5',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '16px',
    });
    this.resourceText = this.add.text(510, 34, '', {
      color: '#F6E7B5',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '16px',
    }).setOrigin(1, 0);
    this.statusContainer.add([panel, mapText, this.dayText, this.resourceText]);
    this.updateStatusBar();
  }

  updateStatusBar() {
    if (!this.dayText || !this.resourceText) return;
    const timeLabel = this.gameState.isNight ? '밤' : '낮';
    this.dayText.setText(`${this.gameState.day}/${MAX_DAYS}일차 · ${timeLabel}`);
    const { health, wood, blocks, berries } = this.gameState;
    this.resourceText.setText(`체력 ${health}  나무 ${wood}  블록 ${blocks}  열매 ${berries}`);
  }

  handleDayNightCycle() {
    this.gameState.toggleDayNight();
    if (this.gameState.isTimeUp() && !this.gameState.isAllWallsBuilt()) {
      this.showResult(false, this.gameState.health);
      return;
    }
    this.updateStatusBar();
    if (this.currentView === 'observer' && this.observerBackground) {
      this.observerBackground.setTexture(
        this.gameState.isNight ? this.map.observerNight : this.map.observerDay,
      );
    } else if (this.currentView === 'action' && this.actionBackground) {
      this.actionBackground.setTexture(
        this.gameState.isNight ? this.map.actionNight : this.map.actionDay,
      );
    }
    this.showToast(this.gameState.isNight ? '밤이 되었습니다' : '낮이 되었습니다');
  }

  resetView() {
    if (this.combatTimer) {
      this.combatTimer.remove(false);
      this.combatTimer = null;
    }
    if (this.enemyAttackTimer) {
      this.enemyAttackTimer.remove(false);
      this.enemyAttackTimer = null;
    }
    if (this.viewContainer) {
      this.viewContainer.destroy(true);
    }
    this.viewContainer = this.add.container(0, 0).setDepth(0);
  }

  addBackground(texture) {
    const background = this.add.image(270, 480, texture).setDisplaySize(540, 960);
    this.viewContainer.add(background);
    return background;
  }

  renderObserver() {
    this.currentView = 'observer';
    this.isMovingToBerry = false;
    this.berrySprite = null;
    this.resetView();
    this.observerBackground = this.addBackground(
      this.gameState.isNight ? this.map.observerNight : this.map.observerDay,
    );

    const camp = this.add.image(270, 465, ASSETS.baseCamp).setScale(0.42);
    this.observerPlayer = this.add.image(270, 520, ASSETS.playerObserver).setScale(0.24).setDepth(5);
    const tree = this.add.image(105, 570, ASSETS.tree).setScale(0.34);
    this.viewContainer.add([camp, this.observerPlayer, tree]);

    if (this.gameState.berryOnGround) {
      this.spawnBerrySprite();
    }

    this.playerInput.bind(tree, () => {
      playLeafRustle();
      this.tweens.add({
        targets: tree,
        scaleX: 0.37,
        scaleY: 0.31,
        duration: 90,
        yoyo: true,
      });
      const gotWood = Math.random() < 0.3;
      const gotBerry = !this.gameState.berryOnGround && Math.random() < 0.12;
      if (gotWood) {
        this.gameState.wood += 1;
        this.updateStatusBar();
      }
      if (gotBerry) {
        this.gameState.berryOnGround = true;
        this.spawnBerrySprite();
      }
      if (gotWood && gotBerry) {
        this.showToast('나무 +1 · 왼쪽 아래 나무에서 열매가 떨어졌습니다!');
      } else if (gotWood) {
        this.showToast('나무 +1 (3개 모으면 블록 1개 제작)');
      } else if (gotBerry) {
        this.showToast('왼쪽 아래 나무에서 열매가 떨어졌습니다!');
      } else {
        this.showToast('나무가 떨어지지 않았습니다');
      }
    });

    this.createDirectionButton(270, 180, 'up');
    this.createDirectionButton(270, 760, 'down');
    this.createDirectionButton(66, 470, 'left');
    this.createDirectionButton(474, 470, 'right');

    const craftButton = this.createButton(270, 835, 270, 52, '블록 만들기 (나무 3 → 1)', () => {
      if (this.gameState.craftBlock()) {
        this.updateStatusBar();
        this.showToast('블록 1개를 만들었습니다!');
      } else {
        this.showToast(`나무가 부족합니다 (${this.gameState.wood}/3)`);
      }
    });
    this.viewContainer.add(craftButton);

    const guide = this.add.text(270, 905, '방향을 눌러 주변을 살펴보세요', {
      color: '#243A5E',
      backgroundColor: '#F6E7B5',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '18px',
      padding: { x: 18, y: 10 },
    }).setOrigin(0.5);
    this.viewContainer.add(guide);
  }

  /** Spawn collectible berries exclusively under the bottom-left tree. */
  spawnBerrySprite() {
    if (this.berrySprite || !this.viewContainer) return;
    const berryX = 115;
    const berryY = 645;
    const berries = this.add.image(berryX, 575, ASSETS.berries).setScale(0.28).setDepth(4);
    this.viewContainer.add(berries);
    this.berrySprite = berries;

    this.tweens.add({
      targets: berries,
      y: berryY,
      duration: 280,
      ease: 'Bounce.easeOut',
    });

    this.playerInput.bind(berries, () => this.collectBerry(berryX, berryY));
  }

  collectBerry(targetX, targetY) {
    if (this.isMovingToBerry || !this.berrySprite || !this.observerPlayer) return;
    this.isMovingToBerry = true;

    this.tweens.add({
      targets: this.observerPlayer,
      x: targetX + 28,
      y: targetY - 12,
      duration: 300,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        if (this.berrySprite) {
          this.berrySprite.destroy();
          this.berrySprite = null;
        }
        this.gameState.berryOnGround = false;
        this.gameState.berries += 1;
        this.gameState.health += 5;
        this.updateStatusBar();
        this.showToast('열매 +1 · 체력 +5');

        this.tweens.add({
          targets: this.observerPlayer,
          x: 270,
          y: 520,
          duration: 300,
          ease: 'Sine.easeInOut',
          onComplete: () => {
            this.isMovingToBerry = false;
          },
        });
      },
    });
  }

  createDirectionButton(x, y, direction) {
    const config = DIRECTIONS[direction];
    const button = this.createButton(x, y, 108, 66, `${config.arrow} ${config.label}`, () => {
      this.gameState.selectedDirection = direction;
      this.renderAction();
    });
    this.viewContainer.add(button);
  }

  spawnRandomEncounter() {
    if (this.currentView === 'combat') return;
    const direction = Phaser.Utils.Array.GetRandom(Object.keys(DIRECTIONS));
    const randomMap = Phaser.Utils.Array.GetRandom(MAPS);
    this.gameState.selectedDirection = direction;
    this.gameState.currentEncounter = {
      direction,
      enemyKey: randomMap.enemy,
      enemyName: randomMap.enemyName,
      isNight: this.gameState.isNight,
    };
    this.renderCombat();
    this.showToast(`${DIRECTIONS[direction].label}에서 ${randomMap.enemyName} 출현!`);
  }

  renderAction() {
    this.currentView = 'action';
    this.resetView();
    this.actionBackground = this.addBackground(
      this.gameState.isNight ? this.map.actionNight : this.map.actionDay,
    );
    this.addViewTitle(`${DIRECTIONS[this.gameState.selectedDirection].label} 방향`);
    this.addBackButton(() => this.renderObserver());

    const buildButton = this.createButton(270, 810, 340, 76, '벽 건축 화면 보기', () => {
      this.renderBuilding();
    }, true);
    this.viewContainer.add(buildButton);
  }

  renderCombat() {
    this.currentView = 'combat';
    this.resetView();
    playCombatSolemn();
    const encounter = this.gameState.currentEncounter ?? {
      direction: this.gameState.selectedDirection ?? 'up',
      enemyKey: this.map.enemy,
      enemyName: this.map.enemyName,
      isNight: this.gameState.isNight,
    };
    this.addBackground(encounter.isNight ? this.map.actionNight : this.map.actionDay);
    this.addViewTitle(`${DIRECTIONS[encounter.direction].label} · ${encounter.enemyName} 출현`);

    const stats = this.combatSystem.getEnemyStats(encounter.enemyKey, this.gameState.stage);
    let enemyHp = stats.hp;
    let remainingMs = stats.timeLimitMs;
    let combatEnded = false;

    const enemyScale = encounter.enemyKey === 'enemy-tiger' ? 0.62 : 0.58;
    const enemy = this.add.image(270, 410, encounter.enemyKey).setScale(enemyScale);
    const hpText = this.add.text(170, 210, `${encounter.enemyName} 체력: ${enemyHp}`, {
      color: '#F6E7B5',
      backgroundColor: '#9A633F',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '18px',
      fontStyle: 'bold',
      padding: { x: 14, y: 8 },
    }).setOrigin(0.5);
    const timerText = this.add.text(390, 210, `남은 시간: ${(remainingMs / 1000).toFixed(1)}초`, {
      color: '#F6E7B5',
      backgroundColor: '#E8753D',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '18px',
      fontStyle: 'bold',
      padding: { x: 14, y: 8 },
    }).setOrigin(0.5);
    const sword = this.add.image(390, 720, ASSETS.swordReady).setScale(0.5);
    const guide = this.add.text(270, 820, '시간 안에 처치하세요! (능력치 보너스: +' + this.gameState.defense + ')', {
      color: '#F6E7B5',
      backgroundColor: '#243A5E',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '18px',
      padding: { x: 18, y: 12 },
    }).setOrigin(0.5);
    const attackZone = this.add.zone(270, 515, 540, 650);

    const finishCombat = (isWin) => {
      if (combatEnded) return;
      combatEnded = true;
      if (this.combatTimer) {
        this.combatTimer.remove(false);
        this.combatTimer = null;
      }
      if (this.enemyAttackTimer) {
        this.enemyAttackTimer.remove(false);
        this.enemyAttackTimer = null;
      }
      this.gameState.currentEncounter = null;
      if (isWin) {
        const { damage, defenseGain } = this.combatSystem.applyWin(this.gameState);
        this.updateStatusBar();
        if (this.gameState.health <= 0) {
          this.showResult(false, 0);
          return;
        }
        this.showToast(`${encounter.enemyName} 처치! 체력 -${damage}, 능력치 +${defenseGain}`);
      } else {
        const { damage } = this.combatSystem.applyFail(this.gameState);
        this.updateStatusBar();
        if (this.gameState.health <= 0) {
          this.showResult(false, 0);
          return;
        }
        this.showToast(`${encounter.enemyName}에게 패배! 체력 -${damage}`);
      }
      this.time.delayedCall(450, () => this.renderObserver());
    };

    this.combatTimer = this.time.addEvent({
      delay: 100,
      loop: true,
      callback: () => {
        remainingMs = Math.max(0, remainingMs - 100);
        timerText.setText(`남은 시간: ${(remainingMs / 1000).toFixed(1)}초`);
        if (remainingMs <= 0) {
          finishCombat(false);
        }
      },
    });

    this.enemyAttackTimer = this.time.addEvent({
      delay: stats.attackIntervalMs,
      loop: true,
      callback: () => {
        if (combatEnded) return;
        const hitDamage = this.combatSystem.applyEnemyHit(this.gameState, stats.attack);
        this.updateStatusBar();
        this.tweens.add({
          targets: enemy,
          scale: enemyScale * 1.15,
          duration: 100,
          yoyo: true,
        });
        this.cameras.main.shake(100, 0.008);
        this.showToast(`${encounter.enemyName}의 공격! 체력 -${hitDamage}`);
        if (this.gameState.health <= 0) {
          combatEnded = true;
          this.combatTimer?.remove(false);
          this.enemyAttackTimer?.remove(false);
          this.combatTimer = null;
          this.enemyAttackTimer = null;
          this.gameState.currentEncounter = null;
          this.showResult(false, 0);
        }
      },
    });

    this.playerInput.bind(attackZone, () => {
      if (combatEnded || enemyHp <= 0) return;
      sword.setTexture(ASSETS.swordSwing).setScale(0.5);
      this.time.delayedCall(150, () => sword.setTexture(ASSETS.swordReady).setScale(0.5));
      enemyHp -= 1;
      hpText.setText(`${encounter.enemyName} 체력: ${Math.max(enemyHp, 0)}`);
      this.tweens.add({
        targets: enemy,
        alpha: 0.45,
        duration: 80,
        yoyo: true,
      });
      if (enemyHp <= 0) {
        finishCombat(true);
      }
    });
    this.viewContainer.add([enemy, hpText, timerText, sword, guide, attackZone]);
  }

  renderBuilding() {
    this.currentView = 'building';
    this.resetView();
    const direction = this.gameState.selectedDirection;
    const wallSlots = this.gameState.walls[direction];
    this.addBackground(this.gameState.isNight ? this.map.actionNight : this.map.actionDay);
    this.addViewTitle(`${DIRECTIONS[direction].label} 벽`);

    const guide = this.add.text(270, 210, '10일 안에 네 방향 벽을 모두 완성하세요', {
      color: '#243A5E',
      backgroundColor: '#F6E7B5',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '18px',
      padding: { x: 16, y: 10 },
    }).setOrigin(0.5);
    this.viewContainer.add(guide);

    for (let row = 0; row < 4; row += 1) {
      for (let column = 0; column < 3; column += 1) {
        const index = row * 3 + column;
        const block = this.add.image(170 + column * 100, 340 + row * 90, ASSETS.block)
          .setDisplaySize(92, 46)
          .setAlpha(wallSlots[index] ? 1 : 0.28);
        this.playerInput.bind(block, () => {
          if (wallSlots[index]) {
            this.showToast('이미 블록이 설치된 칸입니다');
            return;
          }
          if (this.gameState.blocks <= 0) {
            this.showToast('블록이 부족합니다 (나무 3개로 제작)');
            return;
          }
          this.gameState.blocks -= 1;
          wallSlots[index] = true;
          block.setAlpha(1);
          this.updateStatusBar();
          if (this.gameState.isAllWallsBuilt()) {
            if (this.gameState.stage < 3) {
              this.showToast(`${this.map.name} 벽 완성! 다음 맵으로 이동합니다`);
              this.time.delayedCall(400, () => {
                this.scene.start('GameScene', { stage: this.gameState.stage + 1 });
              });
            } else {
              this.showResult(true, this.gameState.health);
            }
          } else {
            this.showToast('벽에 블록을 설치했습니다');
          }
        });
        this.viewContainer.add(block);
      }
    }
    this.addBackButton(() => this.renderAction());
  }

  addViewTitle(text) {
    const title = this.add.text(270, 135, text, {
      color: '#F6E7B5',
      backgroundColor: '#243A5E',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '22px',
      fontStyle: 'bold',
      padding: { x: 18, y: 10 },
    }).setOrigin(0.5);
    this.viewContainer.add(title);
  }

  addBackButton(callback) {
    const button = this.createButton(78, 135, 108, 54, '← 돌아가기', callback);
    this.viewContainer.add(button);
  }

  createButton(x, y, width, height, label, callback, isPrimary = false) {
    const container = this.add.container(x, y);
    const shadow = this.add.rectangle(0, 6, width, height, COLORS.earth)
      .setStrokeStyle(3, COLORS.earth);
    const face = this.add.rectangle(0, 0, width, height, isPrimary ? COLORS.orange : COLORS.sky)
      .setStrokeStyle(4, COLORS.earth);
    const text = this.add.text(0, 0, label, {
      color: isPrimary ? '#F6E7B5' : '#243A5E',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '18px',
      fontStyle: 'bold',
      align: 'center',
    }).setOrigin(0.5);
    const zone = this.add.zone(0, 0, width, height);
    this.playerInput.bind(zone, () => {
      playButtonClick();
      callback();
    });
    container.add([shadow, face, text, zone]);
    return container;
  }

  showToast(message) {
    if (this.toast) {
      this.toast.destroy();
    }
    this.toast = this.add.text(270, 810, message, {
      color: '#F6E7B5',
      backgroundColor: '#243A5E',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '16px',
      padding: { x: 16, y: 10 },
    }).setOrigin(0.5).setDepth(30);
    this.time.delayedCall(1400, () => {
      if (this.toast) {
        this.toast.destroy();
        this.toast = null;
      }
    });
  }

  showResult(isSuccess, remainingTroops) {
    this.scene.start('ResultScene', {
      isSuccess,
      remainingTroops,
      stage: this.gameState.stage,
    });
  }
}
