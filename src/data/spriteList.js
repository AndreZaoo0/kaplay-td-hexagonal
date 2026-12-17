import { TORRE_IDS } from "../core/config/towerConfig.js";

export const GAME_SPRITES = {
  enemies: [
    {
      name: "Inimigo-Comum-Circle",
      path: "examples/sprites/Inimigo-Comum-Circle.png",
    },
  ],
  maps: [
    {
      name: "Mapa-Level-1",
      path: "examples/sprites/Mapa-Level-1.png",
    },
  ],
  towers: [
    {
      id: TORRE_IDS.BASICA,
      name: "tower-basic",
      path: "examples/sprites/Torre-Basica.png",
    },
    {
      id: TORRE_IDS.AREA,
      name: "tower-area",
      path: "examples/sprites/Torre-Area.png",
    },
    {
      id: TORRE_IDS.RAPIDA,
      name: "tower-fast",
      path: "examples/sprites/Torre-Rapida.png",
    },
    {
      id: TORRE_IDS.ATORDOANTE,
      name: "tower-stun",
      path: "examples/sprites/Torre-Stun.png",
    },
  ],
  projectiles: [
    {
      name: "projectile-basic",
      path: "examples/sprites/Disparo-Basico.png",
    },
  ],
  hud: [
    {
      name: "background-hud",
      path: "examples/sprites/Background-Hexagonal.png",
    },
    {
      name: "border-hud",
      path: "examples/sprites/Bordas-Hud.png",
    },
  ],
};
