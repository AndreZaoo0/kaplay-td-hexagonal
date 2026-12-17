import { circulo } from "./circle.js";
import { ENEMY_TAG } from "../../core/config/enemyConfig.js";

function spawnEnemy(k, stats, route, routeDistances, createEnemy) {
  const enemy = createEnemy(k, route[0].x, route[0].y, stats);
  enemy.use(ENEMY_TAG);
  enemy.use(k.health(1));
  enemy.routeProgress = 0;
  let targetIndex = 1;

  enemy.onUpdate(() => {
    const offset = route[targetIndex].sub(enemy.pos);
    enemy.routeProgress = routeDistances[targetIndex] - offset.len();

    if (offset.len() >= 8) {
      const direction = offset.unit();
      enemy.move(
        direction.x * stats.moveSpeed,
        direction.y * stats.moveSpeed,
      );
      return;
    }

    if (targetIndex === route.length - 1) {
      enemy.destroy();
      return;
    }

    targetIndex += 1;
  });
}

export function EnemySpawning(k, stats, route, createEnemy = circulo.create) {
  if (!route || route.length < 2) {
    throw new Error("A rota do mapa deve conter ao menos dois pontos.");
  }

  const waypoints = route.map(({ x, y }) => k.vec2(x, y));
  const routeDistances = [0];
  for (let index = 1; index < waypoints.length; index += 1) {
    routeDistances.push(
      routeDistances[index - 1] + waypoints[index].dist(waypoints[index - 1]),
    );
  }

  return k.loop(
    2,
    () => spawnEnemy(k, stats, waypoints, routeDistances, createEnemy),
    20,
    true,
  );
}
