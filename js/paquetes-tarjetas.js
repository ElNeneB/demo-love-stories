/* ================= PAQUETES · tarjetas Unitario y Match (v3.2) — 3 propuestas =================
   Se comparan con ?paq=a | b | c (sin parámetro: a). Todas usan los charms reales del paquete (los mismos de la escena)
   y dejan los botones "Armar el Unitario" / "Armar el Match" tal cual (los maneja js/paquetes.js).
   A · "El llavero": cada tarjeta es una etiqueta colgada de una argolla; los 4 charms se abren en abanico y el colgante
       cuelga sobre la etiqueta. Al pasar el mouse (o tocar) la etiqueta se mece como péndulo y el colgante contrapesa.
       En el Match, dos argollas enlazadas: "para dos".
   B · "La cajita": una caja de regalo con doble marco y cinta fucsia. Al entrar en pantalla la tapa salta y los 5 charms
       salen en abanico con el clic; al pasar el mouse vuelven a saltar; tocar abre y cierra. Match: dos cajas atadas
       con la misma cinta, "para dos".
   C · "La tira": la tarjeta empieza con la pulsera misma, eslabón por eslabón (base + 4 charms + colgante); al entrar se
       cierra eslabón por eslabón con el clic, el mouse levanta los eslabones como una ola y el colgante se mece.
       Match: dos tiras, plateada y dorada, unidas por un broche de corazón.
   Movimiento reducido: todo queda en su lugar, sin vaivén ni saltos. */
(function () {
  'use strict';
  window.LS_registrar(function (A) {
    var $ = A.$, $$ = A.$$, G = A.G, MOV = A.MOV, P = window.LS_pulsera, K = window.LS_paqCharms, menu = $('#paq-menu');
    if (!P || !K || !menu || !G) return;
    var C = P.catalogo, V = document.documentElement.getAttribute('data-paq') || 'a';
    if ('abc'.indexOf(V) < 0) V = 'a';
    var card = { unitario: $('.paqt[data-paq="unitario"]', menu), match: $('.paqt[data-paq="match"]', menu) };
    if (!card.unitario || !card.match) return;
    menu.classList.add('paqv', 'paqv--' + V);
    var SETS = { unitario: [[K.S1, K.C1]], match: [[K.S1, K.C1], [K.S2, K.C2]] };
    var BP = C.bases.plata || C.bases.oro, BO = C.bases.oro || BP;
    var FINO = matchMedia('(hover:hover) and (pointer:fine)').matches;
    function im(p, cls) { var i = new Image(); i.src = C.img(p.i); i.alt = ''; i.draggable = false; i.decoding = 'async'; if (cls) i.className = cls; return i; }
    function el(t, c, par) { var e = document.createElement(t); if (c) e.className = c; if (par) par.appendChild(e); return e; }
    function escenario(cd, cls) { var s = el('div', cls); s.setAttribute('aria-hidden', 'true'); cd.insertBefore(s, cd.firstChild); return s; }
    function alEntrar(e, f) { if (!('IntersectionObserver' in window)) { f(); return; } var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); f(); } }, { rootMargin: '0px 0px -22% 0px' }); io.observe(e); }
    function resorte(k, c, alPintar) { // péndulo amortiguado: se despierta con un empujón y se duerme solo
      var o = { x: 0, v: 0, raf: 0, t: 0 };
      function paso(t) { var dt = Math.min(0.033, (t - o.t) / 1000 || 0.016); o.t = t; o.v += (-k * o.x - c * o.v) * dt; o.x += o.v * dt; alPintar(o.x);
        if (Math.abs(o.x) + Math.abs(o.v) > 0.02) o.raf = requestAnimationFrame(paso); else { o.x = 0; o.v = 0; alPintar(0); o.raf = 0; } }
      o.empujar = function (dv) { if (!MOV) return; o.v = Math.max(-140, Math.min(140, o.v + dv)); if (!o.raf) { o.t = performance.now(); o.raf = requestAnimationFrame(paso); } };
      return o; }
    function interaccion(cd, alMover, alSalir, alTocar) {
      if (!MOV) return; var ux = null;
      cd.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var r = cd.getBoundingClientRect(), vx = ux == null ? 0 : e.clientX - ux; ux = e.clientX; alMover((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, vx, e); }, { passive: true });
      cd.addEventListener('pointerleave', function () { ux = null; if (alSalir) alSalir(); });
      cd.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' || e.target.closest('button,a')) return; var r = cd.getBoundingClientRect(); alTocar((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, e); }, { passive: true });
    }

    /* ---------------- A · el llavero ---------------- */
    function vA() {
      ['unitario', 'match'].forEach(function (id) {
        var cd = card[id], dos = SETS[id].length > 1, s = escenario(cd, 'pqa' + (dos ? ' pqa--dos' : '')), varas = [], colgs = [];
        SETS[id].forEach(function (set, k) {
          var cx = dos ? (k ? 0.9 : -0.9) : 0, aro = el('i', 'pqa__aro', s); aro.style.setProperty('--cx', cx + 'rem');
          var paso = dos ? 30 : 46, base = dos ? (k ? 50 : -50) : 0;
          set[0].forEach(function (p, j) { var v = el('span', 'pqa__v', s), ang = base + (j - 1.5) * paso; v.style.setProperty('--cx', cx + 'rem'); v.appendChild(im(p)); G.set(v, { rotation: ang }); v._a = ang; v._j = j; varas.push(v); });
          var c = el('span', 'pqa__v pqa__v--col', s); c.style.setProperty('--cx', cx + 'rem'); c.appendChild(im(set[1])); c._a = dos ? (k ? -6 : 6) : 0; G.set(c, { rotation: c._a }); colgs.push(c);
        });
        if (!MOV) return;
        var R = resorte(30, 2.6, function (x) { G.set(cd, { rotation: x, transformOrigin: '50% -1.2rem' }); colgs.forEach(function (c) { G.set(c, { rotation: c._a - x * 2.2 }); }); varas.forEach(function (v) { G.set(v, { rotation: v._a + x * (0.3 + v._j * 0.12) }); }); });
        interaccion(cd, function (fx, fy, vx) { if (Math.abs(vx) > 1) R.empujar(vx * 0.9); }, null, function (fx) { R.empujar((fx - 0.5) * 120 || 60); });
        cd.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') R.empujar(id === 'match' ? -45 : 45); });
        alEntrar(cd, function () { setTimeout(function () { R.empujar(id === 'match' ? -70 : 70); }, id === 'match' ? 1000 : 850); });
      });
    }

    /* ---------------- B · la cajita ---------------- */
    var LAZO = '<svg class="pqb__lazo" viewBox="0 0 64 34"><path d="M32 17C22 4 6 2 6 12s16 10 26 5zM32 17c10-13 26-15 26-5s-16 10-26 5z"/><path d="M29 17l-7 15M35 17l7 15"/><circle cx="32" cy="17" r="4.5"/></svg>';
    function vB() {
      ['unitario', 'match'].forEach(function (id) {
        var cd = card[id], s = escenario(cd, 'pqb' + (SETS[id].length > 1 ? ' pqb--dos' : '')), cajas = [];
        SETS[id].forEach(function (set, k) {
          var cj = el('div', 'pqb__caja', s), dentro = el('div', 'pqb__dentro', cj), lista = [set[0][0], set[0][1], set[1], set[0][2], set[0][3]], items = [];
          lista.forEach(function (p, j) { var c = el('span', 'pqb__c' + (j === 2 ? ' pqb__c--col' : ''), dentro); c.appendChild(im(p)); c._j = j; items.push(c); });
          var fr = el('div', 'pqb__frente', cj); el('i', 'pqb__banda', fr);
          var tp = el('div', 'pqb__tapa', cj); el('i', 'pqb__banda', tp); tp.insertAdjacentHTML('beforeend', LAZO);
          cajas.push({ cj: cj, tapa: tp, items: items, k: k, abierta: false });
        });
        if (SETS[id].length > 1) { var lz = el('p', 'pqb__para mano', s); lz.textContent = 'para dos'; }
        function pos(c, j, n) { var w = c.cj.clientWidth * (cajas.length > 1 ? 1.25 : 1), paso = Math.min(w / 4.6, 52);
          c.items.forEach(function (it) { var t = Math.min(it._t || (it._t = it.offsetWidth), paso * 1.18); it.style.width = it.style.height = t + 'px'; it.style.left = it.style.top = (-t / 2) + 'px'; });
          var x = (j - 2) * paso, y = -(c.cj.clientHeight * 0.62) - (2 - Math.abs(j - 2)) * paso * 0.28 - (j === 2 ? paso * 0.15 : 0); return { x: x, y: y, r: (j - 2) * 8 }; }
        var TAPA = function (c) { return { x: c.k ? '6%' : '-6%', y: '-3.1rem', rotation: c.k ? 8 : -8 }; };
        function abrir(c, inst) { c.abierta = true;
          if (inst || !MOV) { c.cj.classList.add('es-abierta'); G.set(c.tapa, TAPA(c)); c.items.forEach(function (it, j) { var q = pos(c, j); G.set(it, { x: q.x, y: q.y, rotation: q.r, scale: 1, opacity: 1 }); }); return; }
          G.timeline().to(c.tapa, Object.assign(TAPA(c), { duration: 0.45, ease: 'back.out(2.6)' })).add(function () { c.cj.classList.add('es-abierta'); }, 0.2)
            .to(c.items, { x: function (j) { return pos(c, j).x; }, y: function (j) { return pos(c, j).y; }, rotation: function (j) { return pos(c, j).r; }, scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2.4)', stagger: { each: 0.06, from: 'center' } }, 0.12)
            .fromTo(c.items[2].firstChild, { rotation: -16 }, { rotation: 0, duration: 1.3, ease: 'elastic.out(1,0.3)' }, 0.5); }
        function cerrar(c) { c.abierta = false; c.cj.classList.remove('es-abierta');
          G.timeline().to(c.items, { x: 0, y: 0, rotation: 0, scale: 0.55, duration: 0.28, ease: 'power3.in', stagger: { each: 0.03, from: 'edges' } }).to(c.tapa, { x: 0, y: 0, rotation: 0, duration: 0.3, ease: 'back.out(2)' }, 0.18); }
        function saltar(c) { if (!c.abierta) { abrir(c); return; } G.fromTo(c.tapa, { y: '-3.1rem' }, { y: '-3.6rem', duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' });
          c.items.forEach(function (it, j) { var q = pos(c, j); G.fromTo(it, { y: q.y }, { y: q.y - 10, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out', delay: Math.abs(j - 2) * 0.05 }); });
          G.fromTo(c.items[2].firstChild, { rotation: 14 }, { rotation: 0, duration: 1.2, ease: 'elastic.out(1,0.3)' }); }
        cajas.forEach(function (c) { G.set(c.items, { scale: 0.55 }); });
        if (!MOV) { cajas.forEach(function (c) { abrir(c, true); }); return; }
        alEntrar(cd, function () { cajas.forEach(function (c, k) { setTimeout(function () { abrir(c); }, 250 + k * 260 + (id === 'match' ? 300 : 0)); }); });
        var ultimo = 0;
        cd.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse' || performance.now() - ultimo < 500) return; ultimo = performance.now(); cajas.forEach(function (c, k) { setTimeout(function () { saltar(c); }, k * 140); }); });
        s.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') { cajas.forEach(function (c) { saltar(c); }); return; } var r = s.getBoundingClientRect(), k = cajas.length > 1 && e.clientX > r.left + r.width / 2 ? 1 : 0, c = cajas[k]; c.abierta ? cerrar(c) : abrir(c); }, { passive: true });
        addEventListener('resize', function () { cajas.forEach(function (c) { if (c.abierta) abrir(c, true); }); });
      });
    }

    /* ---------------- C · la tira ---------------- */
    function vC() {
      ['unitario', 'match'].forEach(function (id) {
        var cd = card[id], s = escenario(cd, 'pqc' + (SETS[id].length > 1 ? ' pqc--dos' : '')), esl = [], colgs = [];
        SETS[id].forEach(function (set, k) {
          var tira = el('div', 'pqc__tira', s), b = k ? BO : BP, orden = [b, set[0][0], set[0][1], 'COL', set[0][2], set[0][3], b];
          orden.forEach(function (p, j) { var l = el('span', 'pqc__l', tira); l._j = j; l._k = k;
            if (p === 'COL') { l.appendChild(im(b)); var cg = el('span', 'pqc__col', l); cg.appendChild(im(set[1])); colgs.push(cg); } else l.appendChild(im(p));
            esl.push(l); });
          if (SETS[id].length > 1 && k === 0) { var br = el('i', 'pqc__broche', s); br.innerHTML = '<svg viewBox="0 0 20 18"><path d="M10 16C3 11 1 8 1.6 5 2.4 1.6 6.6 1 10 4.6 13.4 1 17.6 1.6 18.4 5 19 8 17 11 10 16z"/></svg>'; }
        });
        if (!MOV) return;
        var qy = esl.map(function (l) { return G.quickTo(l, 'y', { duration: 0.35, ease: 'power3.out' }); }), qr = esl.map(function (l) { return G.quickTo(l, 'rotation', { duration: 0.35, ease: 'power3.out' }); });
        var R = resorte(42, 3, function (x) { colgs.forEach(function (c) { G.set(c, { rotation: x }); }); });
        function centro(l) { var r = l.getBoundingClientRect(); return r.left + r.width / 2; }
        interaccion(cd, function (fx, fy, vx, e) { esl.forEach(function (l, i) { var d = (e.clientX - centro(l)) / (l.offsetWidth * 1.4), f = Math.exp(-d * d); qy[i](-f * l.offsetWidth * 0.22); qr[i](-d * f * 6); }); if (Math.abs(vx) > 1) R.empujar(-vx * 1.2); },
          function () { qy.forEach(function (f) { f(0); }); qr.forEach(function (f) { f(0); }); },
          function (fx, fy, e) { esl.forEach(function (l) { var d = Math.abs(e.clientX - centro(l)); G.fromTo(l, { y: 0 }, { y: -l.offsetWidth * 0.25, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out', delay: d / 900 }); }); R.empujar(90); });
        // al entrar: la tira se cierra eslabón por eslabón con el clic
        G.set(esl, { x: function (i) { return (esl[i]._j - 3) * 9; }, rotation: function (i) { return (i % 2 ? 1 : -1) * 14; }, opacity: 0, scale: 0.7 });
        alEntrar(cd, function () { var tl = G.timeline({ delay: id === 'match' ? 0.35 : 0.15 });
          tl.to(esl, { x: 0, rotation: 0, opacity: 1, scale: 1, duration: 0.42, ease: 'back.out(2.6)', stagger: function (i) { return esl[i]._k * 0.42 + Math.abs(esl[i]._j - 3) * 0.07; }, clearProps: 'x,opacity,scale' })
            .add(function () { R.empujar(110); }, '-=0.1'); });
      });
    }

    ({ a: vA, b: vB, c: vC })[V]();
    window.LS_paqTarjetas = { variante: V };
  });
})();
