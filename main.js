/* Love Stories · "Eslabón por eslabón" · Banana Speed
   GSAP local (gsap, ScrollTrigger, SplitText, Draggable, DrawSVG). Sin otras librerías. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var html = document.documentElement;
  var REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINO = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var WA = '51960231302';
  var G = window.gsap;

  if (!G) { html.classList.remove('motion', 'pre'); }
  var MOV = !!G && !REDUCE;                 // hay movimiento completo
  var CLIC = 'back.out(1.7)', SUAVE = 'power3.out';
  var T = { rap: 0.18, est: 0.28, len: 0.52 };
  if (G) {
    G.registerPlugin(ScrollTrigger, SplitText, Draggable, DrawSVGPlugin);
    G.defaults({ ease: CLIC, duration: T.est });
  }
  var mm = G ? G.matchMedia() : null;

  function wa(texto) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(texto); }
  function soles(n) {
    var s = (Math.round(n * 100) / 100).toFixed(2).replace('.', ',');
    if (s.slice(-3) === ',00') s = s.slice(0, -3);
    return 'S/ ' + s;
  }
  /* nombre para mostrar: limpia los nombres dobles del catálogo ("Angel Wings/Alas de Ángel"). No cambia los datos ni el pedido. */
  var NOMBRES = { 'Suerte/Lucky': 'Suerte', 'Best Friends/BFF': 'Best Friends', 'BFF/Best Friends': 'Best Friends', 'Micrófono/Canto': 'Micrófono', 'Teclado/Piano': 'Piano', 'Dry Martini / Copa': 'Dry Martini', 'Febuary / Febrero': 'Febrero', 'Cassete': 'Casete',
    'MI OTRA MITAD/Corazón imantado · Derecha': 'Mi otra mitad · derecha', 'MI OTRA MITAD/Corazón imantado · Izquierda': 'Mi otra mitad · izquierda', 'FAMILIA': 'Familia' };
  function nombre(n) {
    if (NOMBRES[n]) return NOMBRES[n];
    if (n.indexOf('/') > 0) { var p = n.split('/'); return p[p.length - 1].trim(); }
    return n;
  }
  window.LS_nombre = nombre;
  function fundir(el, vars) { // con movimiento reducido: solo fundido
    if (!G) return;
    G.fromTo(el, { opacity: 0 }, Object.assign({ opacity: 1, duration: T.rap, ease: 'none' }, vars || {}));
  }

  /* ================= PRECARGA + HERO ================= */
  function heroEntra() {
    var h1 = $('.hero__h1');
    if (!MOV || !h1) { if (h1) h1.style.visibility = 'visible'; return; }
    // v2: el titular ya está pintado desde el HTML (no espera al JS); aquí solo entra lo secundario
    G.from('.hero--v2 .hero__texto .rot, .hero__apoyo, .hero__acc', { opacity: 0, y: 14, duration: T.est, ease: SUAVE, stagger: 0.07 });
  }

  function precarga() {
    if (!html.classList.contains('pre') || !MOV) { html.classList.remove('pre'); heroEntra(); return; }
    var pre = $('div.pre');
    try { localStorage.setItem('ls_visto', '1'); } catch (e) {}
    var tl = G.timeline({ onComplete: function () { html.classList.remove('pre'); } });
    tl.fromTo('.pre__fila .esl', { opacity: 0, y: -26, rotation: -10, scale: 1.12 }, { opacity: 1, y: 0, rotation: 0, scale: 1, duration: T.est, ease: CLIC, stagger: 0.09 }, 0.05)
      .to('.pre__hola', { opacity: 1, duration: T.rap, ease: 'none' }, 0.5)
      .to(pre, { yPercent: -100, duration: 0.42, ease: 'power3.inOut' }, 0.92)
      .add(heroEntra, 1.02);
  }

  /* ================= MENÚ PULSERA (hoja con borde curvo) ================= */
  function menu() {
    var btn = $('.nav__abrir'), hoja = $('#hoja');
    if (!btn || !hoja) return;
    var abierta = false, tl = null;
    function cerrar(foco) {
      if (!abierta) return; abierta = false;
      btn.setAttribute('aria-expanded', 'false'); btn.textContent = 'Menú'; html.style.overflow = '';
      var fin = function () { hoja.hidden = true; if (foco) btn.focus(); };
      if (tl) tl.kill();
      if (MOV) { tl = G.timeline({ onComplete: fin }).to(hoja, { yPercent: -100, duration: 0.3, ease: 'power3.in' }); }
      else if (G) { G.to(hoja, { opacity: 0, duration: T.rap, ease: 'none', onComplete: fin }); }
      else fin();
    }
    function abrir() {
      abierta = true; hoja.hidden = false;
      btn.setAttribute('aria-expanded', 'true'); btn.textContent = 'Cerrar'; html.style.overflow = 'hidden';
      if (tl) tl.kill();
      if (MOV) {
        tl = G.timeline();
        tl.fromTo(hoja, { yPercent: -100, opacity: 1 }, { yPercent: 0, duration: T.len, ease: SUAVE }, 0)
          .fromTo('.hoja__curva', { scaleY: 1 }, { scaleY: 0, duration: T.len + 0.12, ease: 'power2.out' }, 0)
          .fromTo('.esl--hoja', { opacity: 0, y: -22, rotation: -3 }, { opacity: 1, y: 0, rotation: 0, duration: T.est, ease: CLIC, stagger: 0.05 }, 0.2);
      } else if (G) { G.set(hoja, { yPercent: 0 }); fundir(hoja); }
      var a = $('a', hoja); if (a) a.focus({ preventScroll: true });
    }
    btn.addEventListener('click', function () { abierta ? cerrar(true) : abrir(); });
    hoja.addEventListener('click', function (e) { if (e.target.closest('a')) cerrar(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(true); });
    matchMedia('(min-width:900px)').addEventListener('change', function (e) { if (e.matches) cerrar(false); });
  }

  /* ================= PROGRESO, CURSOR E IMÁN ================= */
  function progreso() {
    var barra = $('.progreso i'); if (!barra) return;
    if (G) { G.to(barra, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: REDUCE ? true : 0.3 } }); }
  }
  function cursor() {
    if (!MOV || !FINO) return;
    var c = document.createElement('div'); c.className = 'cursor'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
    var x = G.quickTo(c, 'x', { duration: 0.22, ease: 'power3.out' }), y = G.quickTo(c, 'y', { duration: 0.22, ease: 'power3.out' });
    var ux = -1, uy = -1;
    function mirar(el) {
      var t = el && el.closest ? el.closest('[data-cursor]') : null;
      var a = !t && el && el.closest ? el.closest('a,button,input,select,label,[role="button"]') : null;
      c.classList.toggle('es-texto', !!t); c.classList.toggle('es-accion', !!a);
      c.textContent = t ? t.getAttribute('data-cursor') : '';
    }
    addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      ux = e.clientX; uy = e.clientY; x(ux); y(uy); c.classList.add('es-visible'); mirar(e.target);
    }, { passive: true });
    var sc; addEventListener('scroll', function () { if (ux < 0 || sc) return; sc = requestAnimationFrame(function () { sc = 0; mirar(document.elementFromPoint(ux, uy)); }); }, { passive: true });
    document.addEventListener('pointerleave', function () { c.classList.remove('es-visible'); });
  }
  /* pulsación con intención: baja a 0,97, rebota a 1,02 y vuelve a 1 (< 150 ms la bajada) */
  function pulsaciones() {
    if (!MOV) return;
    document.addEventListener('pointerdown', function (e) { var b = e.target.closest && e.target.closest('.btn'); if (!b) return;
      G.to(b, { scale: 0.97, duration: 0.09, ease: 'power2.out', overwrite: 'auto' });
      var sube = function () { removeEventListener('pointerup', sube); removeEventListener('pointercancel', sube);
        G.to(b, { keyframes: [{ scale: 1.02, duration: 0.12, ease: 'power2.out' }, { scale: 1, duration: 0.16, ease: 'power2.inOut' }], overwrite: 'auto' }); };
      addEventListener('pointerup', sube); addEventListener('pointercancel', sube); }, { passive: true });
  }
  function imanes() {
    if (!MOV || !FINO) return;
    $$('[data-iman]').forEach(function (el) {
      var x = G.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' }), y = G.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
      var zona = el.parentElement;
      zona.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        var d = Math.hypot(dx, dy), radio = Math.max(r.width, 140);
        if (d < radio) { x(dx * 0.28); y(dy * 0.34); } else { x(0); y(0); }
      });
      zona.addEventListener('pointerleave', function () { G.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.45)', overwrite: 'auto' }); });
    });
  }

  /* ================= ARRANQUE ================= */
  var modulos = [];                       // cada sección se registra aquí
  window.LS_registrar = function (f) { modulos.push(f); };
  function arrancar() {
    menu(); progreso(); cursor();
    var bajo = function () { html.classList.toggle('es-bajo', scrollY > 48); }; addEventListener('scroll', bajo, { passive: true }); bajo();
    var listos = function () { precarga(); };
    if (document.fonts && document.fonts.ready) {
      var hecho = false, una = function () { if (!hecho) { hecho = true; listos(); } };
      document.fonts.ready.then(una); setTimeout(una, 700);
    } else listos();
    modulos.forEach(function (f) { try { f(API); } catch (e) { console.error(e); } });
    imanes(); pulsaciones();
    if (G) addEventListener('load', function () { ScrollTrigger.refresh(); });
  }
  var API = { $: $, $$: $$, G: G, MOV: MOV, REDUCE: REDUCE, FINO: FINO, CLIC: CLIC, SUAVE: SUAVE, T: T, mm: mm, wa: wa, soles: soles, fundir: fundir };
  window.LS = API;
  if (document.readyState === 'complete') setTimeout(arrancar, 0); else document.addEventListener('DOMContentLoaded', arrancar);
})();

/* ================= 2 · CREA TU PULSERA ================= */
(function () {
  'use strict';
  window.LS_registrar(function (A) {
    var $ = A.$, $$ = A.$$, G = A.G, MOV = A.MOV, soles = A.soles;
    var D = window.LS_DATOS, sec = $('#crea');
    if (!sec) return;
    var huecosEl = $('#huecos'), aro = $('#aro'), bandeja = $('#bandeja'), pest = $('#pestanas');
    if (!D) { bandeja.innerHTML = '<p class="bandeja__vacio">No pudimos cargar los charms. Escríbenos y la armamos contigo por WhatsApp.</p>'; return; }

    var IMG = function (st, t) { return 'assets/productos/' + st + '-t-' + (t || 400) + '.webp'; };
    var porH = {}; D.productos.forEach(function (p) { porH[p.h] = p; });
    var BASE = { plata: porH['charm-base-plata-unitario'], oro: porH['charm-base-oro-brillante-unitario'] };
    var P_BASE = BASE.plata ? BASE.plata.p : 4;
    // charms que entran en un eslabón (sin accesorios, bases ni dobles: los dobles ocupan dos y se piden por WhatsApp)
    var CHARMS = D.productos.filter(function (p) { return (p.k === 'eslabon' || p.k === 'colgante') && !/doble/i.test(p.tt) && p.d !== false; });
    var COLS = D.colecciones.filter(function (c) { return ['playa', 'accesorios', 'charms-dobles'].indexOf(c.h) < 0; })
      .map(function (c) { return { h: c.h, t: c.t, items: CHARMS.filter(function (p) { return p.c.indexOf(c.h) >= 0; }) }; })
      .filter(function (c) { return c.items.length > 0; });

    var E = { cm: 16, aj: 2, base: 'plata', sl: [], meta: 0, col: COLS.length ? COLS[0].h : '', q: '', pag: 1 };
    try { var g = JSON.parse(localStorage.getItem('ls_pulsera') || 'null');
      if (g && g.cm >= 14 && g.cm <= 21) { E.cm = g.cm; E.aj = g.aj === 3 ? 3 : 2; E.base = g.base === 'oro' ? 'oro' : 'plata'; E.sl = (g.sl || []).map(function (h) { return porH[h] ? h : null; }); }
    } catch (e) {}
    function n() { return E.cm + E.aj; }
    function ajustarLargo() {
      var N = n(), fuera = [];
      while (E.sl.length < N) E.sl.push(null);
      if (E.sl.length > N) {
        var sobran = E.sl.splice(N).filter(Boolean);
        sobran.forEach(function (h) { var i = E.sl.indexOf(null); if (i >= 0) E.sl[i] = h; else fuera.push(porH[h].n); });
      }
      if (E.meta >= N || E.sl[E.meta]) E.meta = E.sl.indexOf(null);
      return fuera;
    }
    function guardar() { try { localStorage.setItem('ls_pulsera', JSON.stringify({ cm: E.cm, aj: E.aj, base: E.base, sl: E.sl })); } catch (e) {} }

    /* ---- aviso para lector de pantalla (uno solo, con retraso) ---- */
    var avisoT; function aviso(t) { clearTimeout(avisoT); avisoT = setTimeout(function () { $('#aviso').textContent = t; }, 600); }
    function plural(k, uno, varios) { return k + ' ' + (k === 1 ? uno : varios); }

    /* ---- geometría: eslabones repartidos a distancia igual sobre un óvalo ---- */
    function geometria() {
      var W = aro.clientWidth, H = aro.clientHeight, N = n(), s = 40, pts = [];
      for (var it = 0; it < 3; it++) {
        var a = W / 2 - s * 0.56, b = H / 2 - s * 0.5, M = 720, acc = [0], px = [], i;
        for (i = 0; i <= M; i++) { var t = -Math.PI / 2 + i / M * Math.PI * 2; px.push([a * Math.cos(t), b * Math.sin(t)]); if (i) acc.push(acc[i - 1] + Math.hypot(px[i][0] - px[i - 1][0], px[i][1] - px[i - 1][1])); }
        var per = acc[M]; s = Math.min(per / N * 0.985, H * 0.34, 86); pts = [];
        for (var k = 0, j = 0; k < N; k++) { var d = per * k / N; while (acc[j + 1] < d) j++;
          var p0 = px[j], p1 = px[Math.min(j + 1, M)], ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180 / Math.PI;
          if (p0[1] > 0.5) ang += 180;                      // la mitad de abajo se lee derecha
          if (ang > 180) ang -= 360; if (ang < -180) ang += 360;
          pts.push({ x: p0[0], y: p0[1], r: ang }); }
      }
      return { s: s, pts: pts };
    }

    /* ---- dibujar la pulsera ---- */
    var geo = null;
    function hueco(i) { return huecosEl.children[i]; }
    function pintarHueco(i) {
      var li = hueco(i), h = E.sl[i], p = h ? porH[h] : null, b = li.firstChild;
      li.classList.toggle('es-lleno', !!p); li.classList.toggle('es-meta', i === E.meta && !p);
      b.setAttribute('aria-label', 'Eslabón ' + (i + 1) + ': ' + (p ? p.n + ', ' + soles(p.p).replace(' ', ' ') + '. Toca para quitarlo' : 'vacío' + (i === E.meta ? ', aquí va tu próximo charm' : '')));
      var base = b.querySelector('.hueco__base'), ch = b.querySelector('.hueco__charm');
      var bsrc = BASE[E.base] ? IMG(BASE[E.base].i) : ''; if (base.getAttribute('src') !== bsrc) base.setAttribute('src', bsrc);
      if (p) {
        if (!ch) { ch = new Image(); ch.className = 'hueco__charm'; ch.alt = ''; b.appendChild(ch); }
        if (ch.getAttribute('src') !== IMG(p.i)) ch.src = IMG(p.i);
        ch.classList.toggle('es-colgante', p.k === 'colgante');
        if (G && geo && geo.pts[i]) { if (p.k === 'colgante') { ch._r = -geo.pts[i].r; G.set(ch, { xPercent: -50, x: 0, rotation: ch._r, transformOrigin: '50% ' + (geo.s * 0.36).toFixed(1) + 'px' }); } else { ch._r = 0; G.set(ch, { clearProps: 'transform' }); } }
      } else if (ch) ch.remove();
    }
    function dibujar(anima) {
      var N = n(); geo = geometria(); huecosEl.style.setProperty('--s', geo.s + 'px');
      while (huecosEl.children.length > N) huecosEl.lastChild.remove();
      while (huecosEl.children.length < N) {
        var li = document.createElement('li'); li.className = 'hueco';
        li.innerHTML = '<button type="button" class="hueco__b" data-accion="eslabon"><img class="hueco__base" alt="" width="120" height="100"></button>';
        huecosEl.appendChild(li); li._nuevo = true;
      }
      for (var i = 0; i < N; i++) {
        var el = hueco(i), pt = geo.pts[i]; el.dataset.i = i; pintarHueco(i);
        var tr = 'translate(' + pt.x.toFixed(1) + 'px,' + pt.y.toFixed(1) + 'px) rotate(' + pt.r.toFixed(1) + 'deg)';
        if (G && MOV && anima && !el._nuevo) G.to(el, { x: pt.x, y: pt.y, rotation: pt.r, duration: A.T.est, ease: A.CLIC, overwrite: true });
        else if (G) { G.set(el, { x: pt.x, y: pt.y, rotation: pt.r }); if (anima && el._nuevo) { MOV ? G.from(el, { scale: 0.4, opacity: 0, duration: A.T.est, ease: A.CLIC }) : A.fundir(el); } }
        else el.style.transform = tr;
        el._nuevo = false;
      }
    }

    /* ---- total con contador animado ---- */
    var cuentaObj = { v: 0 }, totalEl = $('#aro-total');
    function totales() {
      var ch = E.sl.filter(Boolean).map(function (h) { return porH[h]; }), vac = n() - ch.length;
      var sum = ch.reduce(function (a, p) { return a + p.p; }, 0);
      return { ch: ch, vac: vac, sum: sum, total: sum + vac * P_BASE };
    }
    function pintarTotal(inst) {
      var t = totales();
      $('#aro-cuenta').textContent = plural(n(), 'eslabón', 'eslabones');
      $('#aro-det').textContent = t.ch.length ? plural(t.ch.length, 'charm', 'charms') + (t.vac ? ' y ' + plural(t.vac, 'eslabón base', 'eslabones base') + ' a ' + soles(P_BASE) : ', pulsera completa') : plural(t.vac, 'eslabón base', 'eslabones base') + ' a ' + soles(P_BASE);
      if (G && MOV && !inst) G.to(cuentaObj, { v: t.total, duration: 0.36, ease: 'power2.out', overwrite: true, onUpdate: function () { totalEl.textContent = soles(Math.round(cuentaObj.v)); }, onComplete: function () { totalEl.textContent = soles(t.total); } });
      else { cuentaObj.v = t.total; totalEl.textContent = soles(t.total); }
      $('#lectura').innerHTML = E.cm + '&nbsp;cm de muñeca son <b>' + plural(n(), 'eslabón', 'eslabones') + '</b>';
      $('#nota-aro').hidden = t.ch.length > 0;
      $('#vaciar').hidden = t.ch.length === 0;
      // el mismo texto es el mensaje de WhatsApp
      var L = ['Hola Love Stories, vengo de la web. Quiero esta pulsera:', '', 'Muñeca: ' + E.cm + ' cm, ' + (E.aj === 2 ? 'a la medida' : 'suelta') + ' (' + plural(n(), 'eslabón', 'eslabones') + ')', 'Base: ' + (E.base === 'oro' ? 'dorada' : 'plateada')];
      if (t.ch.length) { L.push('', 'Charms y su posición:'); E.sl.forEach(function (h, i) { if (h) L.push((i + 1) + '. ' + porH[h].n + ' (' + soles(porH[h].p).replace(' ', ' ') + ')'); }); }
      else L.push('', 'Todavía no elijo charms, ¿me ayudan?');
      if (t.vac) L.push('', 'Eslabones base: ' + t.vac + ' x ' + soles(P_BASE).replace(' ', ' ') + ' = ' + soles(t.vac * P_BASE).replace(' ', ' '));
      L.push('Total referencial: ' + soles(t.total).replace(' ', ' '));
      $('#pedir').href = A.wa(L.join('\n'));
      $$('.charm', bandeja).forEach(function (b) { b.classList.toggle('es-puesto', E.sl.indexOf(b.dataset.h) >= 0); });
    }

    /* ---- poner y quitar ---- */
    function siguienteMeta() { var i = E.sl.indexOf(null, E.meta); if (i < 0) i = E.sl.indexOf(null); var ant = E.meta; E.meta = i; if (ant >= 0 && hueco(ant)) pintarHueco(ant); if (i >= 0) pintarHueco(i); }
    function encajar(i) { // el clic: llega, se pasa y asienta
      var ch = hueco(i).querySelector('.hueco__charm'); if (!ch || !G) return;
      if (MOV) { var r0 = ch._r || 0; G.fromTo(ch, { scale: 1.32, rotation: r0 - 9, y: -10 }, { scale: 1, rotation: r0, y: 0, duration: A.T.est, ease: 'back.out(2.2)' });
        G.fromTo(hueco(i).firstChild, { scale: 0.9 }, { scale: 1, duration: A.T.est, ease: A.CLIC }); }
      else A.fundir(ch);
    }
    function poner(h, i, desde) {
      if (i == null || i < 0) i = E.meta;
      if (i < 0) { aviso('Tu pulsera ya está completa. Toca un eslabón para cambiarlo.'); if (MOV) G.fromTo(aro, { x: -6 }, { x: 0, duration: 0.4, ease: 'elastic.out(1,0.3)' }); return; }
      var p = porH[h];
      var fin = function () { E.sl[i] = h; pintarHueco(i); encajar(i); if (E.meta === i || E.meta < 0) { E.meta = i; siguienteMeta(); } guardar(); pintarTotal();
        aviso(p.n + ' en el eslabón ' + (i + 1) + '. Total referencial ' + soles(totales().total).replace(' ', ' ') + '.'); };
      if (MOV && desde) { // vuela desde la bandeja hasta su eslabón
        var a = desde.getBoundingClientRect(), b = hueco(i).getBoundingClientRect(), v = desde.cloneNode(); v.className = 'vuela'; v.removeAttribute('loading');
        v.style.width = a.width + 'px'; v.style.height = 'auto'; document.body.appendChild(v);
        G.fromTo(v, { x: a.left, y: a.top, scale: 1 }, { x: b.left + b.width / 2 - a.width / 2, y: b.top + b.height / 2 - a.height / 2, scale: b.width / a.width, rotation: geo.pts[i].r, duration: 0.24, ease: 'power2.in', onComplete: function () { v.remove(); fin(); } });
      } else fin();
    }
    function quitar(i) {
      var h = E.sl[i]; if (!h) return; var ch = hueco(i).querySelector('.hueco__charm');
      var fin = function () { E.sl[i] = null; var ant = E.meta; E.meta = i; if (ant >= 0) pintarHueco(ant); pintarHueco(i); guardar(); pintarTotal(); aviso('Quitaste ' + porH[h].n + '.'); };
      if (G && ch) G.to(ch, MOV ? { scale: 0.5, opacity: 0, y: 12, duration: A.T.rap, ease: 'power2.in', onComplete: fin } : { opacity: 0, duration: 0.12, ease: 'none', onComplete: fin }); else fin();
    }
    huecosEl.addEventListener('click', function (e) {
      var li = e.target.closest('.hueco'); if (!li) return; var i = +li.dataset.i;
      if (E.sl[i]) quitar(i); else { var ant = E.meta; E.meta = i; if (ant >= 0) pintarHueco(ant); pintarHueco(i); if (MOV) G.fromTo(li.firstChild, { scale: 0.86 }, { scale: 1, duration: A.T.est, ease: A.CLIC }); }
    });

    /* ---- bandeja ---- */
    var drags = [];
    function lista() {
      var q = E.q.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      if (q) return CHARMS.filter(function (p) { return (p.n + ' ' + p.g).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').indexOf(q) >= 0; });
      var c = COLS.filter(function (x) { return x.h === E.col; })[0]; return c ? c.items : [];
    }
    function pintarBandeja() {
      drags.forEach(function (d) { d.kill(); }); drags = [];
      var L = lista(), tope = E.pag * 24, ver = L.slice(0, tope);
      bandeja.innerHTML = ver.length ? ver.map(function (p) {
        return '<button type="button" class="charm' + (E.sl.indexOf(p.h) >= 0 ? ' es-puesto' : '') + '" data-h="' + p.h + '" data-accion="charm" data-cursor="llévalo" aria-label="' + window.LS_nombre(p.n).replace(/"/g, '') + ', ' + soles(p.p).replace(' ', ' ') + '. Agregar a la pulsera">' +
          '<span class="charm__img"><img src="' + IMG(p.i) + '" alt="" loading="lazy" decoding="async" width="120" height="120"></span><span class="charm__n">' + window.LS_nombre(p.n) + '</span><span class="charm__p">' + soles(p.p) + '</span></button>';
      }).join('') : '<p class="bandeja__vacio">No encontramos «' + E.q.replace(/[<>&]/g, '') + '». Prueba con otra palabra o pídelo por WhatsApp.</p>';
      var mas = $('#mas'); mas.hidden = L.length <= tope; if (!mas.hidden) mas.textContent = 'Ver más charms (' + (L.length - tope) + ')';
      $$('.pestana', pest).forEach(function (b) { b.setAttribute('aria-selected', String(!E.q && b.dataset.c === E.col)); });
      arrastres();
    }
    pest.innerHTML = COLS.map(function (c) { return '<button type="button" class="pestana" role="tab" data-c="' + c.h + '" data-accion="coleccion">' + c.t + '</button>'; }).join('');
    pest.addEventListener('click', function (e) { var b = e.target.closest('.pestana'); if (!b) return; E.col = b.dataset.c; E.q = ''; $('#busca').value = ''; E.pag = 1; pintarBandeja(); bandeja.scrollLeft = 0;
      if (G) { var it = $$('.charm', bandeja).slice(0, 12); MOV ? G.fromTo(it, { y: 16, opacity: 0, rotation: 4 }, { y: 0, opacity: 1, rotation: 0, duration: A.T.est, ease: A.CLIC, stagger: { amount: 0.22 }, clearProps: 'transform,opacity' }) : A.fundir(it); } });
    $('#busca').addEventListener('input', function (e) { E.q = e.target.value; E.pag = 1; pintarBandeja(); });
    $('#mas').addEventListener('click', function () { var antes = $$('.charm', bandeja).length; E.pag++; pintarBandeja(); var nuevo = $$('.charm', bandeja)[antes]; if (nuevo) nuevo.focus({ preventScroll: true }); });
    bandeja.addEventListener('click', function (e) { var b = e.target.closest('.charm'); if (!b) return; poner(b.dataset.h, null, b.querySelector('img')); });
    $('#vaciar').addEventListener('click', function () { E.sl = E.sl.map(function () { return null; }); E.meta = 0; guardar(); dibujar(false); pintarTotal(); aviso('Pulsera vacía.'); });

    /* ---- Draggable (escritorio): arrastra el charm hasta su eslabón ---- */
    function cerca(el) {
      var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, mejor = -1, dm = 1e9;
      for (var i = 0; i < huecosEl.children.length; i++) { var h = hueco(i).getBoundingClientRect(), d = Math.hypot(h.left + h.width / 2 - cx, h.top + h.height / 2 - cy); if (d < dm) { dm = d; mejor = i; } }
      return dm < Math.max(70, geo.s * 1.25) ? mejor : -1;
    }
    function marcar(i) { $$('.hueco.es-cerca', huecosEl).forEach(function (x) { x.classList.remove('es-cerca'); }); if (i >= 0) hueco(i).classList.add('es-cerca'); }
    function arrastres() {
      if (!G || !MOV || !A.FINO || !matchMedia('(min-width:900px)').matches) return;
      $$('.charm', bandeja).forEach(function (b) {
        drags.push(Draggable.create(b, { type: 'x,y', minimumMovement: 7, zIndexBoost: true,
          onDragStart: function () { G.to(b, { scale: 1.08, rotation: -4, duration: A.T.rap, ease: A.SUAVE }); },
          onDrag: function () { marcar(cerca(b.querySelector('img'))); },
          onDragEnd: function () { var i = cerca(b.querySelector('img')); marcar(-1);
            if (i >= 0) { if (E.sl[i]) { E.sl[i] = null; } E.meta = i; poner(b.dataset.h, i, null); G.set(b, { x: 0, y: 0, scale: 1, rotation: 0 }); G.from(b, { opacity: 0, duration: A.T.est, ease: 'none' }); }
            else G.to(b, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.45, ease: 'elastic.out(1,0.55)' }); }
        })[0]);
      });
    }

    /* ---- la cinta métrica (talla) ---- */
    var tira = $('#cinta-tira'), rango = $('#cm'), cintaD = null;
    tira.innerHTML = [14, 15, 16, 17, 18, 19, 20, 21].map(function (c) { return '<span class="cinta__cm" data-cm="' + c + '">' + c + '<small>cm</small></span>'; }).join('');
    function u() { return tira.firstChild.getBoundingClientRect().width || 74; }
    function cintaA(inst) {
      var x = -(E.cm - 14) * u();
      $$('.cinta__cm', tira).forEach(function (s) { s.classList.toggle('es-actual', +s.dataset.cm === E.cm); });
      if (G) { (MOV && !inst) ? G.to(tira, { x: x, duration: A.T.est, ease: A.CLIC, overwrite: true }) : G.set(tira, { x: x }); } else tira.style.transform = 'translateX(' + x + 'px)';
      rango.value = E.cm; rango.setAttribute('aria-valuetext', E.cm + ' centímetros, ' + n() + ' eslabones');
    }
    function talla(cm, inst) {
      cm = Math.max(14, Math.min(21, Math.round(cm))); var cambia = cm !== E.cm; E.cm = cm;
      var fuera = ajustarLargo(); cintaA(inst); if (cambia || inst) { dibujar(!inst); pintarTotal(inst); guardar(); }
      if (fuera.length) { var msj = 'Con esta talla ya no ' + (fuera.length === 1 ? 'entra ' : 'entran ') + fuera.map(window.LS_nombre).join(', ') + '. Súbele la talla si ' + (fuera.length === 1 ? 'lo' : 'los') + ' quieres de vuelta.'; aviso(msj); if (window.LS_toast) window.LS_toast(msj); }
    }
    rango.addEventListener('input', function () { talla(+rango.value); });
    tira.addEventListener('click', function (e) { var s = e.target.closest('.cinta__cm'); if (s) talla(+s.dataset.cm); });
    if (G) cintaD = Draggable.create(tira, { type: 'x', minimumMovement: 4, cursor: 'grab', activeCursor: 'grabbing',
      onDrag: function () { var cm = 14 + Math.round(-this.x / u()); cm = Math.max(14, Math.min(21, cm)); if (cm !== E.cm) { E.cm = cm; var f = ajustarLargo(); if (f.length && window.LS_toast) window.LS_toast('Con esta talla ya no ' + (f.length === 1 ? 'entra ' : 'entran ') + f.map(window.LS_nombre).join(', ') + '.'); $$('.cinta__cm', tira).forEach(function (s) { s.classList.toggle('es-actual', +s.dataset.cm === E.cm); }); dibujar(true); pintarTotal(); rango.value = cm; } },
      onDragEnd: function () { guardar(); cintaA(false); } })[0];
    $$('input[name="ajuste"]', sec).forEach(function (r) { r.checked = +r.value === E.aj; r.addEventListener('change', function () { E.aj = +r.value; var f = ajustarLargo(); dibujar(true); pintarTotal(); guardar(); cintaA(true); }); });
    $$('input[name="base"]', sec).forEach(function (r) { r.checked = r.value === E.base; r.addEventListener('change', function () { E.base = r.value; for (var i = 0; i < n(); i++) pintarHueco(i); guardar(); pintarTotal(true);
      if (G) { var bs = $$('.hueco:not(.es-lleno) .hueco__base', huecosEl); MOV ? G.fromTo(bs, { rotationY: 90 }, { rotationY: 0, duration: A.T.est, ease: A.CLIC, stagger: { amount: 0.25 } }) : A.fundir(bs); } }); });

    /* ---- arranque de la sección ---- */
    ajustarLargo(); dibujar(false); cintaA(true); pintarBandeja(); pintarTotal(true);
    var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { dibujar(false); cintaA(true); }, 150); });
    if (G && MOV) { // entrada propia de la sección: los eslabones se cierran en ronda
      G.from('#huecos .hueco__b', { scale: 0, rotation: -40, duration: A.T.est, ease: A.CLIC, stagger: { amount: 0.42 }, scrollTrigger: { trigger: aro, start: 'top 78%', once: true } });
      G.from('.aro__centro', { opacity: 0, scale: 0.9, duration: A.T.len, ease: A.SUAVE, scrollTrigger: { trigger: aro, start: 'top 78%', once: true }, delay: 0.3 });
    }
    window.LS_pulsera = { estado: E, poner: poner, quitar: quitar, talla: talla, totales: totales };
  });
})();

/* ================= 3–10 · RESTO DE SECCIONES ================= */
(function () {
  'use strict';
  window.LS_registrar(function (A) {
    var $ = A.$, $$ = A.$$, G = A.G, MOV = A.MOV, soles = A.soles, D = window.LS_DATOS || { productos: [], colecciones: [] };
    var IMG = function (st, t) { return 'assets/productos/' + st + '-' + (t || 800) + '.webp'; };
    var IMGT = function (st) { return 'assets/productos/' + st + '-t-400.webp'; };
    var porH = {}; D.productos.forEach(function (p) { porH[p.h] = p; });
    var una = function (el, start) { return { trigger: el, start: start || 'top 78%', once: true }; };

    /* ---- 3 · frase: líneas que suben detrás de una máscara + fotos que se destapan (premium, sin rebote) ---- */
    (function () {
      var t = $('.frase__t'); if (!t || !G) return;
      if (!MOV) return;
      var sp = new SplitText(t, { type: 'lines', linesClass: 'linea-in', aria: 'auto' });
      sp.lines.forEach(function (l) { var w = document.createElement('span'); w.className = 'linea'; l.parentNode.insertBefore(w, l); w.appendChild(l); l.style.display = 'block'; });
      G.from(sp.lines, { yPercent: 108, duration: 0.6, ease: A.SUAVE, stagger: 0.09, scrollTrigger: una(t, 'top 80%') });
      $$('.frase__f').forEach(function (f, i) {
        G.to(f.querySelector('img'), { clipPath: 'inset(0% 0 0 0)', duration: 0.6, ease: 'power3.inOut', scrollTrigger: una(f, 'top 82%'), delay: i * 0.12 });
        G.fromTo(f.querySelector('img'), { scale: 1.18 }, { scale: 1, duration: 0.9, ease: A.SUAVE, scrollTrigger: una(f, 'top 82%'), delay: i * 0.12 });
      });
    })();

    /* ---- 4 · capítulos: foto que sigue al cursor (escritorio); carrusel nativo (celular) ---- */
    (function () {
      var lista = $('#caps-lista'); if (!lista) return;
      var pref = { 'iniciales': 'charm-destello-coleccion-iniciales-l', 'meses-1': 'charm-destello-coleccion-meses-may-mayo', 'frontpage': 'charm-destello-coleccion-dorado-ojo-turco', 'colgantes': 'charm-colgante-plateado-estrella', 'charms-dorados': 'charm-edicion-san-valentin-soul-mate', 'meses': 'charm-colgante-coleccion-mar-tortuga-marina-verde-copia-1' };
      $$('.cap', lista).forEach(function (li) {
        var c = li.dataset.col, p = porH[pref[c]] && porH[pref[c]].c.indexOf(c) >= 0 ? porH[pref[c]] : null;
        if (!p) p = D.productos.filter(function (x) { return x.c.indexOf(c) >= 0 && !x.q; })[0] || D.productos.filter(function (x) { return x.c.indexOf(c) >= 0; })[0];
        var im = li.querySelector('img'); if (p && im) { im.src = IMGT(p.i); li.dataset.img = IMG(p.i, p.q ? 800 : 800); } else if (im) im.parentNode.hidden = true;
      });
      if (!G || !A.FINO) return;
      A.mm.add('(min-width:900px) and (prefers-reduced-motion: no-preference)', function () {
        var f = $('#caps-flota'), im = f.querySelector('img'), x = G.quickTo(f, 'x', { duration: 0.45, ease: 'power3.out' }), y = G.quickTo(f, 'y', { duration: 0.45, ease: 'power3.out' }), rot = G.quickTo(f, 'rotation', { duration: 0.5, ease: 'power3.out' }), ux = 0;
        var mover = function (e) { x(e.clientX); y(e.clientY); rot(Math.max(-9, Math.min(9, (e.clientX - ux) * 0.7))); ux = e.clientX; };
        var entra = function (e) { var li = e.target.closest('.cap'); if (!li || !li.dataset.img) return; if (im.getAttribute('src') !== li.dataset.img) im.src = li.dataset.img;
          G.to(f, { opacity: 1, scale: 1, duration: A.T.est, ease: A.CLIC, overwrite: 'auto' }); };
        var sale = function () { G.to(f, { opacity: 0, scale: 0.7, duration: A.T.rap, ease: 'power2.in', overwrite: 'auto' }); };
        G.set(f, { scale: 0.7 });
        lista.addEventListener('pointermove', mover); lista.addEventListener('pointerover', entra); lista.addEventListener('pointerleave', sale);
        return function () { lista.removeEventListener('pointermove', mover); lista.removeEventListener('pointerover', entra); lista.removeEventListener('pointerleave', sale); G.set(f, { opacity: 0 }); };
      });
    })();

    /* ---- 5 · cinta: avanza sola y cambia de dirección con el scroll ---- */
    (function () {
      var filas = $$('.cinta-txt__f'); if (!filas.length || !MOV) return;
      var sentido = 1, tws = filas.map(function (f) {
        var t = f.firstElementChild, dir = +f.dataset.dir, tw = G.fromTo(t, { xPercent: dir < 0 ? 0 : -50 }, { xPercent: dir < 0 ? -50 : 0, duration: 26, ease: 'none', repeat: -1 });
        return tw;
      });
      var st = ScrollTrigger.create({ trigger: '.cinta-txt', start: 'top bottom', end: 'bottom top',
        onToggle: function (s) { tws.forEach(function (t) { s.isActive ? t.resume() : t.pause(); }); },
        onUpdate: function (s) { var v = s.getVelocity(), d = v < 0 ? -1 : 1; sentido = d;
          tws.forEach(function (t) { G.to(t, { timeScale: d * (1 + Math.min(Math.abs(v) / 350, 5)), duration: 0.25, ease: 'power2.out', overwrite: true }); });
          clearTimeout(st._t); st._t = setTimeout(function () { tws.forEach(function (t) { G.to(t, { timeScale: sentido, duration: 0.9, ease: 'power2.out', overwrite: true }); }); }, 140); } });
      tws.forEach(function (t) { t.pause(); });
    })();

    /* ---- 6 · regalos: la etiqueta se da vuelta y cambia de destinataria ---- */
    (function () {
      var et = $('#etiqueta'); if (!et) return;
      var MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
      var delMes = {}, inis = {};
      D.productos.forEach(function (p) { var m = /^charm del mes \((.+)\)$/i.exec(p.tt); if (m) delMes[m[1].toLowerCase()] = p; var i = /INICIALES \(\W?([A-Z])\W?\)/i.exec(p.tt); if (i) inis[i[1].toUpperCase()] = p; });
      var mesSel = $('#reg-mes'), iniSel = $('#reg-ini');
      mesSel.innerHTML = MESES.filter(function (m) { return delMes[m.toLowerCase()]; }).map(function (m) { return '<option>' + m + '</option>'; }).join('');
      iniSel.innerHTML = Object.keys(inis).sort().map(function (l) { return '<option>' + l + '</option>'; }).join('');
      var SETS = {
        mama: { para: 'mamá', txt: 'Tres charms que le dicen lo que a veces no le dices.', h: ['charm-colgante-plateado-777-copia', 'charm-destello-coleccion-plateado-corazon-con-gemas-copia', 'charm-destello-coleccion-plateado-family'] },
        amiga: { para: 'mi mejor amiga', txt: 'Uno para ti, otro para ella, y el de las dos.', h: ['charm-coleccion-blanco-shut-up-and-kiss-me-copia', 'charm-coleccion-plateado-to-the-moon-and-back-te-amo-hasta-la-luna-copia', 'charm-coleccion-plateada-mariposa-copia'] },
        pareja: { para: 'mi pareja', txt: 'Dos mitades con imán que juntas arman un corazón, y un para siempre.', h: ['edicion-san-valentin-charm-colgante-mi-otra-mitad-plata-copia', 'edicion-san-valentin-charm-colgante-mi-otra-mitad-oro-copia-1', 'charm-destello-coleccion-plateado-forever-copia'] },
        cumple: { para: 'la cumpleañera', txt: 'Su mes y su inicial. Con eso no fallas.', campos: true, h: function () { var a = delMes[(mesSel.value || '').toLowerCase()], b = inis[iniSel.value]; return [a && a.h, b && b.h]; } }
      };
      var NUM = ['', 'un', 'dos', 'tres', 'cuatro'], q = 'mama';
      function items() { var s = SETS[q], hs = typeof s.h === 'function' ? s.h() : s.h; return hs.map(function (h) { return porH[h]; }).filter(Boolean); }
      function pintar() {
        var s = SETS[q], it = items(), tot = it.reduce(function (a, p) { return a + p.p; }, 0);
        $('#reg-para').textContent = s.para; $('#reg-txt').textContent = s.txt; $('#reg-campos').hidden = !s.campos;
        $('#reg-charms').innerHTML = it.map(function (p) { return '<li><img src="' + IMGT(p.i) + '" alt="" loading="lazy" width="200" height="200">' + window.LS_nombre(p.n) + '<span>' + soles(p.p) + '</span></li>'; }).join('');
        $('.etiqueta__total').firstChild.textContent = it.length === 1 ? 'El charm: ' : 'Los '; $('#reg-cuantos').textContent = it.length === 1 ? '' : (NUM[it.length] || it.length); $('#reg-cuantos').nextSibling.textContent = it.length === 1 ? '' : ' charms: '; $('#reg-total').textContent = soles(tot);
        $('.etiqueta__total').hidden = !it.length; $('#reg-cargar').hidden = !it.length || !window.LS_pulsera;
        var L = ['Hola Love Stories, vengo de la web. Quiero un regalo para ' + s.para + ':', ''];
        it.forEach(function (p) { L.push('- ' + p.n + ' (' + soles(p.p).replace(' ', ' ') + ')'); });
        if (it.length) L.push('', 'Total referencial: ' + soles(tot).replace(' ', ' ')); else L.push('¿Me ayudan a elegir?');
        $('#reg-pedir').href = A.wa(L.join('\n'));
      }
      function cambiar(nuevo) {
        if (nuevo === q) return; q = nuevo;
        $$('.esl--quien').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.q === q)); });
        if (MOV) { // media vuelta, cambia el contenido de canto, y termina de girar
          G.timeline().to(et, { rotationY: 90, duration: 0.16, ease: 'power2.in' }).add(pintar).fromTo(et, { rotationY: -90 }, { rotationY: 0, duration: 0.34, ease: 'back.out(1.5)' })
            .fromTo('#reg-charms img', { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 0.42, ease: 'power2.out', stagger: 0.06 }, '-=0.2');
        } else { pintar(); A.fundir(et); }
      }
      $$('.esl--quien').forEach(function (b) { b.addEventListener('click', function () { cambiar(b.dataset.q); }); });
      [mesSel, iniSel].forEach(function (sl) { sl.addEventListener('change', function () { pintar(); if (G) { var im = $$('#reg-charms img'); MOV ? G.fromTo(im, { scale: 0.8, rotation: -6 }, { scale: 1, rotation: 0, duration: A.T.est, ease: A.CLIC }) : A.fundir(im); } }); });
      $('#reg-cargar').addEventListener('click', function () {
        var P = window.LS_pulsera; if (!P) return; var it = items(), libres = P.estado.sl.filter(function (x) { return !x; }).length;
        it.slice(0, libres).forEach(function (p) { if (P.estado.sl.indexOf(p.h) < 0) { var i = P.estado.sl.indexOf(null); if (i >= 0) { P.estado.meta = i; P.poner(p.h, i, null); } } });
        $('#crea').scrollIntoView({ behavior: A.REDUCE ? 'auto' : 'smooth', block: 'start' });
      });
      pintar();
      if (MOV) { // entra colgando de su pita: se balancea una vez
        G.from(et, { rotation: 7, duration: 1.1, ease: 'elastic.out(1,0.35)', scrollTrigger: una(et, 'top 85%') });
        G.from('.pita path', { drawSVG: '0%', duration: 0.5, ease: 'power2.out', scrollTrigger: una(et, 'top 85%') });
      }
    })();

    /* ---- 7 · la cuenta: garabatos que se dibujan y la talla que elegiste arriba ---- */
    (function () {
      var ec = $('.cuenta__ec'); if (!ec) return;
      function sync() { var P = window.LS_pulsera, cm = P ? P.estado.cm : 16; $('#ec-cm').textContent = cm; $('#ec-n').textContent = cm + 2;
        $$('.tabla td').forEach(function (td) { td.classList.remove('es-tu'); }); var col = cm - 14 + 2; $$('.tabla tr').forEach(function (tr) { var c = tr.children[col - 1]; if (c) c.classList.add('es-tu'); }); }
      sync(); if (G) ScrollTrigger.create({ trigger: ec, start: 'top bottom', onEnter: sync, onEnterBack: sync });
      if (!MOV) return;
      G.set('.garabato path, .cuenta__nota .flecha path', { visibility: 'visible' });
      var tl = G.timeline({ scrollTrigger: una(ec, 'top 70%') });
      tl.from('.cuenta__n b, .cuenta__op', { yPercent: 40, opacity: 0, duration: A.T.est, ease: A.CLIC, stagger: 0.07 })
        .from('.garabato path', { drawSVG: '0%', duration: 0.55, ease: 'power2.inOut' }, 0.3)
        .from('.cuenta__nota', { opacity: 0, duration: A.T.rap, ease: 'none' }, 0.7)
        .from('.cuenta__nota .flecha path', { drawSVG: '0%', duration: 0.35, ease: 'power2.out', stagger: 0.08 }, 0.75);
    })();

    /* ---- 9 · cierre: botón con relleno circular que nace donde entra el cursor ---- */
    (function () {
      var b = $('#cierre-wa'); if (!b || !G) return; var gota = b.querySelector('.btn__gota');
      function llenar(e, on) {
        var r = b.getBoundingClientRect(), x = e && e.clientX != null ? e.clientX - r.left : r.width / 2, y = e && e.clientY != null ? e.clientY - r.top : r.height / 2;
        var d = Math.max(Math.hypot(x, y), Math.hypot(r.width - x, y), Math.hypot(x, r.height - y), Math.hypot(r.width - x, r.height - y)) / 5 + 1;
        G.set(gota, { x: x, y: y }); b.classList.toggle('es-lleno', on);
        G.to(gota, { scale: on ? d : 0, duration: MOV ? (on ? 0.5 : 0.36) : 0.01, ease: on ? 'power3.out' : 'power2.in', overwrite: true });
      }
      if (A.FINO) { b.addEventListener('pointerenter', function (e) { llenar(e, true); }); b.addEventListener('pointerleave', function (e) { llenar(e, false); }); b.addEventListener('focus', function () { llenar(null, true); }); b.addEventListener('blur', function () { llenar(null, false); }); }
      else ScrollTrigger.create({ trigger: b, start: 'top 72%', onEnter: function () { llenar(null, true); }, onLeaveBack: function () { llenar(null, false); } });
      if (MOV) { // el titular del cierre: palabras que caen en su sitio, y el broche que cierra
        var sp = new SplitText('.cierre__t', { type: 'words', aria: 'auto' });
        G.from(sp.words, { opacity: 0, rotation: function (i) { return i % 2 ? 5 : -5; }, y: -24, duration: A.T.est, ease: A.CLIC, stagger: { amount: 0.4 }, scrollTrigger: una('.cierre__t', 'top 75%') });
        G.from('.esl--pie', { scaleY: 0, transformOrigin: '50% 100%', duration: A.T.est, ease: A.CLIC, stagger: { amount: 0.45 }, scrollTrigger: una('.pie__broche', 'top 92%') });
      }
    })();

    /* ---- barra fija de celular ---- */
    (function () {
      var fl = $('#flota'), hero = $('.hero__acc .btn'); if (!fl || !hero || !('IntersectionObserver' in window)) return;
      var ocultan = [hero, $('#cierre-wa')].filter(Boolean), vis = new Set();
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? vis.add(e.target) : vis.delete(e.target); });
        var mostrar = vis.size === 0 && scrollY > 200; if (mostrar === !fl.hidden) return;
        if (mostrar) { fl.hidden = false; if (G) MOV ? G.fromTo(fl, { yPercent: 100 }, { yPercent: 0, duration: A.T.est, ease: A.SUAVE }) : A.fundir(fl); } else fl.hidden = true; }, { threshold: 0.01 });
      ocultan.forEach(function (o) { io.observe(o); });
      function sync() { var P = window.LS_pulsera; if (!P) return; var t = P.totales(); $('#flota-total').textContent = soles(t.total);
        $('#flota-det').textContent = t.ch.length ? 'tu pulsera, ' + t.ch.length + (t.ch.length === 1 ? ' charm' : ' charms') : 'tu pulsera, ' + P.estado.sl.length + ' eslabones'; $('#flota-wa').href = $('#pedir').href; }
      sync(); new MutationObserver(sync).observe($('#pedir'), { attributes: true, attributeFilter: ['href'] });
    })();
  });
})();
