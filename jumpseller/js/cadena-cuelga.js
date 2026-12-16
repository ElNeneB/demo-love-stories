/* v3.6 · Charms dobles de cadena que cuelgan de verdad.
   Las placas (con su argolla) giran con su eslabón; la cadena NO gira: cuelga hacia abajo en la pantalla entre las dos argollas,
   armada con las piezas recortadas de la foto real (js/cadenas-kit.js) sobre una cadenita de puntos con gravedad (Verlet).
   Se balancea al colocarla, al moverla y al pasarle el mouse o el dedo; con movimiento reducido queda quieta.
   API: LS_cadena.kit(imagen) · placa(el, kit, lado, s) · colgar(capa, id, {kit, izq, der, s, fondo, agotado}) · limpiar(capa, ids) · despertar(capa) */
(function () {
  'use strict';
  var KITS = window.LS_CADENAS || {}, RED = matchMedia('(prefers-reduced-motion: reduce)');
  var K0 = 0.74, KMIN = 0.4, PAD = 48, capas = [], corriendo = false, imgs = {};
  function quieto() { return RED.matches || document.documentElement.classList.contains('quieto'); }
  function foto(kit, listo) {
    var o = imgs[kit.img]; if (!o) { o = imgs[kit.img] = { im: new Image(), ok: false, cola: [] }; o.im.decoding = 'async'; o.im.onload = function () { o.ok = true; o.cola.splice(0).forEach(function (f) { f(); }); }; o.im.src = kit.img; }
    if (o.ok) listo && listo(); else if (listo) o.cola.push(listo); return o;
  }
  function kit(i) { return KITS[i] || null; }
  /* placa: un recorte de la foto del tamaño exacto del eslabón (s de ancho), centrado en su hueco; deja marcada la argolla */
  function placa(el, k, lado, s) {
    var p = k.placas[lado], e = s / k.pw, clave = k.img + lado + '|' + s.toFixed(2);
    if (el._clave === clave) return el.firstChild; el._clave = clave;
    el.style.cssText = 'position:absolute;left:50%;top:50%;width:' + (p.r[2] * e).toFixed(2) + 'px;height:' + (p.r[3] * e).toFixed(2) + 'px;margin:' + (-p.c[1] * e).toFixed(2) + 'px 0 0 ' + (-p.c[0] * e).toFixed(2) + 'px;' +
      'background:url(' + k.img + ') ' + (-p.r[0] * e).toFixed(2) + 'px ' + (-p.r[1] * e).toFixed(2) + 'px/' + (k.at[0] * e).toFixed(2) + 'px ' + (k.at[1] * e).toFixed(2) + 'px no-repeat;pointer-events:none';
    el.innerHTML = '<i class="cad__ancla" style="position:absolute;width:0;height:0;left:' + (p.a[0] * e).toFixed(2) + 'px;top:' + (p.a[1] * e).toFixed(2) + 'px"></i>';
    foto(k); return el.firstChild;
  }
  function capaDe(el) { for (var i = 0; i < capas.length; i++) if (capas[i].el === el) return capas[i];
    var cv = document.createElement('canvas'); cv.className = 'cad__lienzo'; cv.setAttribute('aria-hidden', 'true'); el.appendChild(cv);
    var c = { el: el, cv: cv, ctx: cv.getContext('2d'), ch: {}, w: 0, h: 0, fondo: 0, sucio: true }; capas.push(c);
    var zona = el.parentNode;
    zona.addEventListener('pointermove', function (e) { empujar(c, e.clientX, e.clientY, e.movementX || 0, e.movementY || 0); }, { passive: true });
    zona.addEventListener('pointerdown', function (e) { empujar(c, e.clientX, e.clientY, 0, 0, true); }, { passive: true });
    return c; }
  function ancla(c, el, R) { var r = el.getBoundingClientRect(); return [r.left - R.left, r.top - R.top]; }
  function largo(o, k) { var t = 0; o.L = o.kit.piezas.map(function (p) { var l = p.l * o.e * k; t += l; return l; }); o.T = t; o.k = k; }
  function colgar(el, id, op) {
    var c = capaDe(el), o = c.ch[id], nuevo = !o, k = op.kit;
    if (nuevo) { o = c.ch[id] = { id: id, P: null, V: 0, th: k.colg.map(function () { return { a: 0, v: 0 }; }), dormir: 0 }; }
    var cambia = nuevo || o.kit !== k || o.izq !== op.izq || o.der !== op.der || Math.abs(o.s - op.s) > 0.3;
    o.kit = k; o.izq = op.izq; o.der = op.der; o.s = op.s; o.e = op.s / k.pw; o.agotado = !!op.agotado; o.fondo = op.fondo; o.hondo = op.hondo || null; o.vivo = true;
    c.fondo = Math.max(op.fondo || 0, 0);
    foto(k, function () { c.sucio = true; arrancar(); });
    if (cambia) { o.P = null; o.imp = nuevo || op.empuje ? 1 : 0.5; }
    o.dormir = 0; c.sucio = true; arrancar(); return o;
  }
  function limpiar(el, ids) { var c = capaDe(el), q; for (q in c.ch) if (!ids || ids.indexOf(q) < 0) { delete c.ch[q]; c.sucio = true; } arrancar(); }
  function despertar(el) { capas.forEach(function (c) { if (!el || c.el === el) { for (var q in c.ch) c.ch[q].dormir = 0; c.sucio = true; } }); arrancar(); }
  function empujar(c, x, y, dx, dy, toque) {
    var R = null, q, o, i, hubo = false; if (quieto()) return;
    for (q in c.ch) { o = c.ch[q]; if (!o.P) continue; if (!R) R = c.el.getBoundingClientRect();
      var px = x - R.left, py = y - R.top, r = Math.max(26, o.s * 0.6);
      for (i = 1; i < o.P.length - 1; i++) { var p = o.P[i], d = Math.hypot(p[0] - px, p[1] - py); if (d < r) { var f = (1 - d / r) * 0.5;
        if (toque) { p[2] -= (p[0] < px ? -1 : 1) * 2.2 * f; p[3] -= 1.2 * f; } else { p[2] -= Math.max(-9, Math.min(9, dx)) * f; p[3] -= Math.max(-9, Math.min(9, dy)) * f; } hubo = true; } }
      if (hubo) o.dormir = 0; }
    if (hubo) arrancar();
  }
  /* cadenita: puntos [x, y, xAnterior, yAnterior]; extremos fijos en las argollas */
  function sembrar(o, A, B) {
    var n = o.L.length, P = [], acc = 0, i, d = Math.hypot(B[0] - A[0], B[1] - A[1]), hon = Math.sqrt(Math.max(0, o.T * o.T - d * d)) / 2;
    for (i = 0; i <= n; i++) { var t = acc / o.T, x = A[0] + (B[0] - A[0]) * t, y = A[1] + (B[1] - A[1]) * t + Math.sin(Math.PI * t) * hon; P.push([x, y, x, y]); if (i < n) acc += o.L[i]; }
    o.P = P; for (i = 0; i < 260; i++) paso(o, A, B, 1, true);
    P.forEach(function (p) { p[2] = p[0]; p[3] = p[1]; });
  }
  function paso(o, A, B, dt, asentar) {
    var P = o.P, n = P.length - 1, i, it, g = o.s * 0.011 * dt * dt, roz = asentar ? 0.9 : 0.986, mov = 0;
    for (i = 1; i < n; i++) { var p = P[i], vx = (p[0] - p[2]) * roz, vy = (p[1] - p[3]) * roz; p[2] = p[0]; p[3] = p[1]; p[0] += vx; p[1] += vy + g; mov = Math.max(mov, Math.abs(vx) + Math.abs(vy)); }
    P[0][0] = A[0]; P[0][1] = A[1]; P[n][0] = B[0]; P[n][1] = B[1];
    for (it = 0; it < 14; it++) for (i = 0; i < n; i++) { var a = P[i], b = P[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1e-4, f = (d - o.L[i]) / d;
      var wa = i === 0 ? 0 : 0.5, wb = i === n - 1 ? 0 : 0.5; if (!wa && wb) wb = 1; if (!wb && wa) wa = 1;
      a[0] += dx * f * wa; a[1] += dy * f * wa; b[0] -= dx * f * wb; b[1] -= dy * f * wb; }
    return mov;
  }
  function medida(o, A, B, alto, R) { // escala de la cadena: lo más parecida al producto que quepa sin salirse por abajo
    var k = K0, d = Math.hypot(B[0] - A[0], B[1] - A[1]), tot = 0, col = 0;
    o.kit.piezas.forEach(function (p) { tot += p.l; }); o.kit.colg.forEach(function (q) { col = Math.max(col, q.r[3] - q.o[1]); });
    var disp = alto - Math.max(A[1], B[1]) - 4; if (o.hondo) disp = Math.min(disp, o.hondo(A, B, R));
    for (var i = 0; i < 8; i++) { var T = tot * o.e * k, hon = Math.sqrt(Math.max(0, T * T - d * d)) / 2 + (col * 0.55 + 14) * o.e * k + Math.abs(B[1] - A[1]) / 2; if (hon <= disp || k <= KMIN) break; k = Math.max(KMIN, k * Math.max(0.8, disp / hon)); }
    if (tot * o.e * k < d * 1.06) k = d * 1.06 / (tot * o.e); // nunca más corta que la distancia entre argollas
    return k;
  }
  function cuadro() {
    var sigue = false, q;
    capas.forEach(function (c) {
      var hay = false, activo = c.sucio; for (q in c.ch) { hay = true; if (c.ch[q].dormir < 30) activo = true; }
      if (!hay) { if (c.w) { c.cv.width = c.cv.height = 0; c.w = c.h = 0; c.cv.style.display = 'none'; } c.sucio = false; return; }
      if (!activo || !c.el.offsetParent) return;
      var R = c.el.getBoundingClientRect(), W = Math.round(R.width), H = Math.round(R.height + c.fondo), dpr = Math.min(2, window.devicePixelRatio || 1), ctx = c.ctx;
      if (c.w !== W || c.h !== H || c.dpr !== dpr) { c.w = W; c.h = H; c.dpr = dpr; c.cv.width = (W + PAD * 2) * dpr; c.cv.height = (H + PAD * 2) * dpr;
        c.cv.style.cssText = 'display:block;position:absolute;left:' + (-PAD) + 'px;top:' + (-PAD) + 'px;width:' + (W + PAD * 2) + 'px;height:' + (H + PAD * 2) + 'px;pointer-events:none'; }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, c.cv.width, c.cv.height);
      var q0 = quieto(), bajo = 0;
      for (q in c.ch) { var o = c.ch[q]; if (!o.izq.isConnected || !o.der.isConnected) { delete c.ch[q]; continue; }
        var A = ancla(c, o.izq, R), B = ancla(c, o.der, R), f = foto(o.kit);
        if (!o.P) { largo(o, medida(o, A, B, R.height + (o.fondo || 0), R)); sembrar(o, A, B); if (!q0 && o.imp) { var n = o.P.length - 1, i; for (i = 1; i < n; i++) o.P[i][2] -= Math.sin(Math.PI * i / n) * o.s * 0.07 * o.imp; } o.imp = 0; }
        var mov;
        if (q0) { for (var s2 = 0; s2 < 60; s2++) paso(o, A, B, 1, true); mov = 0; o.th.forEach(function (t) { t.a = t.v = 0; }); }
        else { var ax = o.P[1][0] - o.P[1][2]; mov = paso(o, A, B, 1, false); mov = Math.max(mov, paso(o, A, B, 1, false));
          o.kit.colg.forEach(function (cg, j) { var t = o.th[j], p = o.P[Math.min(o.P.length - 1, Math.max(0, cg.j))], vx = p[0] - p[2];
            t.v += (-t.a * 0.06 - t.v * 0.07 - (vx - (t.vx || 0)) * 0.05); t.vx = vx; t.a += t.v; t.a = Math.max(-0.9, Math.min(0.9, t.a)); mov = Math.max(mov, Math.abs(t.v) * 20); }); }
        o.dormir = mov < 0.035 && Math.abs(A[0] - (o.a0 || 0)) + Math.abs(A[1] - (o.a1 || 0)) + Math.abs(B[0] - (o.b0 || 0)) + Math.abs(B[1] - (o.b1 || 0)) < 0.05 ? o.dormir + 1 : 0;
        o.a0 = A[0]; o.a1 = A[1]; o.b0 = B[0]; o.b1 = B[1];
        if (o.dormir < 30) sigue = true;
        if (f.ok) bajo = Math.max(bajo, pintar(ctx, o, f.im, dpr) - R.height);
      }
      c.sucio = false; c.bajo = bajo; if (c.el._alBajo && Math.abs(bajo - (c.bajo0 || 0)) > 1.5) { c.bajo0 = bajo; c.el._alBajo(bajo); }
    });
    if (sigue) requestAnimationFrame(cuadro); else corriendo = false;
  }
  function pintar(ctx, o, im, dpr) {
    var P = o.P, e = o.e * o.k, i, k = o.kit, ymax = 0;
    ctx.globalAlpha = o.agotado ? 0.5 : 1; if ('filter' in ctx) ctx.filter = o.agotado ? 'grayscale(1)' : 'none';
    var pinta = function (r, ox, oy, x, y, ang) { var c = Math.cos(ang) * e * dpr, s = Math.sin(ang) * e * dpr; ctx.setTransform(c, s, -s, c, (x + PAD) * dpr, (y + PAD) * dpr); ctx.drawImage(im, r[0], r[1], r[2], r[3], -ox, -oy, r[2], r[3]); };
    var colg = function (delante) { k.colg.forEach(function (cg, j) { if ((cg.d ? 1 : 0) !== delante) return; var p = P[Math.min(P.length - 1, Math.max(0, cg.j))]; pinta(cg.r, cg.o[0], cg.o[1], p[0], p[1], o.th[j].a); ymax = Math.max(ymax, p[1] + (cg.r[3] - cg.o[1]) * e); }); };
    colg(0);
    for (i = 0; i < P.length - 1; i++) { var pz = k.piezas[i]; ymax = Math.max(ymax, P[i][1] + 6 * e); if (!pz.r) continue; pinta(pz.r, pz.o[0], pz.o[1], P[i][0], P[i][1], Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0])); ymax = Math.max(ymax, P[i][1] + pz.r[3] * 0.5 * e); }
    colg(1);
    ctx.globalAlpha = 1; if ('filter' in ctx) ctx.filter = 'none';
    return ymax;
  }
  function arrancar() { if (!corriendo) { corriendo = true; requestAnimationFrame(cuadro); } }
  if (RED.addEventListener) RED.addEventListener('change', function () { despertar(); });
  window.LS_cadena = { kit: kit, placa: placa, colgar: colgar, limpiar: limpiar, despertar: despertar, estado: function (el) { var c = capaDe(el); return c; } };
})();
