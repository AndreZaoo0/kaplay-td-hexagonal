export function enableRouteEditor(k, currentPoints = []) {
  const existingWaypoints = currentPoints.map((p) => k.vec2(p.x, p.y));
  const clickedPoints = [];

  const printRoute = () => {
    console.clear();
    console.log("Copie e cole no seu arquivo de rota:");
    console.log(
      JSON.stringify(
        clickedPoints.map((p) => ({ x: p.x, y: p.y })),
        null,
        2,
      ),
    );
  };

  k.onDraw(() => {
    // Desenha a rota atual (Amarelo)
    for (let i = 0; i < existingWaypoints.length; i++) {
      k.drawCircle({
        pos: existingWaypoints[i],
        radius: 4,
        color: k.rgb(255, 255, 0),
      });
      if (i > 0) {
        k.drawLine({
          p1: existingWaypoints[i - 1],
          p2: existingWaypoints[i],
          width: 2,
          color: k.rgb(255, 255, 0),
        });
      }
    }

    // Desenha os novos pontos clicados (Ciano)
    for (let i = 0; i < clickedPoints.length; i++) {
      k.drawCircle({
        pos: clickedPoints[i],
        radius: 5,
        color: k.rgb(0, 255, 255),
      });
      if (i > 0) {
        k.drawLine({
          p1: clickedPoints[i - 1],
          p2: clickedPoints[i],
          width: 2,
          color: k.rgb(0, 255, 255),
        });
      }
    }
  });

  // Clique esquerdo: adiciona ponto (corrigido sem .round())
  k.onMousePress("left", () => {
    const pos = k.mousePos();
    clickedPoints.push(k.vec2(Math.round(pos.x), Math.round(pos.y)));
    printRoute();
  });

  // Tecla Z: desfaz o último ponto
  k.onKeyPress("z", () => {
    if (clickedPoints.length > 0) {
      clickedPoints.pop();
      printRoute();
    }
  });

  // Tecla C: limpa todos os pontos clicados
  k.onKeyPress("c", () => {
    clickedPoints.length = 0;
    console.clear();
    console.log("Rota limpa.");
  });
}
