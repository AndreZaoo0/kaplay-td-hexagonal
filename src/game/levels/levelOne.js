import { MAP_CONFIG } from "../../core/config/mapConfig.js";
import { enableRouteEditor } from "../../utils/debug.js";

const RAW_ROUTE = [
  { x: 27, y: 508 },
  { x: 57, y: 486 },
  { x: 81, y: 455 },
  { x: 97, y: 426 },
  { x: 113, y: 405 },
  { x: 137, y: 378 },
  { x: 174, y: 375 },
  { x: 198, y: 347 },
  { x: 223, y: 322 },
  { x: 239, y: 291 },
  { x: 286, y: 292 },
  { x: 303, y: 320 },
  { x: 324, y: 294 },
  { x: 349, y: 319 },
  { x: 389, y: 320 },
  { x: 368, y: 347 },
  { x: 409, y: 349 },
  { x: 429, y: 374 },
  { x: 453, y: 402 },
  { x: 577, y: 401 },
  { x: 599, y: 376 },
  { x: 579, y: 346 },
  { x: 622, y: 350 },
  { x: 601, y: 318 },
  { x: 579, y: 294 },
  { x: 599, y: 267 },
  { x: 578, y: 240 },
  { x: 474, y: 99 },
  { x: 580, y: 2 },
];

function buildRoute(k, points) {
  const waypoints = points.map(({ x, y }) => k.vec2(x, y));
  const distances = [0];

  for (let index = 1; index < waypoints.length; index += 1) {
    distances.push(
      distances[index - 1] + waypoints[index].dist(waypoints[index - 1]),
    );
  }

  return { waypoints, distances };
}

export function LevelOne(k, mapSprite = "Mapa-Level-1", debugRoute = false) {
  const { position, scale } = MAP_CONFIG;
  const map = k.add([
    k.sprite(mapSprite),
    k.pos(position.x, position.y),
    k.scale(scale),
    k.area(),
  ]);

  if (debugRoute) {
    enableRouteEditor(k, RAW_ROUTE, position, scale);
  }

  return {
    map,
    route: buildRoute(k, RAW_ROUTE, position, scale),
  };
}
