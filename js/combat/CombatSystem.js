const ENEMY_STATS = {
  // 토끼(약함), 멧돼지(비슷함), 호랑이(강함) — 10초 내외 전투 및 적극적 반격
  'enemy-rabbit': { hp: 6, attack: 3, attackIntervalMs: 1200, timeLimitMs: 10000 },
  'enemy-boar': { hp: 9, attack: 6, attackIntervalMs: 1000, timeLimitMs: 10000 },
  'enemy-tiger': { hp: 12, attack: 10, attackIntervalMs: 850, timeLimitMs: 10000 },
};

const WIN_BASE_DAMAGE = 10;
const FAIL_DAMAGE = 30;
const DEFENSE_STEP = 3;

export default class CombatSystem {
  /** Return HP, attack power, attack interval, and time limit scaled by stage. */
  getEnemyStats(enemyKey, stage = 1) {
    const base = ENEMY_STATS[enemyKey] ?? ENEMY_STATS['enemy-rabbit'];
    const stageBonus = Math.max(0, stage - 1);
    return {
      hp: base.hp + stageBonus,
      attack: base.attack + stageBonus * 2,
      attackIntervalMs: base.attackIntervalMs,
      timeLimitMs: base.timeLimitMs,
    };
  }

  /** Apply an active hit from the enemy during combat. */
  applyEnemyHit(gameState, rawAttack) {
    const mitigation = Math.floor(gameState.defense / 3);
    const damage = Math.max(1, rawAttack - mitigation);
    gameState.health = Math.max(0, gameState.health - damage);
    return damage;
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
