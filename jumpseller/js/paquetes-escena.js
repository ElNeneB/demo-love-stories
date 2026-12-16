/* ================= PAQUETES · escena (v3.1) =================
   Cinco charms reales flotan sueltos; con el scroll vuelan y se enganchan uno a uno ("clic") hasta cerrar la pulsera
   y cae el sello del Unitario. Luego llega la segunda pulsera, las dos se buscan y se enganchan: Match, "para dos".
   Mouse o dedo: la escena se inclina, los charms se apartan un poco (magnetismo) y el colgante se mece.
   Movimiento reducido: se muestra el estado final, quieto. */
(function () {
  'use strict';
  window.LS_registrar(function (A) {
    var $ = A.$, $$ = A.$$, G = A.G, P = window.LS_pulsera, esc = $('#paqx');
    if (!esc || !P) return;
    var C = P.catalogo, CF = ((window.LS_CONFIG || {}).paquetes || {}).escena || {};
    var FAB = {
      uno: ['charm-destello-coleccion-plateado-gema-corazon-holografica', 'charm-coleccion-roja-mariposa-copia', 'charm-destello-coleccion-plateado-gema-corazon-lila', 'charm-coleccion-flor-flores-rosa-palo'],
      unoColgante: 'charm-colgante-plateado-cherry',
      dos: ['charm-coleccion-amarilla-red-sun', 'charm-destello-coleccion-oro-mariposa-azul', 'charm-destello-coleccion-dorado-gema-rosa-copia', 'charm-destello-coleccion-plateado-star'],
      dosColgante: 'charm-colgante-dorado-corazon-rosado'
    };
    var usados = {};
    function elegir(lista, k, n) { // los de la configuración o los de fábrica; si uno ya no está, otro real en stock del mismo tipo
      var out = [], src = (Array.isArray(lista) && lista.length ? lista : []).concat(FAB[n] || []);
      src.forEach(function (h) { var p = C.porH[h]; if (out.length < k && p && C.hay(p) && !usados[h] && !C.esDoble(p)) { out.push(p); usados[h] = 1; } });
      var tipo = /olgante/.test(n) ? 'colgante' : 'eslabon';
      C.charms.forEach(function (p) { if (out.length < k && p.k === tipo && C.hay(p) && !C.esDoble(p) && !usados[p.h]) { out.push(p); usados[p.h] = 1; } });
      return out;
    }
    var S1 = elegir(CF.uno, 4, 'uno'), C1 = elegir(CF.unoColgante ? [CF.unoColgante] : [], 1, 'unoColgante')[0];
    var S2 = elegir(CF.dos, 4, 'dos'), C2 = elegir(CF.dosColgante ? [CF.dosColgante] : [], 1, 'dosColgante')[0];
    var B1 = C.bases.plata || C.bases.oro, B2 = C.bases.oro || C.bases.plata;
    if (S1.length < 4 || !C1 || !B1) return;
    window.LS_paqCharms = { S1: S1, C1: C1, S2: S2.length === 4 ? S2 : S1, C2: C2 || C1 }; // los usan las tarjetas (js/paquetes-tarjetas.js)

    // v3.7 · regla de la tienda: 18 eslabones; los 5 charms van juntos al frente (abajo) y el colgante, al medio
    var RG = (window.LS_CONFIG || {}).paquetes || {}, N = RG.eslabones >= 12 && RG.eslabones <= 26 ? Math.round(RG.eslabones) : 18, MED = Math.round(N / 2);
    // v3.8 · los 5 charms van repartidos por el óvalo (0 = arriba, sigue como el reloj), con espacios distintos y sin espejo entre las dos pulseras.
    // El colgante, abajo, para que cuelgue. Se evita el lado donde las pulseras se cruzan (derecha de la 1, izquierda de la 2).
    var LUG = N === 18 ? { 1: { s: [15, 1, 8, 12], c: 10 }, 2: { s: [17, 2, 5, 10], c: 8 } }
      : { 1: { s: [MED + 2, MED + 1, MED - 1, MED - 2], c: MED }, 2: { s: [MED + 2, MED + 1, MED - 1, MED - 2], c: MED } };
    var mundo = document.createElement('div'); mundo.className = 'paqx__mundo'; esc.appendChild(mundo);
    function img(p, cls) { var i = new Image(); i.src = C.img(p.i); i.alt = ''; i.draggable = false; i.decoding = 'async'; i.loading = 'lazy'; if (cls) i.className = cls; return i; }
    function anillo(n, sq, col, base) {
      // la pulsera 2 va en dos capas (detrás y delante de la 1) para que las dos se vean enganchadas
      var r = document.createElement('div'), rb = n === 2 ? document.createElement('div') : null; r.className = 'paqx__ring paqx__ring--' + n; mundo.appendChild(r);
      if (rb) { rb.className = 'paqx__ring paqx__ring--atras'; mundo.insertBefore(rb, mundo.firstChild); r.style.zIndex = 3; rb.style.zIndex = 1; }
      var capa = function (k) { if (!rb) return r; var p = pos(k); return p.x < 0 && p.y < 0 ? rb : r; };
      var links = [], charms = [];
      var SLOTS = LUG[n].s, SLOT_COL = LUG[n].c;
      for (var k = 0; k < N; k++) { if (SLOTS.indexOf(k) >= 0 || k === SLOT_COL) continue;
        var l = document.createElement('div'); l.className = 'paqx__l'; l.appendChild(img(base)); l._k = k; capa(k).appendChild(l); links.push(l); }
      sq.concat([col]).forEach(function (p, j) { var c = document.createElement('div'), es = j === 4; c.className = 'paqx__c' + (es ? ' paqx__c--col' : ''); c._k = es ? SLOT_COL : SLOTS[j];
        var inner = document.createElement('div'); inner.className = 'paqx__in'; inner.appendChild(img(p)); c.appendChild(inner); c._in = inner; capa(c._k).appendChild(c); charms.push(c); });
      var clic = document.createElement('i'); clic.className = 'paqx__clic'; r.appendChild(clic);
      return { el: rb ? [rb, r] : r, links: links, charms: charms, clic: clic };
    }
    var g = { R: 100 };
    var R1 = anillo(1, S1, C1, B1), R2 = S2.length === 4 && C2 ? anillo(2, S2, C2, B2) : null;
    function sello(cls, nombre, precio) { var s = document.createElement('div'); s.className = 'paqx__sello ' + cls; s.innerHTML = '<span>' + nombre + '</span><b>' + precio + '</b>'; mundo.appendChild(s); return s; }
    var PQ = (((window.LS_CONFIG || {}).paquetes || {}).lista) || [], pr = function (id, d) { var x = PQ.filter(function (q) { return q && q.id === id; })[0]; return 'S/ ' + (x && x.precio > 0 ? x.precio : d); };
    var sel1 = sello('paqx__sello--1', 'Unitario', pr('unitario', 120)), sel2 = R2 ? sello('paqx__sello--2', 'Match', pr('match', 235)) : null;
    var nota = document.createElement('p'); nota.className = 'paqx__nota mano'; nota.innerHTML = 'para dos <svg viewBox="0 0 60 50" aria-hidden="true"><path d="M30 46C12 32 2 22 4 12 6 3 18 0 30 13 42 0 54 3 56 12 58 22 48 32 30 46z"/></svg>';
    if (R2) mundo.appendChild(nota);
    function fila(id, sq, col) { var t = document.querySelector('.paqt[data-paq="' + id + '"]'); if (!t || !col) return; var f = document.createElement('div'); f.className = 'paqt__fila'; f.setAttribute('aria-hidden', 'true');
      sq.forEach(function (p) { f.appendChild(img(p)); }); var m = document.createElement('span'); m.className = 'mas'; m.textContent = '+'; f.appendChild(m); f.appendChild(img(col));
      if (id === 'match') { var x = document.createElement('span'); x.className = 'por'; x.textContent = '× 2'; f.appendChild(x); }
      var n = t.querySelector('.paqt__n'); n.parentNode.insertBefore(f, n); }
    fila('unitario', S1, C1); fila('match', S2, C2);
    var guia = document.createElement('p'); guia.className = 'paqx__guia mano'; guia.textContent = 'baja y mira cómo se arma'; esc.appendChild(guia);

    /* geometría: se recalcula en cada refresh (cambio de tamaño) */
    function medir() {
      var W = esc.clientWidth, H = esc.clientHeight, R = Math.min(W * 0.31, H * 0.34);
      g = { W: W, H: H, R: R, s: 2 * Math.PI * R / N * 0.98, dx: Math.min(W * 0.24, R * 1.02), esc2: W < 600 ? 0.62 : 0.74 };
      esc.style.setProperty('--s', g.s.toFixed(1) + 'px');
      var rg = mundo.querySelector('.paqx__ring--1'); g.cy = rg ? rg.offsetTop - H / 2 : 0; g.sh = sel1 ? sel1.offsetHeight : 90; // v3.4
    }
    function pos(k) { var a = -Math.PI / 2 + k / N * Math.PI * 2, x = g.R * Math.cos(a), y = g.R * Math.sin(a), r = a * 180 / Math.PI + 90; if (y > 0.5) r += 180; if (r > 180) r -= 360; return { x: x, y: y, r: r }; }
    // dónde flotan sueltos (fracciones del escenario, relativas al centro de su anillo)
    var LIBRE1 = [[-0.36, -0.3, -18], [0.34, -0.33, 14], [-0.4, 0.22, 10], [0.38, 0.18, -12], [0.02, -0.02, 6]];
    var LIBRE2 = [[0.3, -0.36, 16], [0.42, 0.06, -10], [0.18, 0.34, 12], [-0.1, -0.38, -14], [0.36, -0.12, 4]];
    medir();

    R1.el.style.zIndex = 2;

    // v3.4 · pedido 1: sello sobre el borde de arriba de la pulsera izquierda (sin pisarla) y sello al centro de cada pulsera (lado -1 / 1)
    function arriba(sc) { var y = g.cy - (g.R + g.s * 0.5) * g.esc2 - g.sh * sc / 2 - 12; return Math.max(y, -g.H / 2 + g.sh * sc / 2 + 8); }
    function centro(lado) { var m = g.W < 600; var bx = g.dx * 0.62 + g.R * (m ? 0.1 : 0.08); if (g.W < 900) bx = Math.max(bx, g.R * g.esc2); // en tablet, al centro del hueco libre (la otra pulsera tapa parte del círculo)
      return { x: lado * bx, y: m ? g.cy : g.cy - g.R * 0.04, s: m ? (g.W < 360 ? 0.46 : 0.5) : 0.9 }; }
    var tl = G.timeline({ paused: true, defaults: { ease: 'none' } });
    function armar(R, LIB, t0, rapido) {
      var st = rapido ? 0.03 : 0.06;
      R.links.forEach(function (l, i) { var p = function () { return pos(l._k); };
        tl.fromTo(l, { x: function () { return p().x; }, y: function () { return p().y; }, rotation: function () { return p().r - 50; }, scale: 0, opacity: 0 },
          { x: function () { return p().x; }, y: function () { return p().y; }, rotation: function () { return p().r; }, scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2.2)' }, t0 + i * st); });
      var t1 = t0 + R.links.length * st + 0.1;
      var turno = R.charms.map(function (c) { return c._k; }).sort(function (a, b) { return a - b; }); // v3.8: entran siguiendo el óvalo, desde arriba
      R.charms.forEach(function (c, j0) { var L = LIB[j0], p = function () { return pos(c._k); }, col = c.classList.contains('paqx__c--col'), j = turno.indexOf(c._k);
        tl.set(c, { x: function () { return L[0] * g.W; }, y: function () { return L[1] * g.H; }, rotation: L[2], scale: 1.18 }, 0);
        var t = t1 + j * (rapido ? 0.22 : 0.42);
        tl.to(c, { x: function () { return p().x; }, y: function () { return p().y; }, rotation: function () { return col ? 0 : p().r; }, scale: 1, duration: rapido ? 0.3 : 0.42, ease: 'back.out(1.9)' }, t);
        tl.fromTo(R.clic, { x: function () { return p().x; }, y: function () { return p().y; }, scale: 0.55, opacity: 1 }, { x: function () { return p().x; }, y: function () { return p().y; }, scale: 1.6, opacity: 0, duration: 0.26, ease: 'power2.out', immediateRender: false }, t + (rapido ? 0.24 : 0.34));
      });
      return t1 + R.charms.length * (rapido ? 0.22 : 0.42) + 0.3;
    }
    var fin1 = armar(R1, LIBRE1, 0.05, false);
    tl.set(guia, { opacity: 1 }, 0).to(guia, { opacity: 0, duration: 0.3 }, 0.25);
    tl.fromTo(sel1, { scale: 2.6, rotation: -28, opacity: 0, x: function () { return g.R * 0.05; }, y: function () { return g.R * 0.08; } },
      { scale: 1, rotation: -9, opacity: 1, duration: 0.45, ease: 'back.out(2.6)' }, fin1);
    tl.to(mundo, { y: 7, duration: 0.07, yoyo: true, repeat: 1, ease: 'power1.inOut' }, fin1 + 0.32);
    var fin = fin1 + 0.9, VIAJES = []; // tramos en que el sello Unitario se traslada (para las pruebas)
    if (R2) {
      var t2 = fin1 + 1.1;
      tl.set(R2.el, { x: function () { return g.W * 0.7; }, scale: function () { return g.esc2; } }, 0);
      tl.to(R1.el, { x: function () { return -g.dx; }, scale: function () { return g.esc2; }, duration: 0.7, ease: 'power2.inOut' }, t2);
      tl.to(sel1, { x: function () { return g.W < 600 ? -g.dx * 0.62 - g.R * 0.3 : -g.dx - g.R * 0.1; }, y: function () { return arriba(g.W < 600 ? 0.6 : 0.72); }, scale: function () { return g.W < 600 ? 0.6 : 0.72; }, xPercent: -50, yPercent: -50, rotation: -14, duration: 0.7, ease: 'power2.inOut' }, t2);
      var fin2 = armar(R2, LIBRE2, t2 + 0.15, true);
      tl.to(R2.el, { x: function () { return g.dx * (g.W < 600 ? 1.22 : 1.55); }, duration: 0.5, ease: 'power2.out' }, t2);
      // se buscan: un amague y se enganchan
      tl.to(R2.el, { x: function () { return g.dx * 0.95; }, rotation: -6, duration: 0.4, ease: 'power2.inOut' }, fin2)
        .to(R1.el, { rotation: 5, duration: 0.4, ease: 'power2.inOut' }, fin2)
        .to(R2.el, { x: function () { return g.dx * 0.62; }, rotation: 0, duration: 0.45, ease: 'back.out(2.4)' }, fin2 + 0.45)
        .to(R1.el, { x: function () { return -g.dx * 0.62; }, rotation: 0, duration: 0.45, ease: 'back.out(2.4)' }, fin2 + 0.45)
        .fromTo(nota, { clipPath: 'inset(0 100% 0 0)', opacity: 1 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.45, immediateRender: false }, fin2 + 0.85) // v3.5: opacidad también en el destino (si no, al volver a pasar quedaba en 0)
        .fromTo(sel2, { scale: 2.6, rotation: 24, opacity: 0, xPercent: -50, yPercent: -50, x: function () { return centro(1).x; }, y: function () { return centro(1).y; } },
          { scale: function () { return centro(1).s; }, xPercent: -50, yPercent: -50, rotation: 8, opacity: 1, duration: 0.45, ease: 'back.out(2.6)' }, fin2 + 1.05)
        // v3.4 · pedido 1: al terminar, el Unitario baja suave al centro de la pulsera izquierda, en espejo con el Match
        .to(sel1, { x: function () { return centro(-1).x; }, y: function () { return centro(-1).y; }, scale: function () { return centro(-1).s; }, xPercent: -50, yPercent: -50, rotation: -8, duration: 0.6, ease: 'power2.inOut' }, fin2 + 1.2);
      fin = fin2 + 1.8; VIAJES = [[t2, t2 + 0.7], [fin2 + 1.2, fin2 + 1.8]];
    }
    tl.set({}, {}, fin);

    if (!A.MOV) { tl.progress(1); esc.classList.add('es-quieto'); return; }

    /* scroll: la sección se queda quieta mientras se arma */
    var pin = $('.paq__pin');
    var st = ScrollTrigger.create({ trigger: pin, start: function () { return 'top top+=' + Math.round(parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.6); }, end: function () { return '+=' + Math.round(innerHeight * (innerWidth < 900 ? 1.6 : 1.9)); },
      pin: true, scrub: 0.6, animation: tl, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 1, onRefreshInit: function () { medir(); } });
    addEventListener('resize', function () { medir(); });

    /* vida propia: flotan, el colgante se mece */
    var flota = [];
    R1.charms.concat(R2 ? R2.charms : []).forEach(function (c, i) {
      var col = c.classList.contains('paqx__c--col');
      if (col) flota.push(G.fromTo(c._in, { rotation: -9 }, { rotation: 9, duration: 1.5 + i * 0.07, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
      else flota.push(G.fromTo(c._in, { y: -4, rotation: -3 }, { y: 4, rotation: 3, duration: 1.6 + (i % 3) * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: -i * 0.4 }));
    });
    var io = new IntersectionObserver(function (e) { flota.forEach(function (t) { e[0].isIntersecting ? t.resume() : t.pause(); }); }); io.observe(esc);

    /* mouse o dedo: inclinación + magnetismo + empujón al colgante */
    var rx = G.quickTo(mundo, 'rotationX', { duration: 0.6, ease: 'power3.out' }), ry = G.quickTo(mundo, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    var todos = R1.charms.concat(R2 ? R2.charms : []), qx = todos.map(function (c) { return G.quickTo(c._in, 'x', { duration: 0.5, ease: 'power3.out' }); }), qy = todos.map(function (c) { return G.quickTo(c._in, 'yPercent', { duration: 0.5, ease: 'power3.out' }); });
    var ux = 0, ut = 0;
    function mover(e) {
      var r = esc.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      rx(-ny * 10); ry(nx * 12);
      todos.forEach(function (c, i) { var q = c.getBoundingClientRect(), dx = q.left + q.width / 2 - e.clientX, dy = q.top + q.height / 2 - e.clientY, d = Math.hypot(dx, dy), f = Math.max(0, 1 - d / 140);
        qx[i](dx / (d || 1) * f * 14); qy[i](dy / (d || 1) * f * 14); });
      var now = performance.now(), v = (e.clientX - ux) / Math.max(16, now - ut); ux = e.clientX; ut = now;
      if (Math.abs(v) > 0.6) todos.forEach(function (c) { if (c.classList.contains('paqx__c--col')) G.fromTo(c.firstChild.firstChild, { rotation: Math.max(-28, Math.min(28, v * 14)) }, { rotation: 0, duration: 1.4, ease: 'elastic.out(1,0.25)', overwrite: true }); });
    }
    function soltar() { rx(0); ry(0); qx.forEach(function (f) { f(0); }); qy.forEach(function (f) { f(0); }); }
    esc.addEventListener('pointermove', mover, { passive: true }); esc.addEventListener('pointerleave', soltar); esc.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') soltar(); });
    window.LS_paqEscena = { tl: tl, st: st, t2: R2 ? (fin1 + 1.1) / tl.duration() : 1, viajes: VIAJES.map(function (v) { return [v[0] / tl.duration(), v[1] / tl.duration()]; }) };
  });
})();
