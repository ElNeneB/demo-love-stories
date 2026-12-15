/* ================= PAQUETES · armador (Unitario y Match) =================
   Cada pulsera del paquete: 4 charms premium + 1 colgante, siempre (el quinto lugar solo acepta colgantes).
   El pedido sale solo por WhatsApp (los paquetes no existen como producto en la tienda en línea). */
(function () {
  'use strict';
  window.LS_registrar(function (A) {
    var $ = A.$, $$ = A.$$, G = A.G, MOV = A.MOV, soles = A.soles;
    var sec = $('#paquetes'), P = window.LS_pulsera; if (!sec || !P) return;
    var C = P.catalogo, arma = $('#paq-arma'), menu = $('#paq-menu');
    var FAB = { lista: [{ id: 'unitario', nombre: 'Paquete Unitario', precio: 120, pulseras: 1 }, { id: 'match', nombre: 'Paquete Match', precio: 235, pulseras: 2 }], premium: [], colgantes: [], bases: ['Plateado', 'Oro rosa', 'Oro mate', 'Oro brillante'] };
    var CF = (window.LS_CONFIG || {}).paquetes || {}, PAQ = {};
    FAB.lista.forEach(function (f) { var c = (Array.isArray(CF.lista) ? CF.lista : []).filter(function (x) { return x && x.id === f.id; })[0] || {};
      PAQ[f.id] = { id: f.id, nombre: typeof c.nombre === 'string' && c.nombre.trim() ? c.nombre.trim() : f.nombre, precio: c.precio > 0 ? +c.precio : f.precio, pulseras: f.pulseras }; });
    var BASES = Array.isArray(CF.bases) && CF.bases.filter(function (b) { return typeof b === 'string' && b.trim(); }).length ? CF.bases.filter(function (b) { return typeof b === 'string' && b.trim(); }) : FAB.bases;
    function recorta(todos, lista) { if (!Array.isArray(lista) || !lista.length) return todos; var ok = todos.filter(function (p) { return lista.indexOf(p.h) >= 0; }); return ok.length ? ok : todos; }
    var orden = function (a, b) { return (C.hay(a) ? 0 : 1) - (C.hay(b) ? 0 : 1); };
    var PREM = recorta(C.charms.filter(function (p) { return p.k === 'eslabon' && !C.esDoble(p); }), CF.premium).sort(orden);
    var COLG = recorta(C.charms.filter(function (p) { return p.k === 'colgante' && !C.esDoble(p); }), CF.colgantes).sort(orden);
    var BUS = window.LS_BUSCA ? { p: window.LS_BUSCA.crear(PREM), c: window.LS_BUSCA.crear(COLG) } : null;
    var par = window.LS_BUSCA ? window.LS_BUSCA.par : function (x) { return { es: x, orig: '' }; };
    var S = function (v) { return soles(v).replace(' ', ' '); };
    $$('[data-paq-precio]', sec).forEach(function (e) { var q = PAQ[e.dataset.paqPrecio]; if (q) e.innerHTML = soles(q.precio).replace(' ', '&nbsp;'); });

    /* estado */
    function vacia() { return { sl: [null, null, null, null, null], q: 'colgante', base: BASES[0], cm: 0 }; }
    var E = { id: '', pu: [vacia(), vacia()], k: 0, i: 0, busca: '', pag: 1, min: false };
    try { var g = JSON.parse(localStorage.getItem('ls_paquete') || 'null');
      if (g && PAQ[g.id]) { E.id = g.id; E.min = !!g.min; (g.pu || []).slice(0, 2).forEach(function (x, k) { if (!x) return; var u = E.pu[k];
        u.q = 'colgante'; u.base = BASES.indexOf(x.base) >= 0 ? x.base : BASES[0]; u.cm = x.cm >= 14 && x.cm <= 24 ? x.cm | 0 : 0;
        (x.sl || []).slice(0, 5).forEach(function (h, i) { var p = C.porH[h]; if (p && C.hay(p) && (i < 4 ? PREM : COLG).indexOf(p) >= 0) u.sl[i] = h; }); }); }
    } catch (e) {}
    function guardar() { try { localStorage.setItem('ls_paquete', JSON.stringify({ id: E.id, pu: E.pu, min: E.min })); } catch (e) {} }
    function n() { return E.id ? PAQ[E.id].pulseras : 0; }
    function faltan() { var f = 0; for (var k = 0; k < n(); k++) E.pu[k].sl.forEach(function (h) { if (!h) f++; }); return f; }
    function esColg(k, i) { return i === 4; }
    function falta() { // qué falta, en palabras: "3 charms y el colgante", "el colgante de la pulsera 2"…
      var ch = 0, co = 0; for (var k = 0; k < n(); k++) { E.pu[k].sl.forEach(function (h, i) { if (!h) { if (i === 4) co++; else ch++; } }); }
      var a = []; if (ch) a.push(ch === 1 ? '1 charm' : ch + ' charms'); if (co) a.push(co === 1 ? (n() > 1 ? '1 colgante' : 'el colgante') : co + ' colgantes');
      return a.join(' y '); }
    function siguiente() { // el próximo lugar vacío: primero los 4 charms de la pulsera en la que estás, luego su colgante, luego la otra pulsera
      for (var t = 0; t < n(); t++) { var k = (E.k + t) % n(), sl = E.pu[k].sl, d = t === 0 && E.i < 4 ? E.i : 0;
        for (var j = 0; j < 4; j++) { var i = (d + j) % 4; if (!sl[i]) { E.k = k; E.i = i; return true; } }
        if (!sl[4]) { E.k = k; E.i = 4; return true; } }
      return false;
    }
    var avisoT; function aviso(t) { clearTimeout(avisoT); avisoT = setTimeout(function () { $('#paq-aviso').textContent = t; }, 500); }

    /* pedido */
    function mensaje() {
      var q = PAQ[E.id], L = ['Hola Love Stories, vengo de la web. Quiero este paquete:', '', q.nombre + ': ' + S(q.precio) + (n() > 1 ? ' (2 pulseras, cada una con 4 charms premium + 1 colgante)' : ' (4 charms premium + 1 colgante)')], f = faltan();
      for (var k = 0; k < n(); k++) { var u = E.pu[k];
        L.push('', (n() > 1 ? 'Pulsera ' + (k + 1) : 'Pulsera') + ' (base: ' + u.base + ', muñeca: ' + (u.cm ? u.cm + ' cm' : 'la confirmo por WhatsApp') + ')');
        u.sl.forEach(function (h, i) { var p = h && C.porH[h]; L.push((i === 4 ? 'Colgante: ' : (i + 1) + '. ') + (p ? C.nomPedido(p) : '(por elegir)')); }); }
      if (f) L.push('', 'Me falta elegir ' + falta() + ', ¿me ayudan?');
      return L.join('\n');
    }

    /* pintar */
    function baseImg(u) { var b = C.bases[/plat/i.test(u.base) ? 'plata' : 'oro'] || C.bases.plata; return b ? C.img(b.i) : ''; }
    function pintarTiras() {
      for (var k = 0; k < n(); k++) { var u = E.pu[k], caja = $('.paqp[data-k="' + k + '"]', arma); if (!caja) continue;
        caja.classList.toggle('es-activa', k === E.k);
        $$('.paqs', caja).forEach(function (b, i) { var h = u.sl[i], p = h && C.porH[h], act = k === E.k && i === E.i && !h, colg = esColg(k, i);
          b.classList.toggle('es-lleno', !!p); b.classList.toggle('es-meta', act); b.classList.toggle('paqs--colg', colg);
          b.setAttribute('aria-label', (n() > 1 ? 'Pulsera ' + (k + 1) + ', lugar ' : 'Lugar ') + (i + 1) + (i === 4 ? ' (colgante)' : '') + ': ' + (p ? C.nom(p) + '. Toca para quitarlo' : 'vacío' + (act ? ', aquí va el próximo' : '')));
          b.innerHTML = '<img class="paqs__base" src="' + baseImg(u) + '" alt="" width="120" height="100" draggable="false">' + (p ? '<img class="paqs__charm' + (p.k === 'colgante' ? ' es-colgante' : '') + '" src="' + C.img(p.i) + '" alt="" width="120" height="120" draggable="false">' : '<span class="paqs__n" aria-hidden="true">' + (i === 4 ? 'colgante' : i + 1) + '</span>'); });
      }
    }
    function pintarMini() { var m = $('#paq-mini'); if (!m || !E.id) return; var u = E.pu[E.k];
      m.innerHTML = '<p>' + (n() > 1 ? 'Pulsera ' + (E.k + 1) : 'Tu pulsera') + '<br>' + (5 - u.sl.filter(Boolean).length) + ' por elegir</p><ol>' + u.sl.map(function (h, i) { var p = h && C.porH[h];
        return '<li class="' + (p ? 'es-lleno' : '') + (i === E.i && !h ? ' es-meta' : '') + '">' + (p ? '<img src="' + C.img(p.i) + '" alt="">' : '') + '</li>'; }).join('') + '</ol>'; }
    function listaActual() { var colg = esColg(E.k, E.i), base = colg ? COLG : PREM, q = E.busca.trim();
      if (q && BUS) { var r = (colg ? BUS.c : BUS.p).buscar(q); return { items: r.items.slice().sort(orden), r: r, colg: colg }; }
      return { items: base, r: null, colg: colg }; }
    function pintarLista() {
      var L = listaActual(), tope = E.pag * 24, ver = L.items.slice(0, tope), q = E.busca.replace(/[<>&"]/g, '').trim(), usados = {}, lleno = faltan() === 0;
      for (var k = 0; k < n(); k++) E.pu[k].sl.forEach(function (h) { if (h) usados[h] = 1; });
      var nota = L.r ? (L.r.tipo === 'sinonimo' && L.r.uso ? '«' + q + '» → <i>' + L.r.uso + '</i>' : L.r.tipo === 'corregido' ? '¿quisiste decir <i>' + L.r.uso + '</i>?' : L.r.tipo === 'parecidos' ? 'No encontramos «' + q + '». ¿Será alguno de estos?' : '') : '';
      $('#paq-bnota').innerHTML = nota; $('#paq-bnota').hidden = !nota;
      $('#paq-sigue').textContent = lleno ? 'paquete completo' : (n() > 1 ? 'pulsera ' + (E.k + 1) + ' · ' : '') + (L.colg ? 'ahora, su colgante' : 'elige el charm ' + (E.i + 1) + '\u00a0de\u00a04');
      $('#paq-grid').innerHTML = ver.length ? ver.map(function (p) { var d = par(p.n), ag = !C.hay(p);
        return '<button type="button" class="charm' + (usados[p.h] ? ' es-puesto' : '') + (ag ? ' es-agotado' : '') + '" data-h="' + p.h + '"' + (ag ? ' aria-disabled="true"' : '') + ' aria-label="' + d.es.replace(/"/g, '') + (d.orig ? ' (' + d.orig.replace(/"/g, '') + ')' : '') + (ag ? '. Agotado' : '. Agregar al paquete') + '">' +
          '<span class="charm__img"><img src="' + C.img(p.i) + '" alt="" loading="lazy" decoding="async" width="120" height="120" draggable="false"></span>' + (ag ? '<span class="charm__sello" lang="en">(out of stock)</span>' : '') +
          '<span class="charm__n">' + d.es + '</span>' + (d.orig ? '<span class="charm__o" lang="en">' + d.orig + '</span>' : '') + '</button>'; }).join('')
        : '<p class="bandeja__vacio">No encontramos «' + q + '» entre ' + (L.colg ? 'los colgantes' : 'los charms') + ' del paquete. Prueba con otra palabra.</p>';
      var mas = $('#paq-mas'); mas.hidden = L.items.length <= tope; if (!mas.hidden) mas.textContent = 'Ver más (' + (L.items.length - tope) + ')';
    }
    function pintarFin() {
      var q = PAQ[E.id], f = faltan(), wa = A.wa(mensaje());
      var ft = falta(), pd = $('#paq-pedir');
      $('#paq-falta').textContent = f ? 'te falta' + (/^1 |^el /.test(ft) ? ' ' : 'n ') + ft : '4 charms + 1 colgante' + (n() > 1 ? ' en cada pulsera' : '') + ': listo para pedir';
      $('#paq-total').innerHTML = soles(q.precio).replace(' ', '&nbsp;');
      if (f) { pd.removeAttribute('href'); pd.setAttribute('aria-disabled', 'true'); pd.setAttribute('role', 'button'); pd.tabIndex = 0; pd.textContent = 'Falta' + (/^1 |^el /.test(ft) ? ' ' : 'n ') + ft; }
      else { pd.href = wa; pd.removeAttribute('aria-disabled'); pd.removeAttribute('role'); pd.removeAttribute('tabindex'); pd.textContent = 'Pedir el paquete por WhatsApp'; }
      FL = { total: q.precio, det: q.nombre.replace(/^Paquete\s+/i, 'paquete ') + ', ' + (f ? 'falta' + (/^1 |^el /.test(ft) ? ' ' : 'n ') + ft : 'completo'), href: f ? null : wa, falta: f ? 'Falta' + (/^1 |^el /.test(ft) ? ' ' : 'n ') + ft + ' para pedir tu paquete.' : '' }; flota();
    }
    function pintar() { pintarTiras(); pintarMini(); pintarLista(); pintarFin(); guardar(); }

    /* armar la vista de un paquete */
    function montar(seguir) {
      var q = PAQ[E.id], h = '';
      for (var k = 0; k < q.pulseras; k++) { var u = E.pu[k], op = '<option value="0">Por confirmar</option>'; for (var c = 14; c <= 24; c++) op += '<option value="' + c + '"' + (u.cm === c ? ' selected' : '') + '>' + c + ' cm</option>';
        h += '<div class="paqp" data-k="' + k + '" role="group" aria-label="' + (q.pulseras > 1 ? 'Pulsera ' + (k + 1) : 'Tu pulsera') + '">' +
          '<p class="paqp__t mano">' + (q.pulseras > 1 ? 'pulsera ' + (k + 1) : 'tu pulsera') + '</p>' +
          '<ol class="paqp__tira">' + [0, 1, 2, 3, 4].map(function (i) { return '<li' + (i === 4 ? ' class="paqp__quinto"' : '') + '><button type="button" class="paqs" data-k="' + k + '" data-i="' + i + '"></button></li>'; }).join('') + '</ol>' +
          '<div class="paqp__datos"><label>Color de la base<select data-k="' + k + '" data-c="base">' + BASES.map(function (b) { return '<option' + (b === u.base ? ' selected' : '') + '>' + b + '</option>'; }).join('') + '</select></label>' +
          '<label>Tu muñeca<select data-k="' + k + '" data-c="cm">' + op + '</select></label></div></div>'; }
      $('#paq-pulseras').innerHTML = h; $('#paq-pulseras').classList.toggle('es-dos', q.pulseras > 1);
      $('#paq-nombre').textContent = q.nombre;
      if (!seguir) { E.k = 0; E.i = 0; siguiente(); E.busca = ''; $('#paq-busca').value = ''; E.pag = 1; } else if (E.pu[E.k].sl[E.i]) siguiente();
      pintar();
    }
    function abrir(id, inst) {
      if (!PAQ[id]) return; var seguir = E.id === id && E.mont === id; E.id = id; E.min = false; E.mont = id; montar(seguir);
      $$('.paqt', menu).forEach(function (t) { t.classList.toggle('es-elegido', t.dataset.paq === id); var b = t.querySelector('.paqt__b'); b.setAttribute('aria-expanded', String(t.dataset.paq === id)); b.textContent = t.dataset.paq === id ? 'Lo estás armando' : b.dataset.txt; });
      arma.hidden = false;
      if (!inst) { if (G) MOV ? G.fromTo(arma, { rotationX: -70, opacity: 0, transformOrigin: '50% 0', transformPerspective: 1200 }, { rotationX: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.4)', clearProps: 'transform,opacity' }) : A.fundir(arma);
        if (window.ScrollTrigger) ScrollTrigger.refresh();
        var y = arma.getBoundingClientRect().top + scrollY - (innerWidth < 900 ? 70 : 100); scrollTo({ top: y, behavior: A.REDUCE ? 'auto' : 'smooth' });
        $('#paq-nombre').focus({ preventScroll: true }); aviso(PAQ[id].nombre + ' abierto. Elige ' + (PAQ[id].pulseras * 5) + ' charms.'); }
    }
    $$('.paqt__b', menu).forEach(function (b) { b.dataset.txt = b.textContent; b.addEventListener('click', function () { var id = b.closest('.paqt').dataset.paq; if (E.id === id && !arma.hidden) { arma.scrollIntoView({ behavior: A.REDUCE ? 'auto' : 'smooth', block: 'start' }); return; } abrir(id); }); });

    /* el quinto es el colgante: cambia la lista, baja hasta ella y lo señala */
    function irColgantes() {
      var el = $('.paq__elige', arma), meta = $('.paqs.es-meta', arma), nota = $('#paq-sigue');
      var y = el.getBoundingClientRect().top + scrollY - (innerWidth < 900 ? 70 : 110);
      if (Math.abs(y - scrollY) > 40) scrollTo({ top: y, behavior: A.REDUCE ? 'auto' : 'smooth' });
      if (!G) return; if (!MOV) { A.fundir(nota); return; }
      G.fromTo(nota, { scale: 0.4, rotation: -14 }, { scale: 1, rotation: -3, duration: 0.55, ease: 'back.out(3)' });
      if (meta) G.fromTo(meta, { scale: 1.25, rotation: 8 }, { scale: 1, rotation: 0, duration: 0.6, ease: 'elastic.out(1,0.35)', clearProps: 'transform' });
      G.fromTo($$('.charm', $('#paq-grid')).slice(0, 10), { scale: 0.6, rotation: function (i) { return i % 2 ? 10 : -10; } }, { scale: 1, rotation: 0, duration: 0.45, ease: 'back.out(2.4)', stagger: 0.035, clearProps: 'transform' });
    }
    function quinto() { if (window.LS_toast) window.LS_toast('El quinto es tu colgante.'); aviso('El quinto es tu colgante. Elige uno de la lista de colgantes.'); E.busca = ''; $('#paq-busca').value = ''; E.pag = 1; pintar(); irColgantes(); }

    /* interacción */
    function rebote(k, i) { var b = $('.paqs[data-k="' + k + '"][data-i="' + i + '"] .paqs__charm', arma); if (!b || !G) return; MOV ? G.fromTo(b, { scale: 1.35, rotation: -9 }, { scale: 1, rotation: 0, duration: A.T.est, ease: 'back.out(2.2)' }) : A.fundir(b); }
    $('#paq-grid').addEventListener('click', function (e) {
      var b = e.target.closest('.charm'); if (!b) return; var p = C.porH[b.dataset.h]; if (!p) return;
      if (!C.hay(p)) { if (window.LS_toast) window.LS_toast(C.nom(p) + ' se agotó por ahora.'); return; }
      if (E.i === 4 && p.k !== 'colgante') { quinto(); return; }
      if (E.i < 4 && p.k === 'colgante') { if (window.LS_toast) window.LS_toast('Los colgantes van en el quinto lugar.'); return; }
      if (E.pu[E.k].sl[E.i] && !siguiente()) { if (window.LS_toast) window.LS_toast('Tu paquete ya está completo. Toca un charm de la pulsera para cambiarlo.'); if (MOV) G.fromTo(b, { x: -5 }, { x: 0, duration: 0.4, ease: 'elastic.out(1,0.3)', clearProps: 'transform' }); return; }
      var k = E.k, i = E.i, eraColg = esColg(k, i); E.pu[k].sl[i] = p.h; var hay = siguiente(), cambiaLista = hay && esColg(E.k, E.i) !== eraColg;
      if (cambiaLista) { E.busca = ''; $('#paq-busca').value = ''; E.pag = 1; }
      pintar(); rebote(k, i);
      if (hay && E.i === 4 && !eraColg) { irColgantes(); if (window.LS_toast) setTimeout(function () { window.LS_toast('El quinto es tu colgante. Elige uno.'); }, 450); }
      aviso(C.nom(p) + ' en el lugar ' + (i + 1) + (n() > 1 ? ' de la pulsera ' + (k + 1) : '') + '. ' + (faltan() ? 'Faltan ' + faltan() + '.' : 'Paquete completo.'));
      if (!faltan() && window.LS_toast) window.LS_toast('Paquete completo. Ya puedes pedirlo por WhatsApp.');
    });
    $('#paq-pulseras').addEventListener('click', function (e) {
      var s = e.target.closest('.paqs');
      if (s) { var k = +s.dataset.k, i = +s.dataset.i, eraColg = esColg(E.k, E.i); if (E.pu[k].sl[i]) { var p = C.porH[E.pu[k].sl[i]]; E.pu[k].sl[i] = null; aviso('Quitaste ' + C.nom(p) + '.'); }
        E.k = k; E.i = i; if (esColg(k, i) !== eraColg) { E.busca = ''; $('#paq-busca').value = ''; E.pag = 1; } pintar(); if (MOV) G.fromTo(s, { scale: 0.86 }, { scale: 1, duration: A.T.est, ease: A.CLIC }); return; }
    });
    $('#paq-pulseras').addEventListener('change', function (e) { var s = e.target.closest('select'); if (!s) return; var u = E.pu[+s.dataset.k]; if (s.dataset.c === 'base') u.base = s.value; else u.cm = +s.value; pintar(); });
    var bt; $('#paq-busca').addEventListener('input', function (e) { E.busca = e.target.value; E.pag = 1; clearTimeout(bt); bt = setTimeout(function () { pintarLista(); $('#paq-grid').scrollLeft = 0; }, 90); });
    $('#paq-mas').addEventListener('click', function () { var a = $$('.charm', $('#paq-grid')).length; E.pag++; pintarLista(); var nu = $$('.charm', $('#paq-grid'))[a]; if (nu) nu.focus({ preventScroll: true }); });
    function noTodavia(e) { var a = $('#paq-pedir'); if (a.getAttribute('aria-disabled') !== 'true') return; e.preventDefault();
      if (window.LS_toast) window.LS_toast(FL && FL.falta ? FL.falta : 'Completa tu paquete para pedirlo.');
      if (siguiente()) { E.busca = ''; $('#paq-busca').value = ''; E.pag = 1; pintar(); if (E.i === 4) irColgantes(); else { var el = $('.paq__elige', arma); scrollTo({ top: el.getBoundingClientRect().top + scrollY - (innerWidth < 900 ? 70 : 110), behavior: A.REDUCE ? 'auto' : 'smooth' }); } } }
    $('#paq-pedir').addEventListener('click', noTodavia); $('#paq-pedir').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') noTodavia(e); });
    $('#paq-vaciar').addEventListener('click', function () { for (var k = 0; k < 2; k++) E.pu[k].sl = [null, null, null, null, null]; E.k = 0; E.i = 0; pintar(); aviso('Paquete vacío.'); });

    /* barra fija de celular: mientras el armador está en pantalla muestra el paquete */
    var FL = null, enVista = false;
    function flota() { window.LS_flotaPaquete = enVista && E.id && !arma.hidden ? FL : null; if (window.LS_flotaSync) window.LS_flotaSync(); }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { enVista = en[0].isIntersecting; flota(); }, { rootMargin: '-35% 0px -35% 0px' }).observe(arma);

    if (E.id && !E.min) abrir(E.id, true);

    /* minimizar: el armador se pliega y vuelve a las tarjetas, sin perder lo elegido */
    function tarjetas() { $$('.paqt', menu).forEach(function (t) { t.classList.remove('es-elegido'); var b = t.querySelector('.paqt__b'); b.setAttribute('aria-expanded', 'false'); b.textContent = b.dataset.txt; }); }
    function minimizar() {
      if (arma.hidden) return; E.min = true; guardar();
      var b = $('.paqt[data-paq="' + E.id + '"] .paqt__b', menu), fin = function () { arma.hidden = true; G && G.set(arma, { clearProps: 'all' }); tarjetas(); flota(); if (window.ScrollTrigger) ScrollTrigger.refresh();
        var y = menu.getBoundingClientRect().top + scrollY - (innerWidth < 900 ? 80 : 120); if (y < scrollY) scrollTo({ top: y, behavior: A.REDUCE ? 'auto' : 'smooth' });
        if (b) { b.focus({ preventScroll: true }); if (G && MOV) G.fromTo(b.closest('.paqt'), { rotation: 0 }, { keyframes: { rotation: [-3, 2.5, -1.5, 0] }, duration: 0.6, ease: 'none', clearProps: 'rotation' }); }
        aviso(PAQ[E.id].nombre + ' minimizado. Lo que elegiste sigue guardado.'); };
      if (G && MOV) G.to(arma, { scaleY: 0.04, opacity: 0, transformOrigin: '50% 0%', duration: 0.32, ease: 'power3.in', onComplete: fin }); else fin();
    }
    $('#paq-min').addEventListener('click', minimizar);
    document.addEventListener('keydown', function (e) { if (e.key !== 'Escape' || arma.hidden || document.querySelector('.ya__hoja:not([hidden])')) return;
      var r = arma.getBoundingClientRect(); if (arma.contains(document.activeElement) || (r.top < innerHeight && r.bottom > 0)) { e.preventDefault(); minimizar(); } });
    if (G && MOV) { // entrada en vaivén; al terminar se limpia para que mande el CSS (antes quedaban giradas 9° y al 86 %)
      var tj = $$('.paqt', menu); G.set(tj, { rotation: function (i) { return i ? 9 : -9; }, scale: 0.86, opacity: 0, transformOrigin: function (i) { return i ? '90% 0%' : '10% 0%'; } });
      ScrollTrigger.create({ trigger: menu, start: 'top 82%', once: true, onEnter: function () { G.to(tj, { rotation: function (i) { return i ? 1.3 : -1.2; }, scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(2.2)', stagger: 0.14, clearProps: 'transform,opacity,transformOrigin' }); } }); }
  });
})();
