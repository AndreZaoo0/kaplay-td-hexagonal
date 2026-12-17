import { ENEMY_TAG } from "../../core/config/enemyConfig.js";
import { componentesVisuaisProjetil } from "../../ui/towers/projectil.js";
import { towerTarget } from "./towerTarget.js";

const TOWER_DAMAGE = 1;
const ATTACK_INTERVAL = 3;
const PROJECTILE_SPEED = 400;

export function towerAttack(k, tower, target) {
  const direction = target.pos.sub(tower.pos).unit();
  const projectile = k.add([
    ...componentesVisuaisProjetil(k, direction, tower.towerId),
    k.pos(tower.pos),
    k.area(),
    k.offscreen({ destroy: true }),
    k.move(direction, PROJECTILE_SPEED),
    "tower-projectile",
  ]);

  projectile.onCollide(ENEMY_TAG, (enemy) => {
    projectile.destroy();
    enemy.hurt(TOWER_DAMAGE);

    if (enemy.hp() <= 0) {
      enemy.destroy();
    }
  });
}

export function towerAttackSystem(k, tower, range) {
  const target = towerTarget(k, tower, range);
  if (!target) {
    tower.attackCooldown = 0;
    return;
  }

  tower.attackCooldown = Math.max(0, tower.attackCooldown - k.dt());
  if (tower.attackCooldown > 0) return;

  towerAttack(k, tower, target);
  tower.attackCooldown = ATTACK_INTERVAL;
}
