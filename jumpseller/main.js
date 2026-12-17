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
    if (window.LS_BUSCA) return window.LS_BUSCA.par(n).es;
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
  var arrancado = false;
  window.LS_registrar = function (f) { if (arrancado) { try { f(API); } catch (e) { console.error(e); } } else modulos.push(f); };
  function arrancar() {
    menu(); progreso(); cursor();
    var bajo = function () { html.classList.toggle('es-bajo', scrollY > 48); }; addEventListener('scroll', bajo, { passive: true }); bajo();
    var listos = function () { precarga(); };
    if (document.fonts && document.fonts.ready) {
      var hecho = false, una = function () { if (!hecho) { hecho = true; listos(); } };
      document.fonts.ready.then(una); setTimeout(una, 700);
    } else listos();
    modulos.forEach(function (f) { try { f(API); } catch (e) { console.error(e); } });
    arrancado = true;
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

    var MIN = 14, MAX = 24, AJ = 2, TIENDA = 'https://lovestories.com.pe';
    // tienda de "Pagar con tarjeta" (config/tienda.js): 'shopify' por defecto; ?tienda=jumpseller|shopify la cambia solo en esta visita
    var TCF = (window.LS_CONFIG || {}).tienda || {}, USA_JS = TCF.tienda === 'jumpseller';
    try { var qT = new URLSearchParams(location.search).get('tienda'); if (qT === 'jumpseller' || qT === 'shopify') USA_JS = qT === 'jumpseller'; } catch (e) {}
    var IMG = function (st, t) { return 'assets/productos/' + st + '-t-' + (t || 400) + '.webp'; };
    var porH = {}; D.productos.forEach(function (p) { porH[p.h] = p; });
    var BASE = { plata: porH['charm-base-plata-unitario'], oro: porH['charm-base-oro-brillante-unitario'] };
    var P_BASE = BASE.plata ? BASE.plata.p : 4;
    function esDoble(p) { return !!p && (p.e === 2 || /doble/i.test(p.tt)); }
    function ancho(h) { return esDoble(porH[h]) ? 2 : 1; }
    function hay(p) { return !!p && p.d !== false; }
    var par = window.LS_BUSCA ? window.LS_BUSCA.par : function (x) { return { es: window.LS_nombre(x), orig: '' }; };
    function nom(p) { return par(p.n).es; }
    function nomPedido(p) { var d = par(p.n), o = d.orig && p.n.indexOf('/') > 0 ? p.n.split('/')[0].trim() : d.orig; return d.es + (o && o.toLowerCase() !== d.es.toLowerCase() ? ' (' + o + ')' : ''); }
    // charms del configurador: eslabones, colgantes y dobles. Los agotados se ven (en gris) pero no se pueden agregar.
    var CHARMS = D.productos.filter(function (p) { return p.k === 'eslabon' || p.k === 'colgante'; });
    var enStock = function (a, b) { return (hay(a) ? 0 : 1) - (hay(b) ? 0 : 1); };
    var COLS = D.colecciones.filter(function (c) { return ['playa', 'accesorios', 'todos-los-charms'].indexOf(c.h) < 0; })
      .map(function (c) { return { h: c.h, t: c.t, items: CHARMS.filter(function (p) { return p.c.indexOf(c.h) >= 0; }).sort(enStock) }; })
      .filter(function (c) { return c.items.length > 0; });
    COLS.unshift({ h: 'todos-los-charms', t: 'Todos los charms', items: CHARMS.slice().sort(enStock) });
    var BUSCA = window.LS_BUSCA ? window.LS_BUSCA.crear(CHARMS) : null;

    /* estado. sl: un lugar por eslabón → null (base), el charm, o '>' (segunda mitad de un charm doble). su: charms sueltos del modo "ya tengo mi pulsera" */
    var E = { modo: 'pulsera', cm: 16, base: 'plata', sl: [], su: [], meta: 0, col: 'todos-los-charms', q: '', pag: 1 };
    try { var g = JSON.parse(localStorage.getItem('ls_pulsera') || 'null');
      if (g && g.cm >= MIN && g.cm <= MAX) {
        E.cm = g.aj === 3 ? Math.min(MAX, g.cm + 1) : g.cm;            // las "sueltas" de la v2 conservan su cantidad de eslabones
        E.base = g.base === 'oro' ? 'oro' : 'plata'; E.modo = g.modo === 'charms' ? 'charms' : 'pulsera';
        // cada doble necesita su otro extremo ('>' pegado o '>>' con 1 eslabón en medio); lo que no cuadra se suelta
        E.sl = normalizar((g.sl || []).map(function (h) { return esCola(h) || porH[h] ? h : null; }));
        E.su = (g.su || []).filter(function (x) { return x && porH[x.h] && x.c > 0; }).map(function (x) { var c = Math.min(99, x.c | 0), o = { h: x.h, c: c }; if (Array.isArray(x.g) && esCadena(x.h)) o.g = x.g.slice(0, c).map(function (v) { return v ? 1 : 0; }); if (Array.isArray(x.pos) && esCadena(x.h)) o.pos = x.pos.slice(0, c).map(function (v) { return v === null || v === undefined ? null : v | 0; }); return o; });
      }
    } catch (e) {}
    function n() { return E.cm + AJ; }
    /* v3.5 · un doble guarda su otro extremo como '>' (pegado) o '>>' (con 1 eslabón en medio, solo los de cadena).
       La pulsera es un círculo: el último eslabón toca al primero. */
    function esCola(x) { return x === '>' || x === '>>'; }
    function esCharm(x) { return !!x && !esCola(x); }
    function md(i, N) { return ((i % N) + N) % N; }
    function esCadena(h) { var p = porH[h]; return !!p && esDoble(p) && p.k === 'colgante'; }
    function cabezaEn(sl, i) { var x = sl[i]; return x === '>' ? md(i - 1, sl.length) : x === '>>' ? md(i - 2, sl.length) : i; }
    function colaEn(sl, i) { var N = sl.length, a = md(i + 1, N), b = md(i + 2, N); return sl[a] === '>' ? a : sl[b] === '>>' ? b : -1; }
    function cabeza(i) { return cabezaEn(E.sl, i); }
    function cola(i) { return colaEn(E.sl, i); }
    function cabe(sl, i, w) { return i >= 0 && sl[i] === null && (w === 1 || (i + 1 < sl.length && sl[i + 1] === null)); }
    function valido(sl) { // cada extremo con su charm; en medio de una cadena separada solo va un charm sencillo o un eslabón base
      for (var i = 0; i < sl.length; i++) { var x = sl[i];
        if (esCola(x)) { var c = cabezaEn(sl, i); if (!esCharm(sl[c]) || ancho(sl[c]) !== 2 || colaEn(sl, c) !== i) return false;
          if (x === '>>') { var m = sl[md(i - 1, sl.length)]; if (!esCadena(sl[c]) || (m !== null && !(esCharm(m) && ancho(m) === 1))) return false; } }
        else if (esCharm(x) && ancho(x) === 2 && colaEn(sl, i) < 0) return false; }
      return true;
    }
    function intentar(sl, i, h, gap) { var t = md(i + 1 + (gap ? 1 : 0), sl.length); if (sl[i] !== null || sl[t] !== null) return false; fijar(sl, i, h, gap); if (valido(sl)) return true; sl[i] = null; sl[t] = null; return false; }
    function normalizar(sl) {
      var out = sl.map(function () { return null; }), dob = [];
      sl.forEach(function (h, i) { if (!esCharm(h)) return; if (ancho(h) === 2) { var t = colaEn(sl, i); dob.push({ i: i, h: h, g: t >= 0 && sl[t] === '>>' && esCadena(h) ? 1 : 0, ok: t >= 0 }); } else out[i] = h; });
      dob.forEach(function (d) { if (!intentar(out, d.i, d.h, d.g) && d.g) intentar(out, d.i, d.h, 0); });
      return out;
    }
    function lugar(sl, w, desde) { // el sitio libre más cercano a "desde" donde entra una pieza de ancho w
      var N = sl.length; if (desde < 0 || desde >= N) desde = 0;
      for (var k = 0; k < N; k++) { if (cabe(sl, desde + k, w) && desde + k < N) return desde + k; if (k && cabe(sl, desde - k, w)) return desde - k; }
      return -1;
    }
    function fijar(sl, i, h, gap) { sl[i] = h; if (ancho(h) === 2) sl[md(i + 1 + (gap ? 1 : 0), sl.length)] = gap ? '>>' : '>'; }
    function soltar(sl, i) { i = cabezaEn(sl, i); var h = sl[i]; if (!esCharm(h)) return null; if (ancho(h) === 2) { var t = colaEn(sl, i); if (t >= 0) sl[t] = null; } sl[i] = null; return h; }
    function ajustarLargo() { // cambia el largo: cada pieza se queda donde estaba si cabe; las que no, buscan sitio; lo que no entra se avisa
      var N = n(), fuera = [];
      if (E.sl.length !== N) {
        var viejo = E.sl, sl = [], sob = [], dob = [];
        for (var k = 0; k < N; k++) sl.push(null);
        viejo.forEach(function (h, i) { if (!esCharm(h)) return; if (ancho(h) === 2) { var t = colaEn(viejo, i); dob.push({ i: i, h: h, g: t >= 0 && viejo[t] === '>>' ? 1 : 0 }); } else if (i < N) sl[i] = h; else sob.push(h); });
        dob.forEach(function (d) { if (!(d.i < N && (intentar(sl, d.i, d.h, d.g) || (d.g && intentar(sl, d.i, d.h, 0))))) sob.push(d.h); });
        sob.forEach(function (h) { var i = lugar(sl, ancho(h), 0); if (i >= 0) fijar(sl, i, h, 0); else fuera.push(nom(porH[h])); });
        E.sl = sl;
      }
      if (E.meta >= N || E.meta < 0 || E.sl[E.meta] !== null) E.meta = E.sl.indexOf(null);
      return fuera;
    }
    function guardar() { try { localStorage.setItem('ls_pulsera', JSON.stringify({ cm: E.cm, base: E.base, sl: E.sl, su: E.su, modo: E.modo })); } catch (e) {} }

    /* ---- avisos: uno para lector de pantalla (con retraso) y uno visible ---- */
    var avisoT; function aviso(t) { clearTimeout(avisoT); avisoT = setTimeout(function () { $('#aviso').textContent = t; }, 600); }
    function rechazo(t) { aviso(t); if (window.LS_toast) window.LS_toast(t); if (MOV) G.fromTo(E.modo === 'charms' ? $('#sueltos') : aro, { x: -7 }, { x: 0, duration: 0.45, ease: 'elastic.out(1,0.3)', overwrite: true }); }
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
      var li = hueco(i); if (!li) return; var x = E.sl[i], p = esCharm(x) ? porH[x] : null, cola_ = esCola(x), b = li.firstChild, dob = !!p && ancho(x) === 2;
      var t = dob ? cola(i) : -1, sep = t >= 0 && E.sl[t] === '>>', cad = (dob && esCadena(x)) || (cola_ && esCadena(E.sl[cabeza(i)]));
      li.classList.toggle('es-lleno', !!p || cola_); li.classList.toggle('es-cola', cola_); li.classList.toggle('es-doble', dob); li.classList.toggle('es-cadena', cad);
      li.classList.toggle('es-meta', i === E.meta && x === null); li.classList.toggle('es-agotado', !!p && !hay(p));
      var dueno = cola_ ? porH[E.sl[cabeza(i)]] : p;
      b.setAttribute('aria-label', 'Eslabón ' + (i + 1) + ': ' + (dueno ? nom(dueno) + (cola_ ? (cad ? ' (otro extremo de la cadena, en el eslabón ' + (cabeza(i) + 1) + ' está el primero)' : ' (segunda mitad del charm doble)') : ', ' + soles(dueno.p).replace('\u00a0', ' ') + (dob ? ', ocupa 2 eslabones' : '') + (hay(dueno) ? '' : ', agotado')) + '. Enter lo quita, las flechas lo mueven' + (cad ? ' (este extremo)' : '') : 'vacío' + (i === E.meta ? ', aquí va tu próximo charm' : '')));
      var base = b.querySelector('.hueco__base'), ch = b.querySelector('.hueco__charm');
      var bsrc = BASE[E.base] ? IMG(BASE[E.base].i) : ''; if (base.getAttribute('src') !== bsrc) base.setAttribute('src', bsrc);
      if (p) {
        if (!ch) { ch = new Image(); ch.className = 'hueco__charm'; ch.alt = ''; ch.draggable = false; b.appendChild(ch); }
        if (ch.getAttribute('src') !== IMG(p.i)) ch.src = IMG(p.i);
        ch.classList.toggle('es-colgante', p.k === 'colgante' && !dob); ch.classList.toggle('es-doble', dob);
        var kc = dob && cad && window.LS_cadena ? LS_cadena.kit(p.i) : null;
        if (kc && G && geo && geo.pts[i] && t >= 0 && geo.pts[t]) { ch.style.visibility = 'hidden'; placaDe(i, kc, geo.pts[i].x > geo.pts[t].x + 0.5 ? 1 : 0); sincCadenas(); } // v3.6: placa en cada extremo + cadena que cuelga
        else if (G && geo && geo.pts[i]) {
          ch.style.visibility = ''; sinPlaca(b);
          var pt = geo.pts[i];
          if (dob && t >= 0 && geo.pts[t]) { // una sola pieza centrada entre sus dos eslabones, siguiendo la curva
            var q = geo.pts[t], rad = -pt.r * Math.PI / 180, dx = (q.x - pt.x) / 2, dy = (q.y - pt.y) / 2, giro = q.r - pt.r; if (giro > 180) giro -= 360; if (giro < -180) giro += 360;
            ch.style.width = (Math.hypot(q.x - pt.x, q.y - pt.y) + geo.s).toFixed(1) + 'px'; // v3.6: mide justo 2 eslabones de ancho y 1 de alto
            ch._r = Math.abs(giro) > 90 ? 0 : giro / 2;
            G.set(ch, { xPercent: -50, x: dx * Math.cos(rad) - dy * Math.sin(rad), y: dx * Math.sin(rad) + dy * Math.cos(rad), rotation: ch._r, transformOrigin: '50% ' + (geo.s * 0.4).toFixed(1) + 'px' });
          } else if (p.k === 'colgante') { ch._r = -pt.r; G.set(ch, { xPercent: -50, x: 0, y: 0, rotation: ch._r, transformOrigin: '50% ' + (geo.s * 0.36).toFixed(1) + 'px' }); }
          else { ch._r = 0; G.set(ch, { clearProps: 'transform' }); }
          if (!dob && ch.style.width) ch.style.width = '';
        }
      } else {
        if (ch) ch.remove();
        var hc = cola_ && cad ? cabeza(i) : -1, pc = hc >= 0 ? porH[E.sl[hc]] : null, k2 = pc && window.LS_cadena && geo && geo.pts[hc] ? LS_cadena.kit(pc.i) : null;
        if (k2) { placaDe(i, k2, geo.pts[hc].x > geo.pts[i].x + 0.5 ? 0 : 1); sincCadenas(); } else sinPlaca(b);
      }
    }
    /* v3.6 · cadenas que cuelgan: cada extremo lleva su placa (gira con el eslabón) y la cadena va en una capa que no gira (js/cadena-cuelga.js) */
    function placaDe(i, k, lado) { var b = hueco(i).firstChild, e = b.querySelector('.hueco__placa'); if (!e) { e = document.createElement('span'); e.className = 'hueco__placa'; e.setAttribute('aria-hidden', 'true'); b.appendChild(e); } e._lado = lado; return LS_cadena.placa(e, k, lado, geo.s); }
    function sinPlaca(b) { var e = b.querySelector('.hueco__placa'); if (e) { e.remove(); sincCadenas(); } }
    var capaCad = null, sincT = false;
    function hondoCad(A, B, R) { // las cadenas de arriba no tapan el total del centro ni el botón "Mover un charm": se acortan lo justo
      var h = 1e9, m = geo.s * 0.7;
      [$('.aro__centro', aro), $('#mover-btn')].forEach(function (c) { if (!c || !c.offsetParent) return; var q = c.getBoundingClientRect(), top = q.top - R.top, l = q.left - R.left;
        if (Math.max(A[1], B[1]) < top && Math.max(A[0], B[0]) + m > l && Math.min(A[0], B[0]) - m < l + q.width) h = Math.min(h, Math.max(geo.s * 0.9, top - Math.max(A[1], B[1]) - 2)); });
      return h; }
    function sincCadenas() { if (sincT) return; sincT = true; Promise.resolve().then(function () { sincT = false; if (!window.LS_cadena || !geo) return;
      if (!capaCad) { capaCad = document.createElement('div'); capaCad.className = 'aro__cadenas'; capaCad.setAttribute('aria-hidden', 'true'); aro.appendChild(capaCad);
        capaCad._alBajo = function (bajo) { aro.style.setProperty('--cad-bajo', Math.max(0, Math.ceil(bajo)) + 'px'); }; }
      var ids = [];
      E.sl.forEach(function (h, i) { if (!esCharm(h) || !esCadena(h)) return; var t = colaEn(E.sl, i), k = LS_cadena.kit(porH[h].i); if (t < 0 || !k || !hueco(i) || !hueco(t)) return;
        var a = hueco(i).querySelector('.cad__ancla'), c = hueco(t).querySelector('.cad__ancla'); if (!a || !c) return; var inv = geo.pts[i].x > geo.pts[t].x + 0.5, id = h + '@' + i + '-' + t; ids.push(id);
        LS_cadena.colgar(capaCad, id, { kit: k, izq: inv ? c : a, der: inv ? a : c, s: geo.s, fondo: Math.max(geo.s * 1.6, 56), agotado: !hay(porH[h]), hondo: hondoCad }); });
      LS_cadena.limpiar(capaCad, ids); if (!ids.length) aro.style.removeProperty('--cad-bajo'); }); }
    function dibujar(anima) {
      var N = n(); geo = geometria(); huecosEl.style.setProperty('--s', geo.s + 'px');
      while (huecosEl.children.length > N) huecosEl.lastChild.remove();
      while (huecosEl.children.length < N) {
        var li = document.createElement('li'); li.className = 'hueco';
        li.innerHTML = '<button type="button" class="hueco__b" data-accion="eslabon"><img class="hueco__base" alt="" width="120" height="100" draggable="false"></button>';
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

    /* ---- cuentas ---- */
    function totales() {
      if (E.modo === 'charms') {
        var lista = [], sum = 0, agot = [];
        E.su.forEach(function (x) { var p = porH[x.h]; for (var k = 0; k < x.c; k++) lista.push(p); if (hay(p)) sum += p.p * x.c; else agot.push(p); });
        return { modo: 'charms', ch: lista, vac: 0, sum: sum, total: sum, agot: agot };
      }
      var ch = [], ag = [], vac = 0, s2 = 0;
      E.sl.forEach(function (h) { if (h === null) vac++; else if (!esCola(h)) { var p = porH[h]; ch.push(p); if (hay(p)) s2 += p.p; else { ag.push(p); vac += ancho(h); } } });
      return { modo: 'pulsera', ch: ch, vac: vac, sum: s2, total: s2 + vac * P_BASE, agot: ag };
    }
    /* link de carrito de la tienda (Shopify): variantes reales y cantidades. No se piden datos de pago aquí. */
    function pago(t) {
      var cant = {}, orden = [], malo = '', porHc = {}, ordenH = [];
      function sumar(p, c) { if (!p.v) { malo = malo || (nom(p) + ' tiene varias versiones'); return; } if (!cant[p.v]) { cant[p.v] = 0; orden.push(p.v); } cant[p.v] += c; if (!porHc[p.h]) { porHc[p.h] = 0; ordenH.push(p.h); } porHc[p.h] += c; }
      if (t.agot.length) return { ok: false, por: (t.agot.length === 1 ? nom(t.agot[0]) + ' está agotado' : 'Hay charms agotados') + ': quítalo para pagar con tarjeta, o pídelo por WhatsApp.' };
      if (E.modo === 'charms') { if (!E.su.length) return { ok: false, por: 'Elige al menos un charm para pagar con tarjeta.' }; E.su.forEach(function (x) { sumar(porH[x.h], x.c); }); }
      else { t.ch.forEach(function (p) { sumar(p, 1); }); var b = BASE[E.base]; if (t.vac) { if (b && hay(b)) sumar(b, t.vac); else malo = malo || 'los eslabones base no están en la tienda en línea'; } }
      if (malo) return { ok: false, por: 'Este pedido va por WhatsApp: ' + malo + '.' };
      var nota = E.modo === 'charms' ? 'Pedido desde la web: solo charms.' : 'Pedido desde la web. Muñeca ' + E.cm + ' cm, ' + n() + ' eslabones, base ' + (E.base === 'oro' ? 'dorada' : 'plateada') + '. Orden: ' + (E.sl.map(function (h, i) { return esCharm(h) ? (i + 1) + (ancho(h) === 2 ? '-' + (cola(i) + 1) + (E.sl[cola(i)] === '>>' ? ' (con el ' + (md(i + 1, n()) + 1) + ' en medio)' : '') : '') + ' ' + porH[h].n : ''; }).filter(Boolean).join('; ') || 'sin charms');
      if (USA_JS) return pagoJS(ordenH, porHc, nota); // 16-dic (L2): la MISMA nota viaja a Jumpseller si existe el producto auxiliar (notaArmador)
      return { ok: true, href: TIENDA + '/cart/' + orden.map(function (v) { return v + ':' + cant[v]; }).join(',') + '?storefront=true&note=' + encodeURIComponent(nota.slice(0, 900)) };
    }
    /* tienda nueva (Jumpseller): link del "puente" ?armar=ID:CANT,ID:CANT (ver jumpseller/NOTAS_PRUEBA27.md) con los IDs de config/ids-jumpseller.js.
       Si un charm no tiene ID o figura agotado, no se arma un carrito incompleto: el pedido va por WhatsApp. */
    function urlJS() { var M = window.LS_IDS_JUMPSELLER || {}; return String(TCF.urlJumpseller || M.tienda || '').replace(/\/+$/, ''); }
    /* nota (opcional, 16-dic L2): el mismo texto del &note= de Shopify (muñeca, eslabones, base y orden de cada charm). Si config/ids-jumpseller.js
       trae notaArmador = { producto, opcionTexto: { id } } (producto auxiliar "Detalle de tu pulsera", S/ 0), va al final del link como una línea más:
       PRODUCTO:1:OPCION=TEXTO (texto codificado dos veces, como en Paquetes; máx. 1000 caracteres; Shopify lo corta en 900). null → sin nota, como antes. */
    function pagoJS(ordenH, c, nota) {
      var M = window.LS_IDS_JUMPSELLER || {}, PH = M.porHandle || {}, url = urlJS();
      var esBase = function (h) { return (BASE.plata && h === BASE.plata.h) || (BASE.oro && h === BASE.oro.h); };
      var sin = [], ago = [], ids = [], q = {};
      ordenH.forEach(function (h) { var m = PH[h], id = m ? parseInt(m.producto, 10) : 0;
        if (!(id > 0)) { sin.push(h); return; }
        if (m.disponible === false || (typeof m.stock === 'number' && m.stock < c[h])) { ago.push(h); return; }
        if (!q[id]) { q[id] = 0; ids.push(id); } q[id] += c[h]; });
      var ch = function (l) { return l.filter(function (h) { return !esBase(h); }); };
      if (sin.length) { var s = ch(sin);
        return { ok: false, sinId: true, por: !s.length ? 'Los eslabones base todavía no están en la tienda nueva: pide tu pulsera por WhatsApp.' : s.length === 1 ? 'Ese charm (' + nom(porH[s[0]]) + ') todavía no está en la tienda nueva: pídelo por WhatsApp.' : 'Hay charms que todavía no están en la tienda nueva: pídelos por WhatsApp.' }; }
      if (ago.length) { var a = ch(ago);
        return { ok: false, por: !a.length ? 'Este pedido va por WhatsApp: los eslabones base están agotados en la tienda en línea.' : (a.length === 1 ? nom(porH[a[0]]) + ' está agotado' : 'Hay charms agotados') + ': quítalo para pagar con tarjeta, o pídelo por WhatsApp.' }; }
      if (!url || !ids.length) return { ok: false, por: 'Este pedido va por WhatsApp.' };
      var na = M.notaArmador, np = na ? parseInt(na.producto, 10) : 0, no = na && na.opcionTexto ? parseInt(na.opcionTexto.id, 10) : 0;
      return { ok: true, href: url + '/?armar=' + ids.map(function (id) { return id + ':' + q[id]; }).join(',') + (nota && np > 0 && no > 0 ? ',' + np + ':1:' + no + '=' + encodeURIComponent(encodeURIComponent(String(nota).slice(0, 1000))) : '') };
    }
    /* Fase 4 · Paquetes y Regalos (solo con Jumpseller): el MISMO botón "Pagar con tarjeta" del armador (copia exacta de #pagar),
       en el mismo bloque que aquí (.crea__pedir > .crea__botones + nota .crea__ref), a la izquierda del de WhatsApp.
       data-pago lo separa del armador: el armador solo maneja sus .js-pagar sin data-pago. */
    function botonesJS(wa, tipo, nota) {
      var src = $('#pagar'); if (!src || !wa) return null;
      var t = src.cloneNode(true); ['id', 'href', 'aria-disabled', 'tabindex', 'data-por'].forEach(function (x) { t.removeAttribute(x); });
      t.id = wa.id.replace(/-pedir$/, '') + '-pagar'; t.setAttribute('data-pago', tipo); t.hidden = true;
      var caja = document.createElement('div'), fila = document.createElement('div'), p = document.createElement('p');
      caja.className = 'crea__pedir crea__pedir--js'; fila.className = 'crea__botones'; p.className = 'crea__ref'; p.textContent = nota; p.hidden = true;
      wa.parentNode.insertBefore(caja, wa); fila.appendChild(t); fila.appendChild(wa); caja.appendChild(fila); caja.appendChild(p);
      return { tarjeta: t, nota: p, wa: wa };
    }
    if (USA_JS) { var fp = $('#flota-pagar'); if (fp) { fp.setAttribute('aria-label', 'Pagar con tarjeta en la tienda en línea'); var fl0 = $('#flota'); if (fl0) fl0.classList.add('flota--js'); } }
    /* A3 (16-dic) · solo con Jumpseller: en el armador "Pagar con tarjeta" va arriba y "Pagar por WhatsApp" (más chico, mismo link y mensaje) debajo,
       igual en Paquetes y Regalos (clase crea__pedir--js, ver v3.css). Con Shopify no se toca nada. */
    if (USA_JS) { var pgA = $('#pagar'), wsA = $('#pedir'); if (pgA && wsA && pgA.parentNode === wsA.parentNode) { wsA.parentNode.insertBefore(pgA, wsA); pgA.closest('.crea__pedir').classList.add('crea__pedir--js'); } }
    /* A3 · doble clic: tras abrir la tienda, "Pagar con tarjeta" queda desactivado ~3 s (aria-disabled, el mismo estado de siempre) para no abrir
       dos pestañas ni mandar el carrito dos veces. espera(a) lo vuelve a poner si algo repinta el botón en esos 3 s. */
    var ESPERA = 3000;
    function espera(a) { if (a && a._hasta > Date.now()) a.setAttribute('aria-disabled', 'true'); }
    if (USA_JS) {
      var bloquear = function (a) { a._hasta = Date.now() + ESPERA; setTimeout(function () { espera(a); a.setAttribute('aria-busy', 'true'); }, 0);
        clearTimeout(a._esp); a._esp = setTimeout(function () { a._hasta = 0; a.removeAttribute('aria-busy'); if (a.hasAttribute('href')) a.removeAttribute('aria-disabled'); }, ESPERA); };
      document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.js-pagar'); if (!a) return;
        if (a._hasta > Date.now()) { e.preventDefault(); e.stopImmediatePropagation(); return; }
        if (a.hasAttribute('href') && a.getAttribute('aria-disabled') !== 'true') bloquear(a); }, true);
      document.addEventListener('keydown', function (e) { if (e.key !== 'Enter' && e.key !== ' ') return; var a = e.target.closest && e.target.closest('.js-pagar'); if (a && a._hasta > Date.now()) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    }
    var cuentaObj = { v: 0 }, totalEl = $('#aro-total'), suTotal = $('#su-total');
    function pintarTotal(inst) {
      var t = totales(), solo = E.modo === 'charms', S = function (v) { return soles(v).replace('\u00a0', ' '); }, L;
      if (solo) {
        $('#su-cuenta').textContent = t.ch.length ? plural(t.ch.length, 'charm', 'charms') : 'Todavía sin charms';
        $('#su-nota').hidden = t.ch.length > 0;
        L = ['Hola Love Stories, vengo de la web. Ya tengo mi pulsera, quiero solo estos charms:', ''];
        if (E.su.length) E.su.forEach(function (x) { var p = porH[x.h], sep = (x.g || []).slice(0, x.c).filter(Boolean).length;
          var rp = esCadena(x.h) ? repartoSu() : null, donde = rp ? rp.un.filter(function (u) { return u.h === x.h && u.i >= 0; }).map(function (u) { return 'extremos en los eslabones ' + (u.i + 1) + ' y ' + (u.t + 1) + (u.g ? ' (con el ' + (md(u.i + 1, rp.K) + 1) + ' en medio)' : ' (pegados)'); }) : [];
          L.push('- ' + (x.c > 1 ? x.c + ' x ' : '') + nomPedido(p) + (hay(p) ? ' (' + S(p.p) + (x.c > 1 ? ' c/u' : '') + ')' : ' (agotado, ¿tienen otro parecido?)') + (esDoble(p) ? ', doble' : '') + (donde.length ? ': ' + donde.join('; ') : sep ? ', la cadena con 1 eslabón en medio' : '')); });
        else L.push('Todavía no elijo, ¿me ayudan?');
        L.push('', 'Total referencial: ' + S(t.total));
      } else {
        var dobles = t.ch.filter(esDoble).length;
        $('#aro-cuenta').textContent = plural(n(), 'eslabón', 'eslabones');
        $('#aro-det').textContent = t.ch.length ? plural(t.ch.length, 'charm', 'charms') + (dobles ? ' (' + (dobles === 1 ? '1 doble' : dobles + ' dobles') + ')' : '') + (t.vac ? ' y ' + plural(t.vac, 'eslabón base', 'eslabones base') + ' a ' + soles(P_BASE) : ', pulsera completa') : plural(t.vac, 'eslabón base', 'eslabones base') + ' a ' + soles(P_BASE);
        $('#lectura').innerHTML = E.cm + '&nbsp;cm de muñeca son <b>' + plural(n(), 'eslabón', 'eslabones') + '</b>';
        $('#nota-aro').hidden = t.ch.length > 0 && mueve < 0;
        L = ['Hola Love Stories, vengo de la web. Quiero esta pulsera:', '', 'Muñeca: ' + E.cm + ' cm (' + plural(n(), 'eslabón', 'eslabones') + ')', 'Base: ' + (E.base === 'oro' ? 'dorada' : 'plateada')];
        if (t.ch.length) { L.push('', 'Charms y su posición:'); E.sl.forEach(function (h, i) { if (!esCharm(h)) return; var p = porH[h], d = ancho(h) === 2, tc = d ? cola(i) : -1, sep = d && E.sl[tc] === '>>';
          L.push((i + 1) + (d ? '-' + (tc + 1) : '') + '. ' + nomPedido(p) + (d ? ', doble' + (esCadena(h) ? ': un extremo en el eslabón ' + (i + 1) + ' y el otro en el ' + (tc + 1) + (sep ? ', con el ' + (md(i + 1, n()) + 1) + ' en medio' : ', pegados') : '') : '') + (hay(p) ? ' (' + S(p.p) + ')' : ' (agotado, ¿tienen otro parecido?)')); }); }
        else L.push('', 'Todavía no elijo charms, ¿me ayudan?');
        if (t.vac) L.push('', 'Eslabones base: ' + t.vac + ' x ' + S(P_BASE) + ' = ' + S(t.vac * P_BASE));
        L.push('Total referencial: ' + S(t.total));
      }
      var el = solo ? suTotal : totalEl;
      if (G && MOV && !inst) G.to(cuentaObj, { v: t.total, duration: 0.36, ease: 'power2.out', overwrite: true, onUpdate: function () { el.textContent = soles(Math.round(cuentaObj.v)); }, onComplete: function () { el.textContent = soles(t.total); } });
      else { cuentaObj.v = t.total; el.textContent = soles(t.total); }
      $('#vaciar').hidden = t.ch.length === 0;
      if (moverBtn) moverBtn.hidden = solo || t.ch.length === 0;
      $('#pedir').href = A.wa(L.join('\n'));
      $('#pedir').querySelector('span').textContent = USA_JS ? 'Pagar por WhatsApp' : solo ? 'Pídelos por WhatsApp' : 'Pídela por WhatsApp';
      // tarjeta: el carrito de la tienda con todo cargado, o el motivo por el que este pedido va por WhatsApp
      var pg = pago(t);
      $$('.js-pagar:not([data-pago])').forEach(function (a) { if (pg.ok) { a.href = pg.href; a.removeAttribute('aria-disabled'); a.removeAttribute('tabindex'); } else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.setAttribute('tabindex', '0'); } a.dataset.por = pg.ok ? '' : pg.por; if (USA_JS) { a.hidden = !!pg.sinId; espera(a); } });
      $$('.js-pagar-nota').forEach(function (x) { x.textContent = pg.ok ? '' : pg.por; x.hidden = pg.ok; }); // solo explica por qué la tarjeta no aplica
      var puestos = {}; (solo ? E.su.map(function (x) { return x.h; }) : E.sl).forEach(function (h) { if (esCharm(h)) puestos[h] = 1; });
      $$('.charm', bandeja).forEach(function (b) { b.classList.toggle('es-puesto', !!puestos[b.dataset.h]); });
    }
    $$('.js-pagar:not([data-pago])').forEach(function (a) { var no = function (e) { if (a.getAttribute('aria-disabled') === 'true') { e.preventDefault(); if (window.LS_toast) window.LS_toast(a.dataset.por || 'Este pedido va por WhatsApp.'); } };
      a.addEventListener('click', no); a.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') no(e); }); });

    /* ---- charms sueltos (modo "ya tengo mi pulsera") ---- */
    var suLista = $('#su-lista');
    function pintarSueltos(nuevo, desde) {
      suLista.innerHTML = E.su.map(function (x) { var p = porH[x.h];
        return '<li><button type="button" class="suelto' + (hay(p) ? '' : ' es-agotado') + '" data-h="' + x.h + '" aria-label="' + nom(p).replace(/"/g, '') + (x.c > 1 ? ', ' + x.c + ' unidades' : '') + '. Quitar uno"><img src="' + IMG(p.i) + '" alt="" width="96" height="96" draggable="false">' + (x.c > 1 ? '<b>×' + x.c + '</b>' : '') + '<i aria-hidden="true">×</i></button></li>'; }).join('');
      if (nuevo) { var b = suLista.querySelector('[data-h="' + nuevo + '"]'); if (b) { if (b.scrollIntoView) suLista.scrollLeft = suLista.scrollWidth; if (G) MOV ? G.fromTo(b, { scale: 0.5, rotation: -10 }, { scale: 1, rotation: 0, duration: A.T.est, ease: 'back.out(2.2)' }) : A.fundir(b); } }
      if (window.LS_yaSync) window.LS_yaSync(nuevo, desde); // escena de "ya tengo mi pulsera" (js/ya-tengo.js)
    }
    function sumarSuelto(h, desde) {
      var p = porH[h], x = E.su.filter(function (s) { return s.h === h; })[0];
      var fin = function () { if (x) x.c = Math.min(99, x.c + 1); else E.su.push({ h: h, c: 1 }); pintarSueltos(h, window.LS_yaSync ? desde : null); guardar(); pintarTotal(); aviso(nom(p) + ' agregado. Llevas ' + plural(totales().ch.length, 'charm', 'charms') + '.'); };
      var dest = $('#sueltos');
      if (MOV && desde && dest.offsetParent && !window.LS_yaSync) { var a = desde.getBoundingClientRect(), b = dest.getBoundingClientRect(), v = desde.cloneNode(); v.className = 'vuela'; v.removeAttribute('loading'); v.style.width = a.width + 'px'; v.style.height = 'auto'; document.body.appendChild(v);
        G.fromTo(v, { x: a.left, y: a.top, scale: 1 }, { x: b.left + b.width / 2 - a.width / 2, y: b.top + b.height * 0.6 - a.height / 2, scale: 0.7, rotation: 8, duration: 0.24, ease: 'power2.in', onComplete: function () { v.remove(); fin(); } });
      } else fin();
    }
    function quitarSuelto(h) { var i = -1; E.su.forEach(function (x, k) { if (x.h === h) i = k; }); if (i < 0) return false;
      if (--E.su[i].c <= 0) E.su.splice(i, 1); else { if (E.su[i].g) E.su[i].g = E.su[i].g.slice(0, E.su[i].c); if (E.su[i].pos) E.su[i].pos = E.su[i].pos.slice(0, E.su[i].c); } pintarSueltos(); guardar(); pintarTotal(); aviso('Quitaste ' + nom(porH[h]) + '.'); return true; }
    /* v3.5 · reparto de los charms sueltos en los eslabones de la silueta (K lugares, en círculo). Los dobles ocupan 2:
       pegados o, si son de cadena, con 1 eslabón en medio. Las cadenas pueden tener un lugar elegido (pos); lo demás se acomoda en orden. */
    function repartoSu(K) {
      K = K || E.yaK || 18; var sl = [], un = [], bolsa = []; for (var k = 0; k < K; k++) sl.push(null);
      E.su.forEach(function (x) { for (var j = 0; j < x.c; j++) un.push({ h: x.h, j: j, w: ancho(x.h), g: esCadena(x.h) && x.g && x.g[j] ? 1 : 0, pos: esCadena(x.h) && x.pos && x.pos[j] != null ? x.pos[j] : null, i: -1, t: -1 }); });
      function ocupar(u, i) { var t = u.w === 2 ? md(i + 1 + u.g, K) : -1; if (sl[i] !== null || (t >= 0 && sl[t] !== null)) return false; sl[i] = u; if (t >= 0) sl[t] = u; u.i = i; u.t = t; return true; }
      un.forEach(function (u) { if (u.w === 2 && u.pos !== null && u.pos < K) ocupar(u, u.pos); });
      un.forEach(function (u) { if (u.i >= 0) return; for (var i = 0; i < K; i++) { if (u.w === 2 && i + 1 + u.g >= K) break; if (ocupar(u, i)) return; } bolsa.push(u); });
      return { K: K, sl: sl, un: un, bolsa: bolsa };
    }
    function planExtremoSu(h, j, de, b) { // mover un extremo (de = lugar donde está) al lugar b
      var r = repartoSu(), u = r.sl[de]; if (!u || u.h !== h || u.j !== j || u.w !== 2 || !esCadena(h)) return { err: '' };
      var otro = de === u.i ? u.t : u.i, K = r.K; if (b === de || b < 0 || b >= K) return { err: '' };
      if (r.sl[b] !== null && r.sl[b] !== u && r.sl[b].w === 2) return { err: 'Ese eslabón ya está ocupado.' }; // un charm sencillo se corre solo al siguiente lugar libre
      if (b === otro) return { err: '' };
      var d1 = md(b - otro, K), d2 = md(otro - b, K), cab, gap;
      if (d1 === 1 || d1 === 2) { cab = otro; gap = d1 - 1; } else if (d2 === 1 || d2 === 2) { cab = b; gap = d2 - 1; }
      else return { err: 'La cadena no llega tan lejos: entre sus dos extremos cabe como máximo 1 eslabón.' };
      var mid = gap ? md(cab + 1, K) : -1; if (mid >= 0 && r.sl[mid] && r.sl[mid] !== u && r.sl[mid].w === 2) return { err: 'En medio de la cadena solo va un charm sencillo.' };
      return { cab: cab, gap: gap, fin: md(cab + 1 + gap, K) };
    }
    function validosExtremoSu(h, j, de) { var r = [], K = repartoSu().K; for (var b = 0; b < K; b++) if (planExtremoSu(h, j, de, b).fin !== undefined) r.push(b); return r; }
    function moverExtremoSu(h, j, de, b) {
      var pl = planExtremoSu(h, j, de, b); if (pl.fin === undefined) { if (pl.err) rechazo(pl.err); return false; }
      var x = E.su.filter(function (q) { return q.h === h; })[0]; x.g = (x.g || []).slice(0, x.c); x.pos = (x.pos || []).slice(0, x.c); while (x.g.length < x.c) x.g.push(0); while (x.pos.length < x.c) x.pos.push(null);
      x.g[j] = pl.gap; x.pos[j] = pl.cab; pintarSueltos(); guardar(); pintarTotal(true);
      aviso(nom(porH[h]) + ': un extremo en el eslabón ' + (pl.cab + 1) + ' y el otro en el ' + (pl.fin + 1) + (pl.gap ? ', con el ' + (md(pl.cab + 1, repartoSu().K) + 1) + ' en medio.' : ', pegados.'));
      return b === pl.cab ? pl.cab : pl.fin;
    }
    function gapSuelto(h, k, g) { // v3.5: "ya tengo mi pulsera" — la cadena con su otro extremo pegado (0) o con 1 eslabón en medio (1)
      var x = E.su.filter(function (s) { return s.h === h; })[0]; if (!x || !esCadena(h) || k >= x.c) return false;
      x.g = (x.g || []).slice(0, x.c); while (x.g.length < x.c) x.g.push(0); if (x.g[k] === (g ? 1 : 0)) return false; x.g[k] = g ? 1 : 0;
      pintarSueltos(); guardar(); pintarTotal(true); aviso(nom(porH[h]) + (g ? ': el otro extremo va con 1 eslabón en medio.' : ': los dos extremos van pegados.')); return true; }
    suLista.addEventListener('click', function (e) { var b = e.target.closest('.suelto'); if (!b) return; var h = b.dataset.h; if (!quitarSuelto(h)) return;
      var sig = suLista.querySelector('[data-h="' + h + '"]') || suLista.querySelector('.suelto'); if (sig && document.activeElement === document.body) sig.focus({ preventScroll: true }); });

    /* ---- poner y quitar ---- */
    function siguienteMeta() { var i = E.sl.indexOf(null, Math.max(0, E.meta)); if (i < 0) i = E.sl.indexOf(null); var ant = E.meta; E.meta = i; if (ant >= 0 && hueco(ant)) pintarHueco(ant); if (i >= 0) pintarHueco(i); }
    function encajar(i) { // el clic: llega, se pasa y asienta
      if (navigator.vibrate && matchMedia('(pointer:coarse)').matches) { try { navigator.vibrate(10); } catch (e) {} } // v3.6: vibración corta al poner un charm
      var ch = hueco(i) && (hueco(i).querySelector('.hueco__placa') || hueco(i).querySelector('.hueco__charm')); if (!ch || !G) return;
      if (MOV) { var r0 = ch._r || 0; G.fromTo(ch, { scale: 1.32, rotation: r0 - 9 }, { scale: 1, rotation: r0, duration: A.T.est, ease: 'back.out(2.2)' });
        G.fromTo(hueco(i).firstChild, { scale: 0.9 }, { scale: 1, duration: A.T.est, ease: A.CLIC }); }
      else A.fundir(ch);
    }
    /* poner(h): en el eslabón marcado. poner(h, i, null, true): exactamente en i, reemplazando lo que haya (arrastre). Devuelve true si entró. */
    function poner(h, i, desde, forzar) {
      var p = porH[h]; if (!p) return false;
      if (!hay(p)) { rechazo(nom(p) + ' se agotó por ahora. Escríbenos y te avisamos cuando vuelva.'); return false; }
      if (E.modo === 'charms') { sumarSuelto(h, desde); return true; }
      var w = ancho(h), N = n(), nota = '';
      if (forzar && i >= 0) { if (w === 2 && i + 1 >= N) i = N - 2; var sl0 = E.sl.slice(); soltar(sl0, i); if (w === 2) soltar(sl0, i + 1); fijar(sl0, i, h, 0);
        if (!valido(sl0)) { rechazo('Ahí no entra: en medio de una cadena solo va un charm sencillo o un eslabón base.'); return false; }
        sl0[i] = null; if (w === 2) sl0[i + 1] = null; E.sl = sl0; }
      else if (w === 2) { var d = (i == null || i < 0) ? E.meta : i, j = cabe(E.sl, d, 2) ? d : lugar(E.sl, 2, d < 0 ? 0 : d);
        if (j < 0) { rechazo(E.sl.indexOf(null) < 0 ? 'Tu pulsera ya está completa. Quita un charm o súbele la talla.' : 'Este charm ocupa 2 eslabones seguidos y no hay dos libres juntos. Mueve o quita un charm, o súbele la talla.'); return false; }
        if (j !== d && d >= 0) nota = ' Va en los eslabones ' + (j + 1) + ' y ' + (j + 2) + ', donde hay dos libres juntos.'; i = j; }
      else { if (i == null || i < 0 || E.sl[i] !== null) i = E.meta; if (i < 0 || E.sl[i] !== null) i = E.sl.indexOf(null);
        if (i < 0) { rechazo('Tu pulsera ya está completa. Quita un charm o súbele la talla.'); return false; } }
      fijar(E.sl, i, h, 0);        // el lugar queda tomado ya (dos toques seguidos no chocan)
      var fin = function () { if (E.sl[i] !== h) return; for (var k = 0; k < N; k++) pintarHueco(k); encajar(i); if (E.sl[E.meta] !== null || E.meta < 0) { E.meta = i; siguienteMeta(); } guardar(); pintarTotal();
        aviso(nom(p) + ' en el eslabón ' + (i + 1) + (w === 2 ? ' y ' + (md(i + 1, N) + 1) : '') + '.' + nota + ' Total referencial ' + soles(totales().total).replace('\u00a0', ' ') + '.'); if (nota && window.LS_toast) window.LS_toast(nom(p) + ' ocupa 2 eslabones.' + nota); };
      if (MOV && desde && aro.offsetParent) { // vuela desde la bandeja hasta su eslabón
        var a = desde.getBoundingClientRect(), b = hueco(i).getBoundingClientRect(), v = desde.cloneNode(); v.className = 'vuela'; v.removeAttribute('loading');
        v.style.width = a.width + 'px'; v.style.height = 'auto'; document.body.appendChild(v);
        G.fromTo(v, { x: a.left, y: a.top, scale: 1 }, { x: b.left + b.width / 2 - a.width / 2, y: b.top + b.height / 2 - a.height / 2, scale: b.width * w / a.width, rotation: geo.pts[i].r, duration: 0.24, ease: 'power2.in', onComplete: function () { v.remove(); fin(); } });
      } else fin();
      return true;
    }
    function quitar(i) {
      i = cabeza(i); var h = E.sl[i]; if (!esCharm(h)) return; var ch = hueco(i).querySelector('.hueco__placa') || hueco(i).querySelector('.hueco__charm');
      var fin = function () { if (E.sl[i] !== h) return; soltar(E.sl, i); E.meta = i; for (var k = 0; k < n(); k++) pintarHueco(k); guardar(); pintarTotal(); aviso('Quitaste ' + nom(porH[h]) + '.'); };
      if (G && ch) G.to(ch, MOV ? { scale: 0.5, opacity: 0, duration: A.T.rap, ease: 'power2.in', onComplete: fin } : { opacity: 0, duration: 0.12, ease: 'none', onComplete: fin }); else fin();
    }
    /* agregar desde fuera del configurador (hero, regalos): entra donde quepa. → { ok, msg } */
    function agregar(h) {
      var p = porH[h]; if (!p) return { ok: false, msg: 'Ese charm ya no está en la tienda. Pregunta por él en WhatsApp.' };
      if (!hay(p)) return { ok: false, msg: 'Se agotó por ahora. Escríbenos y te avisamos cuando vuelva.' };
      if (E.modo === 'charms') { sumarSuelto(h, null); return { ok: true, msg: 'Listo, ya está entre tus charms.' }; }
      var w = ancho(h), i = lugar(E.sl, w, E.meta < 0 ? 0 : E.meta);
      if (i < 0) return { ok: false, msg: E.sl.indexOf(null) < 0 ? 'Tu pulsera ya está llena. Quita un charm o súbele la talla.' : 'Este charm ocupa 2 eslabones seguidos y no hay dos libres juntos.' };
      poner(h, i, null); return { ok: true, msg: 'Listo, ya está en tu pulsera.' };
    }

    /* ---- mover un charm ya puesto a otro eslabón (si el destino está ocupado, se intercambian) ---- */
    function mover(a, b) {
      a = cabeza(a); var h = E.sl[a]; if (!esCharm(h)) return false;
      var w = ancho(h), N = n(), sl = E.sl.slice(), gap = w === 2 && E.sl[cola(a)] === '>>' ? 1 : 0;
      if (b < 0 || b >= N) return false; if (esCola(sl[b]) && cabezaEn(sl, b) !== a) b = cabezaEn(sl, b); if (w === 2 && b + 1 + gap >= N) b = N - 2 - gap; if (w === 2 && b === a + 1 && b + 1 + gap >= N) return false;
      if (b === a) return false;
      soltar(sl, a);
      var fuera = [], celdas = w === 2 ? [b, b + 1 + gap] : [b];
      celdas.forEach(function (c) { var x = soltar(sl, c); if (x) fuera.push(x); });
      fijar(sl, b, h, gap);
      var donde = [], ok = fuera.every(function (x) { var pos = lugar(sl, ancho(x), a); if (pos < 0) return false; fijar(sl, pos, x, 0); donde.push(pos); return true; });
      if (!ok) { rechazo('No hay dos eslabones libres juntos para intercambiarlos. Quita un charm primero.'); return false; }
      if (!valido(sl)) { rechazo('Ahí no entra: en medio de una cadena solo va un charm sencillo o un eslabón base.'); return false; }
      E.sl = sl; if (E.sl[E.meta] !== null) E.meta = E.sl.indexOf(null);
      for (var k = 0; k < N; k++) pintarHueco(k); encajar(b); donde.forEach(encajar); guardar(); pintarTotal(true);
      aviso(nom(porH[h]) + ' ahora está en el eslabón ' + (b + 1) + (fuera.length ? ', y ' + fuera.map(function (x) { return nom(porH[x]); }).join(' y ') + ' cambió de lugar' : '') + '.');
      return b;
    }
    /* v3.5 · cada extremo de un doble de cadena se mueve por separado: el otro extremo queda al lado o con 1 eslabón en medio */
    function planExtremo(e, b) {
      var N = n(), h0 = cabeza(e), h = E.sl[h0]; if (!esCadena(h)) return { err: '' };
      var otro = e === h0 ? cola(h0) : h0;
      if (b < 0 || b >= N || b === e || otro < 0) return { err: '' };
      if (E.sl[b] !== null) return { err: b === otro ? '' : 'Ese eslabón ya está ocupado.' };
      var d1 = md(b - otro, N), d2 = md(otro - b, N), cab, gap;
      if (d1 === 1 || d1 === 2) { cab = otro; gap = d1 - 1; } else if (d2 === 1 || d2 === 2) { cab = b; gap = d2 - 1; }
      else return { err: 'La cadena no llega tan lejos: entre sus dos extremos cabe como máximo 1 eslabón.' };
      var sl = E.sl.slice(); soltar(sl, h0); fijar(sl, cab, h, gap);
      if (!valido(sl)) return { err: 'En medio de la cadena solo va un charm sencillo o un eslabón base.' };
      return { sl: sl, cab: cab, gap: gap, fin: md(cab + 1 + gap, N) };
    }
    function validosExtremo(e) { var r = []; for (var b = 0; b < n(); b++) if (planExtremo(e, b).sl) r.push(b); return r; }
    function moverExtremo(e, b) {
      var pl = planExtremo(e, b); if (!pl.sl) { if (pl.err) rechazo(pl.err); return false; }
      var h = E.sl[cabeza(e)]; E.sl = pl.sl; if (E.meta < 0 || E.sl[E.meta] !== null) E.meta = E.sl.indexOf(null);
      for (var k = 0; k < n(); k++) pintarHueco(k); encajar(pl.cab); guardar(); pintarTotal(true);
      aviso(nom(porH[h]) + ': un extremo en el eslabón ' + (pl.cab + 1) + ' y el otro en el ' + (pl.fin + 1) + (pl.gap ? ', con el ' + (md(pl.cab + 1, n()) + 1) + ' en medio.' : ', pegados.'));
      return b;
    }
    function marcarValidos(lista) { $$('.hueco.es-valido', huecosEl).forEach(function (x) { x.classList.remove('es-valido'); }); lista.forEach(function (k) { if (hueco(k)) hueco(k).classList.add('es-valido'); }); }
    function fantasma(e) { // lo que se ve en la mano al arrastrar un extremo: su placa, recortada de la foto
      var p = porH[E.sl[cabeza(e)]], k = LS_cadena.kit(p.i), s = geo.s, w = s, hh = s * 0.82, pl = hueco(e).querySelector('.hueco__placa');
      var v = document.createElement('span'); v.className = 'vuela vuela--mano vuela--placa'; v.style.width = w.toFixed(1) + 'px'; v.style.height = hh.toFixed(1) + 'px';
      if (k) { var q = document.createElement('span'); v.appendChild(q); LS_cadena.placa(q, k, pl ? pl._lado : 0, s); }
      document.body.appendChild(v); return { v: v, w: w, h: hh };
    }
    function cercaXY(cx, cy) {
      var mejor = -1, dm = 1e9;
      for (var i = 0; i < huecosEl.children.length; i++) { var r = hueco(i).getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy); if (d < dm) { dm = d; mejor = i; } }
      return dm < Math.max(70, geo.s * 1.25) ? mejor : -1;
    }
    function cerca(el) { var r = el.getBoundingClientRect(); return cercaXY(r.left + r.width / 2, r.top + r.height / 2); }
    function marcar(i, w) { $$('.hueco.es-cerca', huecosEl).forEach(function (x) { x.classList.remove('es-cerca'); }); if (i < 0) return; if (w === 2 && i + 1 >= n()) i = n() - 2; hueco(i).classList.add('es-cerca'); if (w === 2 && hueco(i + 1)) hueco(i + 1).classList.add('es-cerca'); }

    // escritorio: se agarra y se arrastra. Celular: toque largo → "ahora toca dónde va". Teclado: flechas.
    var arr = null, tragar = false, lp = null, lpXY = null, mueve = -1, notaAro = $('#nota-aro'), NOTA0 = notaAro.textContent;
    var elige = false, moverBtn = $('#mover-btn');
    function elegir(on) { elige = on; if (moverBtn) moverBtn.setAttribute('aria-pressed', String(on)); if (on) { notaAro.textContent = 'toca el charm que quieres mover'; notaAro.classList.add('es-mover'); notaAro.hidden = false; } else if (mueve < 0) { notaAro.textContent = NOTA0; notaAro.classList.remove('es-mover'); notaAro.hidden = totales().ch.length > 0; } }
    if (moverBtn) moverBtn.addEventListener('click', function (e) { e.stopPropagation(); if (mueve >= 0) { salirMover(); return; } elegir(!elige); });
    function salirMover() { if (elige) elegir(false); marcarValidos([]); if (mueve < 0) return; var li = hueco(mueve); if (li) li.classList.remove('es-mueve'); mueve = -1; if (moverBtn) moverBtn.setAttribute('aria-pressed', 'false'); notaAro.textContent = NOTA0; notaAro.classList.remove('es-mover'); notaAro.hidden = totales().ch.length > 0; }
    function entrarMover(i) { salirMover(); mueve = i; var ext = esCadena(E.sl[cabeza(i)]); if (moverBtn) moverBtn.setAttribute('aria-pressed', 'true'); hueco(i).classList.add('es-mueve'); notaAro.textContent = ext ? 'toca dónde va este extremo' : 'ahora toca dónde va'; notaAro.classList.add('es-mover'); notaAro.hidden = false; if (ext) marcarValidos(validosExtremo(i));
      if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} } if (MOV) G.fromTo(hueco(i).firstChild, { scale: 1.18 }, { scale: 1, duration: A.T.est, ease: A.CLIC });
      aviso('Moviendo ' + nom(porH[E.sl[cabeza(i)]]) + (ext ? ', este extremo. Toca un eslabón marcado: al lado del otro extremo o dejando 1 en medio.' : '. Toca el eslabón donde lo quieres.')); }
    huecosEl.addEventListener('pointerdown', function (e) {
      var li = e.target.closest('.hueco'); if (!li) return; var r = +li.dataset.i, i = cabeza(r); if (!esCharm(E.sl[i])) return;
      var ext = esCadena(E.sl[i]) ? r : -1; // un doble de cadena se agarra por el extremo tocado
      if (e.pointerType === 'touch') { lpXY = [e.clientX, e.clientY]; clearTimeout(lp); lp = setTimeout(function () { lp = null; tragar = true; entrarMover(ext >= 0 ? ext : i); }, 380); return; }
      if (e.button !== 0) return;
      arr = { i: i, ext: ext, x: e.clientX, y: e.clientY, on: false, v: null, ch: hueco(i).querySelector('.hueco__placa') || hueco(i).querySelector('.hueco__charm') };
    });
    huecosEl.addEventListener('contextmenu', function (e) { if (lp === null && tragar) e.preventDefault(); });
    addEventListener('pointermove', function (e) {
      if (lp && Math.hypot(e.clientX - lpXY[0], e.clientY - lpXY[1]) > 10) { clearTimeout(lp); lp = null; }
      if (!arr) return;
      if (!arr.on) { if (Math.hypot(e.clientX - arr.x, e.clientY - arr.y) < 7 || !arr.ch) return;
        arr.on = true;
        if (arr.ext >= 0) { var fz = fantasma(arr.ext), re = hueco(arr.ext).getBoundingClientRect(); arr.v = fz.v; arr.w = fz.w; arr.h = fz.h; arr.ch.style.opacity = '0.4'; document.documentElement.classList.add('es-arrastrando'); marcarValidos(validosExtremo(arr.ext));
          if (G) G.set(arr.v, { x: re.left + re.width / 2 - arr.w / 2, y: re.top + re.height / 2 - arr.h / 2, scale: 1.12, rotation: -5 }); }
        else { var r = arr.ch.getBoundingClientRect(), v = arr.ch.cloneNode(); v.className = 'vuela vuela--mano'; v.style.width = arr.ch.offsetWidth + 'px'; v.style.height = arr.ch.offsetHeight + 'px'; document.body.appendChild(v);
        arr.v = v; arr.w = arr.ch.offsetWidth; arr.h = arr.ch.offsetHeight; arr.ch.style.opacity = '0.25'; document.documentElement.classList.add('es-arrastrando');
        if (G) G.set(v, { x: r.left + r.width / 2 - arr.w / 2, y: r.top + r.height / 2 - arr.h / 2, scale: 1.12, rotation: -5 }); } }
      var x = e.clientX - arr.w / 2, y = e.clientY - arr.h * 0.35;
      if (G) G.set(arr.v, { x: x, y: y }); else arr.v.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      marcar(cercaXY(e.clientX, e.clientY), arr.ext >= 0 ? 1 : ancho(E.sl[arr.i]));
    }, { passive: true });
    function finArrastre(e, cancela) {
      clearTimeout(lp); lp = null; if (!arr) return; var a = arr; arr = null; if (!a.on) return;
      tragar = true; setTimeout(function () { tragar = false; }, 80); marcar(-1); marcarValidos([]); document.documentElement.classList.remove('es-arrastrando');
      var j = cancela ? -1 : cercaXY(e.clientX, e.clientY), fue = j >= 0 ? (a.ext >= 0 ? (j === a.ext ? false : moverExtremo(a.ext, j)) : mover(a.i, j)) : false, ch = hueco(a.i) && hueco(a.i).querySelector('.hueco__charm');
      if (a.ch) a.ch.style.opacity = ''; if (ch) ch.style.opacity = '';
      if (fue !== false || !G || !MOV) { a.v.remove(); return; }
      if (a.ext >= 0) { var rx = hueco(a.ext).getBoundingClientRect(); G.to(a.v, { x: rx.left + rx.width / 2 - a.w / 2, y: rx.top + rx.height / 2 - a.h / 2, scale: 1, rotation: 0, duration: 0.45, ease: 'elastic.out(1,0.6)', onComplete: function () { a.v.remove(); } }); return; }
      var r = a.ch.getBoundingClientRect(); // no entró: vuelve a su sitio con elástico
      G.to(a.v, { x: r.left + r.width / 2 - a.w / 2, y: r.top + r.height / 2 - a.h / 2, scale: 1, rotation: 0, duration: 0.45, ease: 'elastic.out(1,0.6)', onStart: function () { a.ch.style.opacity = '0'; }, onComplete: function () { a.v.remove(); a.ch.style.opacity = ''; } });
    }
    addEventListener('pointerup', function (e) { finArrastre(e, false); }); addEventListener('pointercancel', function (e) { finArrastre(e, true); });
    huecosEl.addEventListener('click', function (e) {
      var li = e.target.closest('.hueco'); if (!li) return; var i = +li.dataset.i;
      if (tragar) { tragar = false; return; }
      if (mueve >= 0) { var de = mueve; salirMover(); if (esCadena(E.sl[cabeza(de)])) { if (i !== de) moverExtremo(de, i); } else if (cabeza(i) !== de) mover(de, i); return; }
      if (elige) { var c0 = cabeza(i); if (esCharm(E.sl[c0])) { elige = false; entrarMover(esCadena(E.sl[c0]) ? i : c0); } return; }
      if (E.sl[i] !== null) quitar(i); else { var ant = E.meta; E.meta = i; if (ant >= 0) pintarHueco(ant); pintarHueco(i); if (MOV) G.fromTo(li.firstChild, { scale: 0.86 }, { scale: 1, duration: A.T.est, ease: A.CLIC }); }
    });
    document.addEventListener('click', function (e) { if ((mueve >= 0 || elige) && !e.target.closest('#huecos')) salirMover(); });
    huecosEl.addEventListener('keydown', function (e) {
      var li = e.target.closest('.hueco'); if (!li) return; var i = cabeza(+li.dataset.i), d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (e.key === 'Escape') { salirMover(); return; }
      if (!d) return; e.preventDefault();
      if (!esCharm(E.sl[i])) { var k = Math.max(0, Math.min(n() - 1, +li.dataset.i + d)); hueco(k).firstChild.focus(); return; }
      if (esCadena(E.sl[i])) { var r0 = +li.dataset.i, otro = r0 === i ? cola(i) : i, bx = md(r0 + d, n()); if (bx === otro) bx = md(r0 + 2 * d, n()); // un extremo de la cadena
        var fe = moverExtremo(r0, bx); if (fe !== false) hueco(fe).firstChild.focus(); return; }
      var w = ancho(E.sl[i]), dest = d > 0 ? i + w : i - 1; if (dest < 0 || dest >= n()) return;
      if (d > 0 && w === 2) dest = i + 1;
      var fue = mover(i, dest); if (fue !== false) hueco(fue).firstChild.focus();
    });

    /* ---- bandeja ---- */
    var drags = [], hallazgo = null;
    function lista() {
      hallazgo = null;
      if (E.q.trim()) { if (BUSCA) { hallazgo = BUSCA.buscar(E.q); return hallazgo.items.slice().sort(enStock); }
        var q = E.q.trim().toLowerCase(); return CHARMS.filter(function (p) { return (p.n + ' ' + p.g).toLowerCase().indexOf(q) >= 0; }); }
      var c = COLS.filter(function (x) { return x.h === E.col; })[0]; return c ? c.items : [];
    }
    // las miniaturas de la bandeja se piden recién cuando el configurador se acerca (no compiten con la primera pantalla)
    var bandejaCerca = !('IntersectionObserver' in window);
    if (!bandejaCerca) { var ioB = new IntersectionObserver(function (en) { if (!en[0].isIntersecting) return; bandejaCerca = true; ioB.disconnect();
      $$('img[data-src]', bandeja).forEach(function (im) { im.src = im.dataset.src; im.removeAttribute('data-src'); }); }, { rootMargin: '600px 0px' }); ioB.observe(bandeja); }
    function tarjeta(p, puestos) {
      var d = par(p.n), dob = esDoble(p), ag = !hay(p), txt = d.es.replace(/"/g, '');
      return '<button type="button" class="charm' + (puestos[p.h] ? ' es-puesto' : '') + (dob ? ' charm--doble' : '') + (ag ? ' es-agotado' : '') + '" data-h="' + p.h + '" data-accion="charm"' + (ag ? ' aria-disabled="true"' : ' data-cursor="llévalo"') + ' aria-label="' + txt + (d.orig ? ' (' + d.orig.replace(/"/g, '') + ')' : '') + ', ' + soles(p.p).replace('\u00a0', ' ') + (dob ? ', ocupa 2 eslabones' : '') + (ag ? '. Agotado' : E.modo === 'charms' ? '. Agregar a mis charms' : '. Agregar a la pulsera') + '">' +
        '<span class="charm__img"><img ' + (bandejaCerca ? 'src' : 'data-src') + '="' + IMG(p.i) + '" alt="" loading="lazy" decoding="async" width="120" height="120" draggable="false"></span>' +
        (ag ? '<span class="charm__sello">(out of stock)</span>' : dob ? '<span class="charm__sello charm__sello--2">ocupa 2</span>' : '') +
        '<span class="charm__n">' + d.es + '</span>' + (d.orig ? '<span class="charm__o" lang="en">' + d.orig + '</span>' : '') + '<span class="charm__p">' + soles(p.p) + '</span></button>';
    }
    var buscaNota = $('#busca-nota');
    function pintarBandeja() {
      drags.forEach(function (d) { d.kill(); }); drags = [];
      var L = lista(), tope = E.pag * 24, ver = L.slice(0, tope), q = E.q.replace(/[<>&"]/g, '').trim(), puestos = {};
      (E.modo === 'charms' ? E.su.map(function (x) { return x.h; }) : E.sl).forEach(function (h) { if (esCharm(h)) puestos[h] = 1; });
      var nota = '';
      if (hallazgo) { var H = hallazgo;
        nota = H.tipo === 'sinonimo' && H.uso ? '«' + q + '» → <i>' + H.uso + '</i>' : H.tipo === 'corregido' ? '¿quisiste decir <i>' + H.uso + '</i>?' : H.tipo === 'parecidos' ? 'No encontramos «' + q + '». ¿Será alguno de estos?' : H.tipo === 'nada' ? '' : plural(L.length, 'charm', 'charms'); }
      if (buscaNota) { buscaNota.innerHTML = nota; buscaNota.hidden = !nota; }
      bandeja.innerHTML = ver.length ? ver.map(function (p) { return tarjeta(p, puestos); }).join('')
        : '<p class="bandeja__vacio">No encontramos «' + q + '». Prueba con otra palabra o <a href="' + A.wa('Hola Love Stories, vengo de la web. Busco un charm de: ' + q) + '" target="_blank" rel="noopener" data-evento="whatsapp">pregúntanos por WhatsApp</a>.</p>';
      var mas = $('#mas'); mas.hidden = L.length <= tope; if (!mas.hidden) mas.textContent = 'Ver más charms (' + (L.length - tope) + ')';
      $$('.pestana', pest).forEach(function (b) { b.setAttribute('aria-selected', String(!E.q.trim() && b.dataset.c === E.col)); });
      arrastres();
    }
    pest.innerHTML = COLS.map(function (c) { return '<button type="button" class="pestana" role="tab" data-c="' + c.h + '" data-accion="coleccion">' + c.t + '</button>'; }).join('');
    pest.addEventListener('click', function (e) { var b = e.target.closest('.pestana'); if (!b) return; E.col = b.dataset.c; E.q = ''; $('#busca').value = ''; E.pag = 1; pintarBandeja(); bandeja.scrollLeft = 0;
      if (G) { var it = $$('.charm', bandeja).slice(0, 12); MOV ? G.fromTo(it, { y: 16, opacity: 0, rotation: 4 }, { y: 0, opacity: 1, rotation: 0, duration: A.T.est, ease: A.CLIC, stagger: { amount: 0.22 }, clearProps: 'transform,opacity' }) : A.fundir(it); } });
    var buscaT; $('#busca').addEventListener('input', function (e) { E.q = e.target.value; E.pag = 1; clearTimeout(buscaT); buscaT = setTimeout(function () { pintarBandeja(); bandeja.scrollLeft = 0; }, 90); });
    var chips = $('#busca-chips'); if (chips) chips.addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (!b) return; $('#busca').value = E.q = b.dataset.q; E.pag = 1; pintarBandeja(); bandeja.scrollLeft = 0; });
    $('#mas').addEventListener('click', function () { var antes = $$('.charm', bandeja).length; E.pag++; pintarBandeja(); var nuevo = $$('.charm', bandeja)[antes]; if (nuevo) nuevo.focus({ preventScroll: true }); });
    bandeja.addEventListener('click', function (e) { var b = e.target.closest('.charm'); if (!b) return; if (!poner(b.dataset.h, null, b.querySelector('img')) && MOV) G.fromTo(b, { x: -5 }, { x: 0, duration: 0.4, ease: 'elastic.out(1,0.3)', clearProps: 'transform' }); });
    $('#vaciar').addEventListener('click', function () { if (E.modo === 'charms') { E.su = []; pintarSueltos(); } else { E.sl = E.sl.map(function () { return null; }); E.meta = 0; dibujar(false); } guardar(); pintarTotal(); aviso(E.modo === 'charms' ? 'Lista vacía.' : 'Pulsera vacía.'); });

    /* ---- Draggable (escritorio): arrastra el charm desde la bandeja hasta su eslabón ---- */
    function arrastres() {
      if (!G || !MOV || !A.FINO || !matchMedia('(min-width:900px)').matches || E.modo === 'charms') return;
      $$('.charm:not(.es-agotado)', bandeja).forEach(function (b) {
        var w = ancho(b.dataset.h);
        drags.push(Draggable.create(b, { type: 'x,y', minimumMovement: 7, zIndexBoost: true,
          onDragStart: function () { G.to(b, { scale: 1.08, rotation: -4, duration: A.T.rap, ease: A.SUAVE }); },
          onDrag: function () { marcar(cerca(b.querySelector('img')), w); },
          onDragEnd: function () { var i = cerca(b.querySelector('img')); marcar(-1);
            if (i >= 0 && poner(b.dataset.h, i, null, true)) { G.set(b, { x: 0, y: 0, scale: 1, rotation: 0 }); G.from(b, { opacity: 0, duration: A.T.est, ease: 'none' }); }
            else G.to(b, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.45, ease: 'elastic.out(1,0.55)' }); }
        })[0]);
      });
    }

    /* ---- la cinta métrica (talla) ---- */
    var tira = $('#cinta-tira'), rango = $('#cm'), cintaD = null, CMS = []; for (var c0 = MIN; c0 <= MAX; c0++) CMS.push(c0);
    tira.innerHTML = CMS.map(function (c) { return '<span class="cinta__cm" data-cm="' + c + '">' + c + '<small>cm</small></span>'; }).join('');
    rango.min = MIN; rango.max = MAX;
    // escritorio: números atenuados antes del 14 y después del 24 para que la regla nunca se vea hueca (van al final: u() mide el primero)
    (function () { var a = '', b = '', k; for (k = MIN - 5; k < MIN; k++) a += '<span class="cinta__cm">' + k + '<small>cm</small></span>'; for (k = MAX + 1; k <= MAX + 5; k++) b += '<span class="cinta__cm">' + k + '<small>cm</small></span>';
      tira.insertAdjacentHTML('beforeend', '<span class="cinta__fan cinta__fan--a" aria-hidden="true">' + a + '</span><span class="cinta__fan cinta__fan--b" aria-hidden="true">' + b + '</span>'); })();
    function u() { return tira.firstChild.getBoundingClientRect().width || 74; }
    function cintaA(inst) {
      var x = -(E.cm - MIN) * u();
      $$('.cinta__cm[data-cm]', tira).forEach(function (s) { s.classList.toggle('es-actual', +s.dataset.cm === E.cm); });
      if (G) { (MOV && !inst) ? G.to(tira, { x: x, duration: A.T.est, ease: A.CLIC, overwrite: true }) : G.set(tira, { x: x }); } else tira.style.transform = 'translateX(' + x + 'px)';
      rango.value = E.cm; rango.setAttribute('aria-valuetext', E.cm + ' centímetros, ' + n() + ' eslabones');
    }
    function noEntran(f) { return 'Con esta talla ya no ' + (f.length === 1 ? 'entra ' : 'entran ') + f.join(', ') + '. Súbele la talla si ' + (f.length === 1 ? 'lo' : 'los') + ' quieres de vuelta.'; }
    function talla(cm, inst) {
      cm = Math.max(MIN, Math.min(MAX, Math.round(cm))); var cambia = cm !== E.cm; E.cm = cm; salirMover();
      var fuera = ajustarLargo(); cintaA(inst); if (cambia || inst) { dibujar(!inst); pintarTotal(inst); guardar(); }
      if (fuera.length) { var msj = noEntran(fuera); aviso(msj); if (window.LS_toast) window.LS_toast(msj); }
    }
    rango.addEventListener('input', function () { talla(+rango.value); });
    tira.addEventListener('click', function (e) { var s = e.target.closest('.cinta__cm[data-cm]'); if (s) talla(+s.dataset.cm); });
    if (G) cintaD = Draggable.create(tira, { type: 'x', minimumMovement: 4, cursor: 'grab', activeCursor: 'grabbing',
      onDrag: function () { var cm = MIN + Math.round(-this.x / u()); cm = Math.max(MIN, Math.min(MAX, cm)); if (cm !== E.cm) { E.cm = cm; salirMover(); var f = ajustarLargo(); if (f.length && window.LS_toast) window.LS_toast(noEntran(f)); $$('.cinta__cm[data-cm]', tira).forEach(function (s) { s.classList.toggle('es-actual', +s.dataset.cm === E.cm); }); dibujar(true); pintarTotal(); rango.value = cm; } },
      onDragEnd: function () { guardar(); cintaA(false); } })[0];
    $$('input[name="base"]', sec).forEach(function (r) { r.checked = r.value === E.base; r.addEventListener('change', function () { E.base = r.value; for (var i = 0; i < n(); i++) pintarHueco(i); guardar(); pintarTotal(true);
      if (G) { var bs = $$('.hueco:not(.es-lleno) .hueco__base', huecosEl); MOV ? G.fromTo(bs, { rotationY: 90 }, { rotationY: 0, duration: A.T.est, ease: A.CLIC, stagger: { amount: 0.25 } }) : A.fundir(bs); } }); });

    /* ---- los dos modos: armo mi pulsera · ya tengo mi pulsera (solo charms) ---- */
    var sueltos = $('#sueltos'), AYUDA = { pulsera: $('#ayuda').textContent, charms: 'Toca los charms que quieras, sin límite. Si repites uno, se suma. Toca uno de tu lista para quitarlo.' };
    function modo(m, inst) {
      E.modo = m === 'charms' ? 'charms' : 'pulsera'; var solo = E.modo === 'charms'; salirMover();
      sec.classList.toggle('es-solo', solo); aro.hidden = solo; sueltos.hidden = !solo; $('#paso-talla').hidden = solo;
      $('#num-charms').textContent = solo ? '1' : '2'; $('#ayuda').textContent = AYUDA[E.modo];
      $$('.esl--modo', sec).forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.modo === E.modo)); });
      if (solo) pintarSueltos(); else { dibujar(false); cintaA(true); }
      pintarBandeja(); pintarTotal(true); guardar();
      if (!inst && G) { var el = solo ? sueltos : aro; MOV ? (solo ? G.fromTo(el, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: A.T.est, ease: A.CLIC, clearProps: 'transform,opacity' }) : G.from('#huecos .hueco__b', { scale: 0, rotation: -40, duration: A.T.est, ease: A.CLIC, stagger: { amount: 0.3 } })) : A.fundir(el);
        if (A.G && window.ScrollTrigger) ScrollTrigger.refresh(); }
      if (!inst) aviso(solo ? 'Modo solo charms: elige los que quieras, sin pulsera base.' : 'Modo pulsera completa.');
    }
    $$('.esl--modo', sec).forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.modo !== E.modo) modo(b.dataset.modo); }); });

    /* ---- arranque de la sección ---- */
    ajustarLargo(); modo(E.modo, true);
    var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (E.modo === 'pulsera') { dibujar(false); cintaA(true); } }, 150); });
    if (G && MOV && E.modo === 'pulsera') { // entrada propia de la sección: los eslabones se cierran en ronda
      G.from('#huecos .hueco__b', { scale: 0, rotation: -40, duration: A.T.est, ease: A.CLIC, stagger: { amount: 0.42 }, scrollTrigger: { trigger: aro, start: 'top 78%', once: true } });
      G.from('.aro__centro', { opacity: 0, scale: 0.9, duration: A.T.len, ease: A.SUAVE, scrollTrigger: { trigger: aro, start: 'top 78%', once: true }, delay: 0.3 });
    }
    function resumen() { var t = totales(); return { total: t.total, det: t.modo === 'charms' ? 'tus charms, ' + t.ch.length : t.ch.length ? 'tu pulsera, ' + plural(t.ch.length, 'charm', 'charms') : 'tu pulsera, ' + n() + ' eslabones' }; }
    window.LS_pulsera = { estado: E, poner: poner, quitar: quitar, mover: mover, moverExtremo: moverExtremo, validosExtremo: validosExtremo, talla: talla, totales: totales, agregar: agregar, modo: modo, resumen: resumen, quitarSuelto: quitarSuelto, gapSuelto: gapSuelto, repartoSu: repartoSu, moverExtremoSu: moverExtremoSu, validosExtremoSu: validosExtremoSu, rechazo: rechazo, aviso: aviso, tienda: function () { return USA_JS ? 'jumpseller' : 'shopify'; }, jumpseller: { pago: pagoJS, url: urlJS, botones: botonesJS, espera: espera }, catalogo: { charms: CHARMS, porH: porH, hay: hay, esDoble: esDoble, esCadena: esCadena, nom: nom, nomPedido: nomPedido, img: IMG, bases: BASE } };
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
      var pref = { 'todos-los-charms': 'charm-destello-coleccion-plateado-corazon-con-gemas-copia', 'iniciales': 'charm-destello-coleccion-iniciales-l', 'meses-1': 'charm-destello-coleccion-meses-may-mayo', 'frontpage': 'charm-destello-coleccion-dorado-ojo-turco', 'colgantes': 'charm-colgante-plateado-estrella', 'charms-dorados': 'charm-edicion-san-valentin-soul-mate', 'meses': 'charm-colgante-coleccion-mar-tortuga-marina-verde-copia-1' };
      var esCh = function (x) { return x.k === 'eslabon' || x.k === 'colgante'; }, deCol = function (c) { return c === 'todos-los-charms' ? D.productos.filter(esCh) : D.productos.filter(function (x) { return x.c.indexOf(c) >= 0; }); };
      // cada capítulo muestra un charm distinto (sin repetir producto ni foto); primero se reservan los elegidos a mano
      pref['charms-1'] = 'charm-colgante-plateado-pez-copia';   // Árbol de la Vida colgante: solo en Flores y naturaleza
      var usados = {}, fotos = {}, elegido = {}, libre = function (x) { return x && x.d !== false && !usados[x.h] && !fotos[x.i]; }, tomar = function (c, x) { elegido[c] = x; usados[x.h] = 1; fotos[x.i] = 1; };
      $$('.cap', lista).forEach(function (li) { var c = li.dataset.col, x = porH[pref[c]]; if (x && x.c.indexOf(c) >= 0 && libre(x)) tomar(c, x); });
      $$('.cap', lista).forEach(function (li, k) {
        var cuantos = deCol(li.dataset.col).length, num = li.querySelector('.esl--cap'), cc = li.querySelector('.cap__c');
        if (!cuantos) { li.hidden = true; return; } if (cc) cc.textContent = cuantos + (cuantos === 1 ? ' charm' : ' charms');
        if (num) num.textContent = $$('.cap:not([hidden])', lista).indexOf(li) + 1;
        var c = li.dataset.col, p = elegido[c];
        if (!p) { var dc = deCol(c).filter(libre); p = dc.filter(function (x) { return !x.q; })[0] || dc[0]; if (p) tomar(c, p); }
        li.dataset.charm = p ? p.h : '';
        var im = li.querySelector('img'); if (p && im) { im.src = IMGT(p.i); li.dataset.img = IMG(p.i, 800); } else if (im) im.parentNode.hidden = true;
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
        mama: { para: 'mamá', txt: 'Charms que le dicen lo que a veces no le dices.', props: [{ nom: 'Lo que no le dices', h: ['charm-colgante-plateado-777-copia', 'charm-destello-coleccion-plateado-corazon-con-gemas-copia', 'charm-destello-coleccion-plateado-family'] }] },
        amiga: { para: 'mi mejor amiga', txt: 'Uno para ti, otro para ella, y el de las dos.', props: [{ nom: 'Mejores amigas', h: ['charm-coleccion-blanco-shut-up-and-kiss-me-copia', 'charm-coleccion-plateado-to-the-moon-and-back-te-amo-hasta-la-luna-copia', 'charm-destello-coleccion-plateado-mariposa-con-gemas'] }] },
        pareja: { para: 'mi pareja', txt: 'Dos mitades con imán que juntas arman un corazón, y un para siempre.', props: [{ nom: 'Mi otra mitad', h: ['edicion-san-valentin-charm-colgante-mi-otra-mitad-plata-copia', 'edicion-san-valentin-charm-colgante-mi-otra-mitad-oro-copia-1', 'charm-destello-coleccion-plateado-forever-copia'] }] },
        cumple: { para: 'la cumpleañera', txt: 'Su mes y su inicial. Con eso no fallas.', campos: true, h: function () { var a = delMes[(mesSel.value || '').toLowerCase()], b = inis[iniSel.value]; return [a && a.h, b && b.h]; } }
      };
      // config/regalos.js manda si está bien escrito; lo que falte o no exista cae a la lista de fábrica
      var CFG = (window.LS_CONFIG || {}).regalos || {};
      ['mama', 'amiga', 'pareja'].forEach(function (k) { var c = CFG[k]; if (!c || typeof c !== 'object') return;
        if (typeof c.para === 'string' && c.para.trim()) SETS[k].para = c.para.trim(); if (typeof c.frase === 'string' && c.frase.trim()) SETS[k].txt = c.frase.trim();
        var limpia = function (l) { return Array.isArray(l) ? l.filter(function (h) { return typeof h === 'string' && porH[h]; }).slice(0, 4) : []; };
        var pr = Array.isArray(c.propuestas) ? c.propuestas : Array.isArray(c.charms) ? [{ nombre: '', charms: c.charms }] : [];
        pr = pr.map(function (x) { return x && typeof x === 'object' ? { nom: typeof x.nombre === 'string' ? x.nombre.trim() : '', txt: typeof x.frase === 'string' && x.frase.trim() ? x.frase.trim() : '', h: limpia(x.charms) } : null; }).filter(function (x) { return x && x.h.length; });
        if (pr.length) SETS[k].props = pr.slice(0, 6); });
      // solo propuestas con al menos un charm en stock
      ['mama', 'amiga', 'pareja'].forEach(function (k) { var v = SETS[k].props.filter(function (x) { return x.h.some(function (h) { return porH[h] && porH[h].d !== false; }); }); if (v.length) SETS[k].props = v; });
      var PI = { mama: 0, amiga: 0, pareja: 0 };
      function prop() { var s = SETS[q]; return s.props ? s.props[PI[q] % s.props.length] : null; }
      var NUM = ['', 'un', 'dos', 'tres', 'cuatro'], q = 'mama';
      function items() { var s = SETS[q], pp = prop(), hs = pp ? pp.h : s.h(); return hs.map(function (h) { return porH[h]; }).filter(function (p) { return p && p.d !== false; }); }
      function pintar() {
        var s = SETS[q], it = items(), tot = it.reduce(function (a, p) { return a + p.p; }, 0);
        var pp = prop(), n = s.props ? s.props.length : 0;
        $('#reg-para').textContent = s.para; $('#reg-txt').textContent = (pp && pp.txt) || s.txt; $('#reg-campos').hidden = !s.campos;
        var pz = $('#reg-prop'); pz.hidden = !pp; if (pp) { $('#reg-pnom').textContent = pp.nom || 'Propuesta ' + (PI[q] + 1); $('#reg-pnum').textContent = (PI[q] + 1) + ' de ' + n;
          $$('.propu__f', pz).forEach(function (b) { b.hidden = n < 2; });
          $('#reg-puntos').innerHTML = n < 2 ? '' : s.props.map(function (x, i) { return '<button type="button" class="propu__p" data-i="' + i + '" aria-label="Propuesta ' + (i + 1) + ': ' + (x.nom || '') + '"' + (i === PI[q] ? ' aria-current="true"' : '') + '></button>'; }).join(''); }
        var vistos = {}; it.forEach(function (p) { var k = window.LS_nombre(p.n); vistos[k] = (vistos[k] || 0) + 1; });
        $('#reg-charms').innerHTML = it.map(function (p) { var k = window.LS_nombre(p.n), cat = window.LS_pulsera && window.LS_pulsera.catalogo, nom = vistos[k] > 1 ? k + ' · ' + p.n.split('/')[0].trim() : k; return '<li><button type="button" class="reg__ch" data-nom="' + nom.replace(/"/g, '&quot;') + '" data-pre="' + soles(p.p) + '" data-tipo="' + (p.k === 'colgante' ? 'colgante' : cat && cat.esDoble(p) ? 'charm doble (ocupa 2 eslabones)' : 'charm') + '" aria-label="' + nom.replace(/"/g, '&quot;') + ', ' + soles(p.p) + '"><img src="' + IMGT(p.i) + '" alt="" loading="lazy" width="200" height="200"></button>' + nom + '<span>' + soles(p.p) + '</span></li>'; }).join('');
        $('.etiqueta__total').firstChild.textContent = it.length === 1 ? 'El charm: ' : 'Los '; $('#reg-cuantos').textContent = it.length === 1 ? '' : (NUM[it.length] || it.length); $('#reg-cuantos').nextSibling.textContent = it.length === 1 ? '' : ' charms: '; $('#reg-total').textContent = soles(tot);
        $('.etiqueta__total').hidden = !it.length; $('#reg-cargar').hidden = !it.length || !window.LS_pulsera;
        var L = ['Hola Love Stories, vengo de la web. Quiero un regalo para ' + s.para + (pp && pp.nom ? ', la propuesta «' + pp.nom + '»' : '') + ':', ({ mama: 'Regalo para mi mamá', amiga: 'Regalo para mi mejor amiga', pareja: 'Regalo para mi pareja', cumple: 'Regalo para la cumpleañera' })[q], ''];
        it.forEach(function (p) { var cat = window.LS_pulsera && window.LS_pulsera.catalogo; L.push('- ' + (cat ? cat.nomPedido(p) : p.n) + ' (' + soles(p.p).replace(' ', ' ') + ')'); });
        if (it.length) L.push('', 'Total referencial: ' + soles(tot).replace(' ', ' ')); else L.push('¿Me ayudan a elegir?');
        $('#reg-pedir').href = A.wa(L.join('\n'));
        if (BR) pagoRegalo(it);
      }
      /* Fase 4 · solo con la tienda Jumpseller: "Pagar con tarjeta" manda al carrito los charms de la propuesta visible (1 de cada uno; si se repite, suma),
         con la misma función que arma el link del armador. Si alguno no tiene ID, está agotado o tiene varias versiones: solo WhatsApp + nota.
         Caja de regalo: [PENDIENTE] no existe como producto; si config/ids-jumpseller.js trae cajaRegalo con ID, se agrega 1. */
      var PJ = window.LS_pulsera, BR = PJ && PJ.tienda && PJ.tienda() === 'jumpseller' && PJ.jumpseller ? PJ.jumpseller.botones($('#reg-pedir'), 'regalo', 'Este regalo lo armamos contigo por WhatsApp.') : null;
      if (BR) $('#reg-pedir').textContent = 'Pagar por WhatsApp'; // A3: con Jumpseller (con o sin tarjeta); su link y su mensaje no cambian
      function pagoRegalo(it) {
        var orden = [], c = {}, malo = !it.length;
        it.forEach(function (p) { if (!p.v) malo = true; if (!c[p.h]) { c[p.h] = 0; orden.push(p.h); } c[p.h]++; });
        var r = malo ? { ok: false } : PJ.jumpseller.pago(orden, c), caja = (window.LS_IDS_JUMPSELLER || {}).cajaRegalo, idc = caja ? parseInt(caja.producto, 10) : 0;
        if (r.ok && idc > 0) { if (caja.disponible === false) r = { ok: false }; else r.href += ',' + idc + ':1'; }
        BR.tarjeta.hidden = !r.ok; BR.nota.hidden = !!r.ok;
        if (r.ok) BR.tarjeta.href = r.href; else BR.tarjeta.removeAttribute('href');
        PJ.jumpseller.espera(BR.tarjeta);
      }
      function cambiar(nuevo) {
        if (nuevo === q) return; q = nuevo; cerrarBurbuja();
        $$('.esl--quien').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.q === q)); });
        if (MOV) { // media vuelta, cambia el contenido de canto, y termina de girar
          G.timeline().to(et, { rotationY: 90, duration: 0.16, ease: 'power2.in' }).add(pintar).fromTo(et, { rotationY: -90 }, { rotationY: 0, duration: 0.34, ease: 'back.out(1.5)' })
            .fromTo('#reg-charms img', { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 0.42, ease: 'power2.out', stagger: 0.06 }, '-=0.2');
        } else { pintar(); A.fundir(et); }
      }
      $$('.esl--quien').forEach(function (b) { b.addEventListener('click', function () { cambiar(b.dataset.q); }); });
      var meciendo = null;
      function otra(d, ir) { var s = SETS[q]; if (!s.props || s.props.length < 2) return; if (meciendo) meciendo.progress(1);
        var n = s.props.length, nuevo = ir != null ? ir : (PI[q] + d + n) % n; if (nuevo === PI[q]) return; if (ir != null) d = ir > PI[q] ? 1 : -1;
        cerrarBurbuja(); PI[q] = nuevo;
        if (!MOV) { pintar(); A.fundir(et); anunciar(); return; }
        G.set(et, { transformOrigin: '50% -2.6rem' });
        meciendo = G.timeline({ onComplete: function () { meciendo = null; G.set(et, { clearProps: 'transformOrigin' }); } })
          .to(et, { rotation: -d * 11, x: -d * 26, duration: 0.2, ease: 'power2.in' })
          .add(function () { pintar(); anunciar(); })
          .fromTo(et, { rotation: d * 13, x: d * 34 }, { rotation: 0, x: 0, duration: 1.05, ease: 'elastic.out(1,0.38)' })
          .fromTo('#reg-charms .reg__ch', { y: -18, rotation: function (i) { return (i - 1) * d * 14; }, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.5, ease: A.CLIC, stagger: 0.07 }, '<0.05')
          .fromTo('#reg-pnom', { clipPath: 'inset(-20% 100% -30% 0)' }, { clipPath: 'inset(-20% 0% -30% 0)', duration: 0.45, ease: 'steps(12)', clearProps: 'clipPath' }, '<'); }
      function anunciar() { var pp = prop(), v = $('#reg-voz'); if (v && pp) v.textContent = 'Propuesta ' + (PI[q] + 1) + ' de ' + SETS[q].props.length + ': ' + (pp.nom || '') + ', total ' + $('#reg-total').textContent; }
      $$('#reg-prop .propu__f').forEach(function (b) { b.addEventListener('click', function () { otra(+b.dataset.d); }); });
      $('#reg-puntos').addEventListener('click', function (e) { var b = e.target.closest('.propu__p'); if (b) otra(0, +b.dataset.i); });
      $('#reg-prop').addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); otra(e.key === 'ArrowRight' ? 1 : -1); } });
      // deslizar la etiqueta (dedo o mouse) para pasar de propuesta
      (function () { var x0 = null, y0 = 0, t0 = 0;
        et.addEventListener('pointerdown', function (e) { if (e.target.closest('a,button,select,label')) return; x0 = e.clientX; y0 = e.clientY; t0 = performance.now(); }, { passive: true });
        et.addEventListener('pointerup', function (e) { if (x0 == null) return; var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4 && performance.now() - t0 < 900) otra(dx < 0 ? 1 : -1); });
        et.addEventListener('pointercancel', function () { x0 = null; }); })();
      // tocar un charm: globito con su nombre y precio
      var burbuja = null;
      function cerrarBurbuja() { if (burbuja) { burbuja.remove(); burbuja = null; } }
      $('#reg-charms').addEventListener('click', function (e) { var b = e.target.closest('.reg__ch'); if (!b) return; var ya = burbuja && burbuja._b === b; cerrarBurbuja(); if (ya) return;
        burbuja = document.createElement('p'); burbuja.className = 'reg__globo'; burbuja._b = b; burbuja.setAttribute('role', 'status');
        burbuja.innerHTML = '<b></b><span></span><small></small>'; burbuja.querySelector('b').textContent = b.dataset.nom; burbuja.querySelector('span').textContent = b.dataset.pre; burbuja.querySelector('small').textContent = b.dataset.tipo;
        b.parentNode.appendChild(burbuja);
        burbuja.style.marginLeft = (-burbuja.offsetWidth / 2) + 'px';
        var lim = et.getBoundingClientRect(), gb = burbuja.getBoundingClientRect(), izq = Math.max(lim.left, 0) + 8, der = Math.min(lim.right, innerWidth) - 8, gx = 0;
        if (gb.left < izq) gx = izq - gb.left; else if (gb.right > der) gx = der - gb.right; burbuja.style.marginLeft = (-burbuja.offsetWidth / 2 + gx) + 'px'; burbuja.style.setProperty('--gx', gx + 'px');
        if (MOV) { G.fromTo(burbuja, { scale: 0.4, y: 10, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.45, ease: A.CLIC }); G.fromTo(b, { rotation: -10, scale: 1.12 }, { rotation: 0, scale: 1, duration: 0.7, ease: 'elastic.out(1,0.35)' }); } });
      document.addEventListener('pointerdown', function (e) { if (burbuja && !e.target.closest('.reg__ch')) cerrarBurbuja(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarBurbuja(); });
      [mesSel, iniSel].forEach(function (sl) { sl.addEventListener('change', function () { pintar(); if (G) { var im = $$('#reg-charms img'); MOV ? G.fromTo(im, { scale: 0.8, rotation: -6 }, { scale: 1, rotation: 0, duration: A.T.est, ease: A.CLIC }) : A.fundir(im); } }); });
      $('#reg-cargar').addEventListener('click', function () {
        var P = window.LS_pulsera; if (!P) return; var no = [];
        items().forEach(function (p) { if (P.estado.modo === 'pulsera' && P.estado.sl.indexOf(p.h) >= 0) return; var r = P.agregar(p.h); if (!r.ok) no.push(window.LS_nombre(p.n)); });
        if (no.length && window.LS_toast) window.LS_toast('No ' + (no.length === 1 ? 'entró ' : 'entraron ') + no.join(', ') + '. Quita un charm o súbele la talla.');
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
      function sync() { var P = window.LS_pulsera; if (!P) return; var q = window.LS_flotaPaquete, r = q || P.resumen(); $('#flota-total').textContent = soles(r.total);
        $('#flota-det').textContent = r.det; var fw = $('#flota-wa'); if (q && !q.href) { fw.removeAttribute('href'); fw.setAttribute('aria-disabled', 'true'); } else { fw.href = q ? q.href : $('#pedir').href; fw.removeAttribute('aria-disabled'); } fl.classList.toggle('es-paquete', !!q); }
      /* modo jumpseller: con un paquete abierto la barra también muestra "Tarjeta" y usa el botón de tarjeta del paquete (mismo link, misma espera y mismo aviso si falta algo) */
      if (window.LS_pulsera && window.LS_pulsera.tienda && window.LS_pulsera.tienda() === 'jumpseller') $('#flota-pagar').addEventListener('click', function (e) { var q = window.LS_flotaPaquete, t = $('#paq-pagar'); if (!q || !t) return; e.preventDefault(); e.stopImmediatePropagation(); if (t.hidden) { if (window.LS_toast) window.LS_toast('Este paquete lo armamos contigo por WhatsApp.'); return; } t.click(); }, true);
      $('#flota-wa').addEventListener('click', function (e) { var q = window.LS_flotaPaquete; if (q && !q.href) { e.preventDefault(); if (window.LS_toast) window.LS_toast(q.falta || 'Completa tu paquete para pedirlo.'); var a = $('#paq-arma'); if (a) a.scrollIntoView({ behavior: A.REDUCE ? 'auto' : 'smooth', block: 'start' }); } });
      window.LS_flotaSync = sync;
      sync(); new MutationObserver(sync).observe($('#pedir'), { attributes: true, attributeFilter: ['href'] });
    })();
  });
})();
