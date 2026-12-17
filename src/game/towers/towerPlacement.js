import { posicaoBloqueada } from "./towerUtils.js";
import { colorTowerConfig } from "../../ui/colors/colorPalette.js";
import { towerAttackSystem } from "./towerAttack.js";
import {
  CAMADA_Z,
  ESCALA_TORRE,
  OPACIDADE,
} from "../../ui/towers/visualConfig.js";
import { RAIO_ALCANCE } from "../../core/config/towerConfig.js";

function criarAlcance(k, posicao, opacidade) {
  return k.add([
    k.circle(RAIO_ALCANCE),
    k.pos(posicao),
    k.anchor("center"),
    k.color(colorTowerConfig(k, "alcance")),
    k.opacity(opacidade),
    k.z(CAMADA_Z.alcance),
  ]);
}

function criarSpriteTorre(k, sprite, posicao, extras) {
  return k.add([
    k.sprite(sprite),
    k.pos(posicao),
    k.scale(ESCALA_TORRE),
    k.anchor("center"),
    ...extras,
  ]);
}

export function posicionarTorres(k, mapa) {
  const posicoes = [];
  let selecionada = null;
  let idSelecionado = null;
  let previa = null;
  let alcancePrevia = null;

  const limparPrevia = () => {
    previa?.destroy();
    alcancePrevia?.destroy();
    previa = alcancePrevia = null;
  };

  const cancelarSelecao = () => {
    selecionada = null;
    idSelecionado = null;
    limparPrevia();
  };

  const selecionarTorre = (sprite, id) => {
    limparPrevia();
    selecionada = sprite;
    idSelecionado = id;

    const inicio = k.mousePos();
    const torrePrevia = criarSpriteTorre(k, sprite, inicio, [
      k.color(colorTowerConfig(k, "normal")),
      k.opacity(OPACIDADE.previa),
      k.z(CAMADA_Z.previa),
    ]);
    const circuloPrevio = criarAlcance(k, inicio, OPACIDADE.alcanceVisivel);

    torrePrevia.onUpdate(() => {
      const posicao = k.mousePos();
      const bloqueada = posicaoBloqueada(posicao, posicoes);

      torrePrevia.pos = circuloPrevio.pos = posicao;
      torrePrevia.color = colorTowerConfig(
        k,
        bloqueada ? "bloqueada" : "normal",
      );
      circuloPrevio.color = colorTowerConfig(
        k,
        bloqueada ? "bloqueada" : "alcance",
      );
    });

    previa = torrePrevia;
    alcancePrevia = circuloPrevio;
  };

  mapa.onClick(() => {
    if (!selecionada) return;

    const posicao = k.mousePos();
    if (posicaoBloqueada(posicao, posicoes)) return;

    const alcance = criarAlcance(k, posicao, OPACIDADE.alcanceOculto);
    const torre = criarSpriteTorre(k, selecionada, posicao, [
      k.rotate(),
      k.area(),
      k.z(CAMADA_Z.torre),
    ]);

    torre.towerId = idSelecionado;
    torre.attackCooldown = 0;
    torre.onUpdate(() => towerAttackSystem(k, torre, RAIO_ALCANCE));
    torre.onHover(() => (alcance.opacity = OPACIDADE.alcanceVisivel));
    torre.onHoverEnd(() => (alcance.opacity = OPACIDADE.alcanceOculto));
    torre.onDestroy(() => alcance.destroy());

    posicoes.push({ x: posicao.x, y: posicao.y });
    cancelarSelecao();
  });

  k.onKeyPress("escape", cancelarSelecao);

  return selecionarTorre;
}
