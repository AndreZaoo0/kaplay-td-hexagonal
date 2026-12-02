import { MAP_CONFIG } from "../../core/config/mapConfig.js";

export const RAIO_ALCANCE = 4 * 16 * MAP_CONFIG.scale;
export const RAIO_BLOQUEIO = (16 * MAP_CONFIG.scale) / 2;
export const TOWER_AIM_OFFSET = 90;
export const ESCALA_TORRE = 4;

export const TORRE_IDS = {
  BASICA: "basic",
  AREA: "area",
  RAPIDA: "fast",
  ATORDOANTE: "stun",
};
export const OPACIDADE = {
  previa: 0.6,
  alcanceVisivel: 0.2,
  alcanceOculto: 0,
};

export const CAMADA_Z = {
  alcance: 9,
  torre: 10,
  previa: 99,
};

export const TORRES_HUD = [
  {
    id: TORRE_IDS.BASICA,
    nome: "Torre Básica",
    descricao: "É apenas uma torre comum. Equilibrada em dano e velocidade.",
    x: 1080,
    y: 70,
  },
  {
    id: TORRE_IDS.AREA,
    nome: "Torre de Explosão",
    descricao: "Atinge vários inimigos próximos, mas ataca mais lentamente.",
    x: 1080,
    y: 170,
  },
  {
    id: TORRE_IDS.RAPIDA,
    nome: "Torre Rápida",
    descricao:
      "Ataca rapidamente, causando grandes danos, mas com alcance limitado.",
    x: 1080,
    y: 270,
  },
  {
    id: TORRE_IDS.ATORDOANTE,
    nome: "Torre Atordoante",
    descricao: "Atordoa inimigos e reduz seu avanço. Causa quase nenhum dano.",
    x: 1080,
    y: 370,
  },
];
