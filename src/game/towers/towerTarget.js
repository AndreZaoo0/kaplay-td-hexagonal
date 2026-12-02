import { ENEMY_TAG } from "../../core/config/enemyConfig.js";
import { TOWER_AIM_OFFSET } from "../../core/config/towerConfig.js";

export function selectTowerTarget(tower, enemies, range) {
  const rangeSq = range * range;
  const inRange = (enemy) => tower.pos.sdist(enemy.pos) <= rangeSq;

  // Mantém o alvo atual enquanto ele existir e estiver no alcance
  const { target } = tower;
  if (target && enemies.includes(target) && inRange(target)) return target;

  // Senão escolhe o inimigo no alcance mais avançado na rota
  let best = null;
  for (const enemy of enemies) {
    if (inRange(enemy) && (!best || enemy.routeProgress > best.routeProgress)) {
      best = enemy;
    }
  }
  return best;
}

export function towerTarget(k, tower, range) {
  const target = selectTowerTarget(tower, k.get(ENEMY_TAG), range);
  tower.target = target;

  if (target) {
    const angle = target.pos.sub(tower.pos).angle();
    tower.angle = (angle + TOWER_AIM_OFFSET + 360) % 360;
  }

  return target;
}
