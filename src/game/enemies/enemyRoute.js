import { circulo } from "./circle.js";
import { ENEMY_TAG } from "../../core/config/enemyConfig.js";

export function moveEnemyAlongRoute(k, enemy, routeData, speed = 100) {
  const { waypoints, distances } = routeData;
  let index = 1;
  enemy.routeProgress = 0;

  const loop = enemy.onUpdate(() => {
    let step = speed * k.dt();

    while (step > 0 && index < waypoints.length) {
      const target = waypoints[index];
      const dist = enemy.pos.dist(target);

      if (dist > step) {
        enemy.pos = enemy.pos.add(target.sub(enemy.pos).unit().scale(step));
        break;
      }

      enemy.pos = target.clone();
      step -= dist;
      index++;
    }

    if (index >= waypoints.length) {
      enemy.routeProgress = distances.at(-1);
      loop.cancel();
      enemy.onRouteFinished?.();
      return;
    }

    enemy.routeProgress = distances[index] - waypoints[index].dist(enemy.pos);
  });
}

export function EnemySpawning(
  k,
  stats,
  routeData,
  createEnemy = circulo.create,
) {
  if (!routeData?.waypoints || routeData.waypoints.length < 2) {
    throw new Error("A rota do mapa deve conter ao menos dois pontos.");
  }

  const startPos = routeData.waypoints[0];

  return k.loop(
    2,
    () => {
      const enemy = createEnemy(k, startPos.x, startPos.y, stats);
      enemy.use(ENEMY_TAG);
      enemy.use(k.health(1));
      enemy.use(k.z(100));
      enemy.onRouteFinished = () => enemy.destroy();
      moveEnemyAlongRoute(k, enemy, routeData, stats.moveSpeed);
    },
    20,
    true,
  );
}
