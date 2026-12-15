/* Love Stories v2 · Charms flotando, versión liviana (celular, movimiento reducido o sin WebGL).
   Misma composición y misma física de resorte que la versión WebGL, pero con elementos HTML:
   sin three.js, sin shader. Cada charm es un botón real (se puede tocar y enfocar). */
import { repartir, pulsera, hayWebGL } from './charms-base.js';
export { repartir, pulsera, hayWebGL };

export function crear(cont, op) {
  const lista = op.lista, n = lista.length, cols = op.cols, filas = op.filas, quieto = !!op.quieto;
  let W = 1, H = 1, casa = [], aro = [], orden = 0, ordenMeta = 0, raf = 0, visible = true, pausado = false, ult = 0, t0 = performance.now(), cuadros = 0;
  const E = lista.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0, s: 0 }));
  const dedo = { x: 0, y: 0, vx: 0, vy: 0, dentro: false, ut: 0, act: 1, mouse: false };
  const els = lista.map((c, i) => {
    const el = document.createElement('button'); el.type = 'button'; el.className = 'flot__q';
    el.setAttribute('aria-label', (op.nombre ? op.nombre(c.n) : c.n) + ', ' + op.precio(c.p));
    el.style.backgroundImage = 'url(' + op.atlas + ')';
    el.addEventListener('click', (ev) => { ev.stopPropagation(); E[i].vr += 8; E[i].vy -= 180; andar(); op.alElegir && op.alElegir(c, { x: E[i].x, y: E[i].y, t: casa[i].t }); });
    cont.appendChild(el); return el;
  });
  cont.removeAttribute('aria-hidden');

  function medir() {
    W = Math.max(1, cont.clientWidth); H = Math.max(1, cont.clientHeight);
    casa = repartir(n, W, H, op.evitar ? op.evitar() : null); aro = pulsera(n, W, H, op.aro ? op.aro(W, H) : null);
    lista.forEach((c, i) => {
      const k = op.indice(c), p = casa[i], m = Math.max(c.w, c.h), S = p.t / m, w = c.w * S, h = c.h * S, el = els[i];
      el.style.width = w + 'px'; el.style.height = h + 'px'; el.style.marginLeft = (-w / 2) + 'px'; el.style.marginTop = (-h / 2) + 'px';
      el.style.backgroundSize = (cols * S) + 'px ' + (filas * S) + 'px';
      el.style.backgroundPosition = (-((k % cols + 0.5) * S - w / 2)) + 'px ' + (-((Math.floor(k / cols) + 0.5) * S - h / 2)) + 'px';
      if (!E[i].s || quieto) { E[i].x = p.x; E[i].y = p.y; E[i].r = p.r; }
      if (quieto) pintar(i, 1);
    });
  }
  function pintar(i, esc) { const e = E[i]; els[i].style.transform = 'translate3d(' + e.x.toFixed(1) + 'px,' + e.y.toFixed(1) + 'px,0) rotate(' + e.r.toFixed(3) + 'rad) scale(' + esc.toFixed(3) + ')'; }

  function cuadro(ahora) {
    raf = 0; if (pausado || !visible || quieto) return;
    raf = requestAnimationFrame(cuadro); cuadros++;
    let dt = (ahora - ult) / 1000; ult = ahora; if (dt > 0.05) dt = 0.05;
    const t = (ahora - t0) / 1000; orden += (ordenMeta - orden) * Math.min(1, dt * 7);
    const K = 38, D = 7, RADIO = 120;
    // con mouse (no con dedo): el empuje se apaga cuando el mouse se queda quieto, para que el charm se pueda elegir
    if (dedo.mouse && ahora - dedo.ut > 90) dedo.act = Math.max(0, dedo.act - dt * 7);
    const emp = dedo.mouse ? dedo.act : 1;
    for (let i = 0; i < n; i++) {
      const e = E[i], c = casa[i], a = aro[i], col = lista[i].col;
      const oi = Math.min(1, Math.max(0, orden * 1.35 - (i / n) * 0.35)), o = oi * oi * (3 - 2 * oi), fl = 1 - o;
      const hx = c.x + (a.x - c.x) * o + Math.sin(t * 0.5 + c.fase) * 5 * fl, hy = c.y + (a.y - c.y) * o + Math.cos(t * 0.43 + c.fase * 1.7) * 7 * fl;
      let fx = (hx - e.x) * K - e.vx * D, fy = (hy - e.y) * K - e.vy * D;
      if (dedo.dentro) { const dx = e.x - dedo.x, dy = e.y - dedo.y, d = Math.hypot(dx, dy) || 1;
        if (d < RADIO) { const f = (1 - d / RADIO) * emp; fx += (dx / d) * f * f * 2400 * fl + dedo.vx * f * 2; fy += (dy / d) * f * f * 2400 * fl + dedo.vy * f * 2; } }
      e.vx += fx * dt; e.vy += fy * dt; e.x += e.vx * dt; e.y += e.vy * dt;
      const rM = c.r * fl + (col ? 0 : a.r) * o + (col ? e.vx * 0.0016 : -e.vx * 0.0005);
      e.vr += ((rM - e.r) * (col ? 26 : 44) - e.vr * (col ? 3.2 : 7)) * dt; e.r += e.vr * dt;
      e.s += (1 - e.s) * Math.min(1, dt * (5 + (i % 7)));
      pintar(i, (0.2 + 0.8 * e.s) * (1 + (a.t / c.t - 1) * o));
    }
    dedo.vx *= 0.86; dedo.vy *= 0.86;
  }
  function andar() { if (!raf && !pausado && visible && !quieto) { ult = performance.now(); raf = requestAnimationFrame(cuadro); } }
  const zona = op.zona || cont;
  function mover(ev) { const r = cont.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, ah = performance.now(), dt = Math.max(8, ah - dedo.ut);
    if (dedo.dentro) { dedo.vx = (x - dedo.x) / dt * 16; dedo.vy = (y - dedo.y) / dt * 16; } dedo.x = x; dedo.y = y; dedo.dentro = true; dedo.ut = ah; dedo.mouse = ev.pointerType === 'mouse'; dedo.act = 1; andar(); }
  function salir() { dedo.dentro = false; }
  if (!quieto) { zona.addEventListener('pointermove', mover, { passive: true }); zona.addEventListener('pointerdown', mover, { passive: true });
    zona.addEventListener('pointerleave', salir, { passive: true }); zona.addEventListener('pointerup', salir, { passive: true }); zona.addEventListener('pointercancel', salir, { passive: true }); }
  function estadoDe() { return E.map((e) => ({ x: e.x, y: e.y, r: e.r })); }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) andar(); }, { rootMargin: '80px' }) : null; if (io) io.observe(cont);
  const vis = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else andar(); }; document.addEventListener('visibilitychange', vis);
  let rz = 0, anchoPrevio = innerWidth; const alMedir = () => { if (innerWidth === anchoPrevio) return; anchoPrevio = innerWidth; clearTimeout(rz); rz = setTimeout(() => { medir(); andar(); }, 150); }; addEventListener('resize', alMedir);

  const listo = new Promise((ok) => { const im = new Image(); im.onload = im.onerror = () => { medir(); cont.classList.add('es-vivo'); andar(); ok(); }; im.src = op.atlas; });
  return { listo, n, posiciones: estadoDe, atlas(u) { els.forEach((el) => { el.style.backgroundImage = 'url(' + u + ')'; }); }, orden(v) { ordenMeta = Math.max(0, Math.min(1, v)); andar(); }, pausa(v) { pausado = !!v; if (pausado) { cancelAnimationFrame(raf); raf = 0; } else andar(); }, medir,
    estado() { return { cuadros, visible, pausado, n, W, H, modo: quieto ? 'quieto' : 'liviano' }; },
    destruir() { cancelAnimationFrame(raf); if (io) io.disconnect(); document.removeEventListener('visibilitychange', vis); removeEventListener('resize', alMedir); els.forEach((el) => el.remove()); } };
}
