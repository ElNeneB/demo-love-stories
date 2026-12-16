/* Love Stories v2 · reparto y forma de pulsera: lo comparten la versión WebGL y la liviana (sin three.js). */
/* Reparto de los charms: el mismo para el canvas y para la versión quieta en HTML.
   Devuelve posiciones en px (origen arriba-izquierda), tamaño y giro. Determinista. */
export function repartir(n, W, H, evitar) {
  let s = 20261210;
  const azar = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  // si el texto ocupa casi todo el ancho (celular), los charms viven solo en la zona libre de abajo
  let y0 = 0; const suelo = (evitar && evitar.suelo) || 0;
  const pliegue = (evitar && evitar.pliegue) || 0; // borde de abajo de la primera pantalla (solo pantallas cortas)
  if (evitar && evitar.w > W * 0.7) { y0 = Math.min(H * 0.8, evitar.y + evitar.h + 14); evitar = null; }
  const Hz = H - y0;
  // el tamaño sale del espacio que de verdad queda libre (pantalla menos el bloque de texto), para que quepan sin pisarse
  const libre = evitar ? Math.max(W * Hz * 0.3, W * (Hz - (evitar.techo || 0) - suelo) - evitar.w * evitar.h) : W * Hz;
  const base = Math.max(y0 ? 50 : 46, Math.min(118, Math.sqrt(libre / n) * (y0 ? 0.5 : 0.66)));
  const pts = [];
  const cols = Math.ceil(Math.sqrt(n * W / Hz)), filas = Math.ceil(n / cols);
  const celdas = [];
  for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) celdas.push([c, f]);
  // se barajan para que el orden del atlas no forme filas reconocibles
  for (let i = celdas.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); const t = celdas[i]; celdas[i] = celdas[j]; celdas[j] = t; }
  for (let i = 0; i < n; i++) {
    const [c, f] = celdas[i];
    let x = (c + 0.5 + (azar() - 0.5) * 0.62) * (W / cols);
    let y = y0 + (f + 0.5 + (azar() - 0.5) * 0.62) * (Hz / filas);
    if (!y0 && evitar && evitar.techo) y = evitar.techo + (y / H) * (H - evitar.techo - suelo);
    const t = base * (0.78 + azar() * 0.62);
    // el titular respira: lo que cae dentro del bloque de texto se empuja a su borde más cercano
    const techo = (evitar && evitar.techo) || 0;
    if (evitar) {
      const m = t * 0.56, a = evitar;
      if (x > a.x - m && x < a.x + a.w + m && y > a.y - m && y < a.y + a.h + m) {
        // sale por el lado más cercano que todavía cabe en pantalla
        const op = [[a.x - m, y], [a.x + a.w + m, y], [x, a.y - m], [x, a.y + a.h + m]]
          .filter((p) => p[0] >= t * 0.45 && p[0] <= W - t * 0.45 && p[1] >= techo + t * 0.5 && p[1] <= H - suelo - t * 0.45)
          .sort((p, q) => Math.hypot(p[0] - x, p[1] - y) - Math.hypot(q[0] - x, q[1] - y));
        if (op.length) { x = op[0][0]; y = op[0][1];
          // los que salen por arriba o por abajo se reparten en el espacio libre, para no hacer fila
          if (y < a.y) y -= azar() * Math.max(0, y - techo - t * 0.5); else if (y > a.y + a.h) y += azar() * Math.max(0, H - t * 0.5 - y) * 0.6; else x += azar() * Math.min(160, Math.max(0, W - t * 0.5 - x)); } else { y = a.y + a.h + m + azar() * Math.max(0, H - (a.y + a.h + m) - t); }
      }
    }
    x = Math.max(t * 0.45, Math.min(W - t * 0.45, x));
    y = Math.max(Math.max(techo, y0) + t * 0.5, Math.min(H - suelo - t * 0.45, y));
    pts.push({ x, y, t, r: (azar() - 0.5) * 0.7, fase: azar() * 6.283, z: azar() });
  }
  // nadie encima de nadie: unas pasadas que separan los que se pisan y los devuelven a su zona
  const tch = (evitar && evitar.techo) || 0;
  const zona = (q) => {
    if (evitar) { const m = q.t * 0.56, a = evitar;
      if (q.x > a.x - m && q.x < a.x + a.w + m && q.y > a.y - m && q.y < a.y + a.h + m) {
        const d = [[q.x - (a.x - m), -1, 0], [a.x + a.w + m - q.x, 1, 0], [q.y - (a.y - m), 0, -1], [a.y + a.h + m - q.y, 0, 1]]
          .filter((o) => { const nx = q.x + o[1] * o[0], ny = q.y + o[2] * o[0]; return nx >= q.t * 0.45 && nx <= W - q.t * 0.45 && ny >= tch + q.t * 0.5 && ny <= H - suelo - q.t * 0.45; })
          .sort((u, v) => u[0] - v[0])[0];
        if (d) { q.x += d[1] * d[0]; q.y += d[2] * d[0]; } } }
    q.x = Math.max(q.t * 0.45, Math.min(W - q.t * 0.45, q.x));
    q.y = Math.max(Math.max(tch, y0) + q.t * 0.5, Math.min(H - suelo - q.t * 0.45, q.y));
    // que el borde de la primera pantalla no parta a nadie: sube entero o baja entero (lo más cerca)
    if (pliegue && q.y + q.t * 0.66 > pliegue - 6 && q.y - q.t * 0.66 < pliegue + 6) { // 0,66: medida con su giro y su vaivén
      const arriba = pliegue - 14 - q.t * 0.66, abajo = pliegue + 14 + q.t * 0.66;
      q.y = (q.y < pliegue && arriba >= Math.max(tch, y0) + q.t * 0.5) ? arriba : abajo;
    }
  };
  for (let it = 0; it < 260; it++) {
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const a = pts[i], b = pts[j]; let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      const min = (a.t + b.t) * 0.5 * 1.1;
      if (d < min) { if (d < 0.01) { dx = 1; dy = 0.3; d = 1; } const e = (min - d) / 2 / d; a.x -= dx * e; a.y -= dy * e; b.x += dx * e; b.y += dy * e; }
    }
    pts.forEach(zona);
  }
  // si aun así dos se pisan (pantalla muy llena), se achica el par hasta que quepa
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const a = pts[i], b = pts[j], d = Math.hypot(b.x - a.x, b.y - a.y), min = (a.t + b.t) * 0.5 * 1.02;
    if (d < min) { const k = Math.max(0.62, d / min); a.t *= k; b.t *= k; }
  }
  return pts;
}

/* La pulsera cerrada: un óvalo en la parte baja del hero */
export function pulsera(n, W, H, caja) {
  let rx = Math.min(W * 0.4, 560), ry = Math.min(rx * 0.3, H * 0.16);
  let cx = W / 2, cy = H - ry - Math.max(46, H * 0.09);
  if (caja) { cx = caja.cx; cy = caja.cy; rx = caja.rx; ry = caja.ry; }
  const paso = (2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2)) / n;
  const t = Math.max(26, Math.min(64, paso * 0.98));
  // puntos repartidos por longitud de arco (no por ángulo), para que no se amontonen en las puntas
  const M = 720, acum = [0], P = [];
  for (let k = 0; k <= M; k++) { const a = (k / M) * Math.PI * 2 - Math.PI / 2; P.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); if (k) acum.push(acum[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1])); }
  const total = acum[M], pts = []; let j = 0;
  for (let i = 0; i < n; i++) {
    const d = (i / n) * total; while (acum[j + 1] < d) j++;
    const q = P[j], q2 = P[Math.min(M, j + 1)];
    let r = Math.atan2(q2[1] - q[1], q2[0] - q[0]);           // sigue la curva, pero siempre de pie
    if (r > Math.PI / 2) r -= Math.PI; if (r < -Math.PI / 2) r += Math.PI;
    pts.push({ x: q[0], y: q[1], t: Math.max(26, Math.min(64, (total / n) * 0.98)), r: -r * 0.85 });
  }
  return pts;
}

export function hayWebGL() {
  try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); }
  catch (e) { return false; }
}

