function resolverPL() {
  const c1 = parseFloat(document.getElementById("c1").value) || 0;
  const c2 = parseFloat(document.getElementById("c2").value) || 0;

  const a1 = parseFloat(document.getElementById("a1").value) || 0;
  const b1 = parseFloat(document.getElementById("b1").value) || 0;
  const r1 = parseFloat(document.getElementById("r1").value) || 0;

  const a2 = parseFloat(document.getElementById("a2").value) || 0;
  const b2 = parseFloat(document.getElementById("b2").value) || 0;
  const r2 = parseFloat(document.getElementById("r2").value) || 0;

  const a3 = parseFloat(document.getElementById("a3").value) || 0;
  const r3 = parseFloat(document.getElementById("r3").value) || 0;

  const b3 = parseFloat(document.getElementById("b3").value) || 0;
  const r4 = parseFloat(document.getElementById("r4").value) || 0;

  function pontoValido(x, y) {
    return (
      a1 * x + b1 * y <= r1 &&
      a2 * x + b2 * y <= r2 &&
      x <= r3 &&
      y <= r4 &&
      x >= 0 &&
      y >= 0
    );
  }

  let vertices = [];
  let det = a1 * b2 - a2 * b1;
  if (det !== 0) {
    let x = (r1 * b2 - r2 * b1) / det;
    let y = (a1 * r2 - a2 * r1) / det;
    if (pontoValido(x, y)) vertices.push([x, y]);
  }

  if (pontoValido(0, 0)) vertices.push([0, 0]);
  if (a1 !== 0 && pontoValido(r1 / a1, 0)) vertices.push([r1 / a1, 0]);
  if (b1 !== 0 && pontoValido(0, r1 / b1)) vertices.push([0, r1 / b1]);
  if (a2 !== 0 && pontoValido(r2 / a2, 0)) vertices.push([r2 / a2, 0]);
  if (b2 !== 0 && pontoValido(0, r2 / b2)) vertices.push([0, r2 / b2]);
  vertices.push([r3, 0]);
  vertices.push([0, r4]);
  vertices.push([r3, r4]);

  vertices = vertices.filter(([x, y]) => pontoValido(x, y));

  let Zmax = -Infinity;
  let sol = [0, 0];
  vertices.forEach(([x, y]) => {
    let Z = c1 * x + c2 * y;
    if (Z > Zmax) {
      Zmax = Z;
      sol = [x, y];
    }
  });

  document.getElementById("resultado").innerHTML = `
    <h3>Resultado:</h3>
    <p><b>x₁ =</b> ${sol[0].toFixed(2)}</p>
    <p><b>x₂ =</b> ${sol[1].toFixed(2)}</p>
    <p><b>Z (Máximo) =</b> ${Zmax.toFixed(2)}</p>
  `;
}

document.getElementById("btnCalcular").addEventListener("click", resolverPL);
