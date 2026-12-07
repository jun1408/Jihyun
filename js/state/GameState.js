const SURVIVAL_DAYS = 5;

export default class GameState {
  constructor(stage) {
    this.stage = Phaser.Math.Clamp(stage, 1, 3);
    this.day = 1;
    this.isNight = false;
    this.health = 100;
    this.wood = 0;
    this.blocks = 0;
    this.berries = 0;
    this.berryOnGround = true;
    this.hasSword = false;
    this.selectedDirection = null;
    this.currentEncounter = null;
    this.walls = {
      up: Array(12).fill(false),
      down: Array(12).fill(false),
      left: Array(12).fill(false),
      right: Array(12).fill(false),
    };
  }

  /** Toggle day/night and advance day when night turns to day. */
  toggleDayNight() {
    this.isNight = !this.isNight;
    if (!this.isNight) {
      this.day += 1;
    }
  }

  /** Return true once the player has survived enough days to build walls. */
  canBuild() {
    return this.day >= SURVIVAL_DAYS;
  }

  /** Convert 3 wood into 1 block. Returns true if crafted. */
  craftBlock() {
    if (this.wood < 3) {
      return false;
    }
    this.wood -= 3;
    this.blocks += 1;
    return true;
  }
}
