const ENEMY_STATS = {
  'enemy-rabbit': { hp: 3, timeLimitMs: 4500 },
  'enemy-boar': { hp: 4, timeLimitMs: 5000 },
  'enemy-tiger': { hp: 5, timeLimitMs: 5500 },
};

const WIN_BASE_DAMAGE = 10;
const FAIL_DAMAGE = 30;
const DEFENSE_STEP = 3;

export default class CombatSystem {
  /** Return initial HP and battle time limit scaled by stage (map). */
  getEnemyStats(enemyKey, stage = 1) {
    const base = ENEMY_STATS[enemyKey] ?? { hp: 3, timeLimitMs: 4500 };
    const stageBonus = Math.max(0, stage - 1);
    return {
      hp: base.hp + stageBonus,
      timeLimitMs: base.timeLimitMs,
    };
  }

  /** Apply combat win: take reduced damage and increase defense by 3. */
  applyWin(gameState) {
    const damage = Math.max(0, WIN_BASE_DAMAGE - gameState.defense);
    gameState.health = Math.max(0, gameState.health - damage);
    gameState.defense += DEFENSE_STEP;
    return { damage, defenseGain: DEFENSE_STEP };
  }

  /** Apply combat failure: take 30 damage. */
  applyFail(gameState) {
    gameState.health = Math.max(0, gameState.health - FAIL_DAMAGE);
    return { damage: FAIL_DAMAGE };
  }
}
