import { TORRE_IDS } from "../../core/config/towerConfig.js";
import { TOWER_AIM_OFFSET } from "./visualConfig.js";

const PROJECTILE_SPRITE = "projectile-basic";
const PROJECTILE_DEFAULT_SCALE = 8;
const PROJECTILE_SCALE_BY_TOWER = {
  [TORRE_IDS.BASICA]: 7,
  [TORRE_IDS.RAPIDA]: 3,
};

export function componentesVisuaisProjetil(k, direction, towerId) {
  return [
    k.sprite(PROJECTILE_SPRITE),
    k.rotate((direction.angle() + TOWER_AIM_OFFSET + 360) % 360),
    k.scale(PROJECTILE_SCALE_BY_TOWER[towerId] ?? PROJECTILE_DEFAULT_SCALE),
    k.anchor("center"),
  ];
}