/* ================= PAQUETES · armador (Unitario y Match) =================
   Regla de la tienda (config/paquetes.js): cada pulsera tiene 18 eslabones = 13 lisos de base + 5 charms a elección
   de todo el catálogo en stock. El colgante es opcional y como máximo 1 por pulsera. No entran agotados ni dobles.
   Los 5 charms van juntos al frente de la pulsera (abajo del óvalo); el colgante, al medio.
   El pedido sale solo por WhatsApp (los paquetes no existen como producto en la tienda en línea). */
(function () {
  'use strict';
  window.LS_registrar(function (A) {
    var $ = A.$, $$ = A.$$, G = A.G, MOV = A.MOV, soles = A.soles;
    var sec = $('#paquetes'), P = window.LS_pulsera; if (!sec || !P) return;
    var C = P.catalogo, arma = $('#paq-arma'), menu = $('#paq-menu');
    var FAB = { lista: [{ id: 'unitario', nombre: 'Paquete Unitario', precio: 120, pulseras: 1 }, { id: 'match', nombre: 'Paquete Match', precio: 235, pulseras: 2 }], eslabones: 18, charms: 5, maxColgantes: 1, munecaHasta: 16, bases: ['Plateada', 'Dorada'] };
    var CF = (window.LS_CONFIG || {}).paquetes || {}, PAQ = {};
    FAB.lista.forEach(function (f) { var c = (Array.isArray(CF.lista) ? CF.lista : []).filter(function (x) { return x && x.id === f.id; })[0] || {};
      PAQ[f.id] = { id: f.id, nombre: typeof c.nombre === 'string' && c.nombre.trim() ? c.nombre.trim() : f.nombre, precio: c.precio > 0 ? +c.precio : f.precio, pulseras: f.pulseras }; });
    function entero(v, d, a, b) { v = Math.round(+v); return v >= a && v <= b ? v : d; }
    var NC = entero(CF.charms, FAB.charms, 3, 7), NE = entero(CF.eslabones, FAB.eslabones, NC + 6, 26), LISOS = NE - NC;
    var MAXC = entero(CF.maxColgantes, FAB.maxColgantes, 0, NC), CM = entero(CF.munecaHasta, FAB.munecaHasta, 12, 24);
    var BASES = Array.isArray(CF.bases) && CF.bases.filter(function (b) { return typeof b === 'string' && b.trim(); }).length ? CF.bases.filter(function (b) { return typeof b === 'string' && b.trim(); }) : FAB.bases;
    var MED = (NC - 1) / 2 | 0, PRI = []; (function () { for (var i = 0; i < NC; i++) if (i !== MED) PRI.push(i); PRI.push(MED); })(); // los de diseño llenan los lados; el centro queda para el colgante (o el último)
    var esColg = function (p) { return !!p && p.k === 'colgante'; };
    var entra = function (p) { return !!p && !C.esDoble(p); };       // los dobles y cadenas ocupan 2 espacios: no entran
    var rango = function (p) { return !entra(p) ? 1 : C.hay(p) ? 0 : 2; };
    var TODOS = (function () { var t = C.charms.slice(); if (Array.isArray(CF.soloEstos) && CF.soloEstos.length) { var ok = t.filter(function (p) { return CF.soloEstos.indexOf(p.h) >= 0; }); if (ok.length) t = ok; } return t; })();
    var orden = function (a, b) { return rango(a) - rango(b); };
    TODOS = TODOS.map(function (p, i) { return [p, i]; }).sort(function (a, b) { return orden(a[0], b[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; });
    var BUS = window.LS_BUSCA ? window.LS_BUSCA.crear(TODOS) : null;
    var par = window.LS_BUSCA ? window.LS_BUSCA.par : function (x) { return { es: x, orig: '' }; };
    var S = function (v) { return soles(v).replace(' ', ' '); };
    var toast = function (t) { if (window.LS_toast) window.LS_toast(t); };
    var pl = function (k, uno, varios) { return k + ' ' + (k === 1 ? uno : varios); };
    $$('[data-paq-precio]', sec).forEach(function (e) { var q = PAQ[e.dataset.paqPrecio]; if (q) e.innerHTML = soles(q.precio).replace(' ', '&nbsp;'); });

    /* estado */
    function vacia() { var sl = []; for (var i = 0; i < NC; i++) sl.push(null); return { sl: sl, base: BASES[0] }; }
    var E = { id: '', pu: [vacia(), vacia()], k: 0, f: 'todos', busca: '', pag: 1, min: false };
    try { var g = JSON.parse(localStorage.getItem('ls_paquete') || 'null');
      if (g && PAQ[g.id]) { E.id = g.id; E.min = !!g.min; (g.pu || []).slice(0, 2).forEach(function (x, k) { if (!x) return; var u = E.pu[k], col = 0;
        u.base = BASES.indexOf(x.base) >= 0 ? x.base : /oro|dorad/i.test(x.base || '') && BASES[1] ? BASES[1] : BASES[0];
        (x.sl || []).slice(0, NC).forEach(function (h, i) { var p = C.porH[h]; if (!p || !C.hay(p) || !entra(p) || TODOS.indexOf(p) < 0) return; if (esColg(p)) { if (col >= MAXC) return; col++; } u.sl[i] = h; }); }); }
    } catch (e) {}
    function guardar() { try { localStorage.setItem('ls_paquete', JSON.stringify({ id: E.id, pu: E.pu, min: E.min })); } catch (e) {} }
    function n() { return E.id ? PAQ[E.id].pulseras : 0; }
    function cuenta(k) { var c = { n: 0, col: 0 }; E.pu[k].sl.forEach(function (h) { if (!h) return; c.n++; if (esColg(C.porH[h])) c.col++; }); return c; }
    function faltan() { var f = 0; for (var k = 0; k < n(); k++) f += NC - cuenta(k).n; return f; }
    function falta() { // qué falta, en palabras: "3 charms", "2 charms en la pulsera 1 y 5 en la 2"
      if (n() < 2) return pl(NC - cuenta(0).n, 'charm', 'charms');
      var a = NC - cuenta(0).n, b = NC - cuenta(1).n;
      return a && b ? pl(a, 'charm', 'charms') + ' en la pulsera 1 y ' + b + ' en la 2' : pl(a || b, 'charm', 'charms') + ' en la pulsera ' + (a ? 1 : 2); }
    function verboFalta(t) { return (/^1 /.test(t) ? 'Falta ' : 'Faltan ') + t; }
    function proximo(k) { var sl = E.pu[k].sl; for (var j = 0; j < NC; j++) if (!sl[PRI[j]]) return PRI[j]; return -1; }
    function avanzar() { for (var t = 0; t < n(); t++) { var k = (E.k + t) % n(); if (proximo(k) >= 0) { E.k = k; return true; } } return false; } // la pulsera en la que estás; si ya está lista, la otra
    function lugarPara(k, p) { // dónde cae: el colgante al medio (si ahí hay uno de diseño, ese pasa a un lado); los de diseño, a los lados y el centro al final
      var sl = E.pu[k].sl; if (!esColg(p) || !sl[MED]) return esColg(p) ? MED : proximo(k);
      if (esColg(C.porH[sl[MED]])) return proximo(k);
      var libre = proximo(k); if (libre < 0) return -1; sl[libre] = sl[MED]; sl[MED] = null; return MED; }
    var avisoT; function aviso(t) { clearTimeout(avisoT); avisoT = setTimeout(function () { $('#paq-aviso').textContent = t; }, 500); }

    /* pedido */
    function baseTxt(u) { return u.base.toLowerCase(); }
    function mensaje() {
      var q = PAQ[E.id], L = ['Hola! Quiero el ' + q.nombre.replace(/^Paquete\s+/i, 'paquete ') + ' (' + S(q.precio) + '):'];
      for (var k = 0; k < n(); k++) { var u = E.pu[k]; if (n() > 1) L.push('Pulsera ' + (k + 1));
        L.push('Base: ' + baseTxt(u) + ' (' + LISOS + ' eslabones)');
        L.push('Charms: ' + u.sl.map(function (h) { var p = h && C.porH[h]; return p ? C.nomPedido(p) + (esColg(p) ? ' (colgante)' : '') : '(por elegir)'; }).join(', ')); }
      L.push('Muñeca: hasta ' + CM + ' cm'); if (n() > 1) L.push('Total: ' + S(q.precio));
      return L.join('\n');
    }

    /* la pulsera: NE eslabones repartidos a distancia igual sobre un óvalo; los NC charms, juntos al frente (abajo) */
    var SLOT0 = Math.round(NE / 2) + MED;                       // eslabón del lugar 0 (el de la izquierda del grupo)
    function eslabonDe(i) { return SLOT0 - i; }
    function geometria(W, H) {
      var s = 40, pts = [];
      for (var it = 0; it < 3; it++) {
        var a = W / 2 - s * 0.56, b = H / 2 - s * 0.5, M = 720, acc = [0], px = [], i;
        for (i = 0; i <= M; i++) { var t = -Math.PI / 2 + i / M * Math.PI * 2; px.push([a * Math.cos(t), b * Math.sin(t)]); if (i) acc.push(acc[i - 1] + Math.hypot(px[i][0] - px[i - 1][0], px[i][1] - px[i - 1][1])); }
        var per = acc[M]; s = Math.min(per / NE * 0.985, H * 0.34, 64); pts = [];
        for (var k = 0, j = 0; k < NE; k++) { var d = per * k / NE; while (acc[j + 1] < d) j++;
          var p0 = px[j], p1 = px[Math.min(j + 1, M)], ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180 / Math.PI;
          if (p0[1] > 0.5) ang += 180; if (ang > 180) ang -= 360; if (ang < -180) ang += 360;
          pts.push({ x: p0[0], y: p0[1], r: ang }); }
      }
      return { s: s, pts: pts };
    }
    function trazar(caja) { var o = $('.paqo', caja); if (!o || !o.clientWidth) return; var g = geometria(o.clientWidth, o.clientHeight); o._g = g; o.style.setProperty('--s', g.s.toFixed(1) + 'px');
      $$('.paqo__e', o).forEach(function (li, e) { var p = g.pts[e]; li.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px) rotate(' + p.r.toFixed(1) + 'deg)'; li._r = p.r; });
      $$('.paqs__charm.es-colgante', o).forEach(derecho); }
    function derecho(img) { var li = img.closest('.paqo__e'), r = li ? -(li._r || 0) : 0; img._r = r; if (G) G.set(img, { xPercent: -50, rotation: r, transformOrigin: '50% 12%' }); else img.style.transform = 'translateX(-50%) rotate(' + r + 'deg)'; } // el colgante cuelga hacia abajo aunque su eslabón esté girado
    function trazarTodo() { $$('.paqp', arma).forEach(trazar); }

    /* pintar */
    function baseImg(u) { var b = C.bases[/plat/i.test(u.base) ? 'plata' : 'oro'] || C.bases.plata; return b ? C.img(b.i) : ''; }
    function pintarPulseras() {
      for (var k = 0; k < n(); k++) { var u = E.pu[k], caja = $('.paqp[data-k="' + k + '"]', arma); if (!caja) continue; var c = cuenta(k), sig = k === E.k ? proximo(k) : -1, src = baseImg(u);
        caja.classList.toggle('es-activa', k === E.k); caja.classList.toggle('es-lista', c.n === NC);
        $$('.paqo__base', caja).forEach(function (im) { if (im.getAttribute('src') !== src) im.setAttribute('src', src); });
        $$('.paqs', caja).forEach(function (b) { var i = +b.dataset.i, h = u.sl[i], p = h && C.porH[h], act = i === sig, viejo = b.querySelector('.paqs__charm');
          b.classList.toggle('es-lleno', !!p); b.classList.toggle('es-meta', act); b.parentNode.classList.toggle('es-lleno', !!p); b.parentNode.classList.toggle('es-colg', esColg(p));
          b.setAttribute('aria-label', (n() > 1 ? 'Pulsera ' + (k + 1) + ', lugar ' : 'Lugar ') + (i + 1) + ' de ' + NC + ': ' + (p ? C.nom(p) + (esColg(p) ? ' (colgante)' : '') + '. Enter lo quita; las flechas o arrastrarlo lo cambian de lugar' : 'vacío' + (act ? ', aquí va el próximo' : '')));
          if (!p) { if (viejo) b.removeChild(viejo); return; }
          if (!viejo) { viejo = new Image(); viejo.alt = ''; viejo.draggable = false; viejo.width = 120; viejo.height = 120; b.appendChild(viejo); }
          if (viejo.getAttribute('src') !== C.img(p.i)) viejo.src = C.img(p.i);
          var col = esColg(p); if (viejo._col !== col) { viejo._col = col; viejo.className = 'paqs__charm' + (col ? ' es-colgante' : ''); if (G) G.set(viejo, { clearProps: 'transform' }); else viejo.style.transform = ''; }
          if (col) derecho(viejo); });
        var ct = $('.paqo__c', caja); ct.innerHTML = (c.n === NC ? '<b class="mano paqo__lista">¡Lista!</b>' : '<b>' + c.n + ' de ' + NC + '</b>') + '<span>' + (c.n === NC ? c.n + ' de ' + NC + ' · ' : '') + 'colgante ' + c.col + ' de ' + MAXC + '</span>';
        ct.setAttribute('aria-label', (c.n === NC ? 'Lista. ' : '') + c.n + ' de ' + NC + ' charms, colgante ' + c.col + ' de ' + MAXC);
        if (c.n === NC && !caja._lista && G && MOV && caja._pintada) G.fromTo(ct.firstChild, { scale: 0.3, rotation: -18 }, { scale: 1, rotation: -4, duration: 0.6, ease: 'back.out(3)' });
        caja._lista = c.n === NC; caja._pintada = true;
      }
    }
    function pintarMini() { var m = $('#paq-mini'); if (!m || !E.id) return; var u = E.pu[E.k], c = cuenta(E.k), sig = proximo(E.k);
      m.innerHTML = '<p>' + (n() > 1 ? 'Pulsera ' + (E.k + 1) : 'Tu pulsera') + '<br>' + (c.n === NC ? '¡lista!' : c.n + ' de ' + NC) + '</p><ol style="grid-template-columns:repeat(' + NC + ',2.5rem)">' + u.sl.map(function (h, i) { var p = h && C.porH[h];
        return '<li class="' + (p ? 'es-lleno' : '') + (i === sig ? ' es-meta' : '') + '">' + (p ? '<img src="' + C.img(p.i) + '" alt="">' : '') + '</li>'; }).join('') + '</ol>'; }
    function listaActual() { var q = E.busca.trim(), r = q && BUS ? BUS.buscar(q) : null, items = r ? r.items.slice().sort(orden) : TODOS;
      if (E.f !== 'todos') items = items.filter(function (p) { return esColg(p) === (E.f === 'colgantes'); });
      return { items: items, r: r }; }
    function pintarLista() {
      var L = listaActual(), tope = E.pag * 24, ver = L.items.slice(0, tope), q = E.busca.replace(/[<>&"]/g, '').trim(), usados = {}, lleno = faltan() === 0, c = E.id ? cuenta(E.k) : { n: 0, col: 0 }, yaCol = MAXC > 0 && c.col >= MAXC;
      for (var k = 0; k < n(); k++) E.pu[k].sl.forEach(function (h) { if (h) usados[h] = 1; });
      var nota = L.r ? (L.r.tipo === 'sinonimo' && L.r.uso ? '«' + q + '» → <i>' + L.r.uso + '</i>' : L.r.tipo === 'corregido' ? '¿quisiste decir <i>' + L.r.uso + '</i>?' : L.r.tipo === 'parecidos' ? 'No encontramos «' + q + '». ¿Será alguno de estos?' : '') : '';
      $('#paq-bnota').innerHTML = nota; $('#paq-bnota').hidden = !nota;
      $('#paq-sigue').textContent = lleno ? 'paquete completo' : (n() > 1 ? 'pulsera ' + (E.k + 1) + ' · ' : '') + 'elige tu charm ' + (c.n + 1) + ' de ' + NC;
      $$('.paqq', $('#paq-filtros')).forEach(function (b) { var on = b.dataset.f === E.f; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; b.classList.toggle('es-yacol', b.dataset.f === 'colgantes' && yaCol); });
      $('#paq-yacol').hidden = !yaCol; $('#paq-grid').classList.toggle('es-yacol', yaCol);
      $('#paq-grid').innerHTML = ver.length ? ver.map(function (p) { var d = par(p.n), ag = !C.hay(p), no = !entra(p), ya = !ag && !no && yaCol && esColg(p), bloq = ag || no || ya;
        return '<button type="button" class="charm' + (usados[p.h] ? ' es-puesto' : '') + (ag ? ' es-agotado' : '') + (no ? ' es-agotado es-nopaq' : '') + (ya ? ' es-yacol' : '') + '" data-h="' + p.h + '"' + (bloq ? ' aria-disabled="true"' : '') + ' aria-label="' + d.es.replace(/"/g, '') + (d.orig ? ' (' + d.orig.replace(/"/g, '') + ')' : '') + (esColg(p) ? ', colgante' : '') + (no ? '. Ocupa 2 espacios: no entra en el paquete' : ag ? '. Agotado' : ya ? '. Ya tienes tu colgante' : '. Agregar al paquete') + '">' +
          '<span class="charm__img"><img src="' + C.img(p.i) + '" alt="" loading="lazy" decoding="async" width="120" height="120" draggable="false"></span>' + (no ? '<span class="charm__sello charm__sello--no">no entra en el paquete</span>' : ag ? '<span class="charm__sello" lang="en">(out of stock)</span>' : ya ? '<span class="charm__sello charm__sello--ya">ya tienes tu colgante</span>' : '') +
          '<span class="charm__n">' + d.es + '</span>' + (d.orig ? '<span class="charm__o" lang="en">' + d.orig + '</span>' : '') + '</button>'; }).join('')
        : '<p class="bandeja__vacio">No encontramos ' + (q ? '«' + q + '»' : 'charms') + ' entre ' + (E.f === 'colgantes' ? 'los colgantes' : E.f === 'diseno' ? 'los charms con diseño' : 'los charms') + ' del paquete. Prueba con otra palabra.</p>';
      var mas = $('#paq-mas'); mas.hidden = L.items.length <= tope; if (!mas.hidden) mas.textContent = 'Ver más (' + (L.items.length - tope) + ')';
    }
    function pintarFin() {
      var q = PAQ[E.id], f = faltan(), wa = A.wa(mensaje()), ft = f ? falta() : '', pd = $('#paq-pedir'), vf = f ? verboFalta(ft) : '';
      $('#paq-falta').textContent = f ? 'te ' + vf.charAt(0).toLowerCase() + vf.slice(1) : (n() > 1 ? 'tus dos pulseras están listas' : 'tu pulsera está lista') + ': ya puedes pedir';
      $('#paq-total').innerHTML = soles(q.precio).replace(' ', '&nbsp;');
      if (f) { pd.removeAttribute('href'); pd.setAttribute('aria-disabled', 'true'); pd.setAttribute('role', 'button'); pd.tabIndex = 0; pd.textContent = vf; }
      else { pd.href = wa; pd.removeAttribute('aria-disabled'); pd.removeAttribute('role'); pd.removeAttribute('tabindex'); pd.textContent = 'Pedir el paquete por WhatsApp'; }
      var ca = cuenta(E.k), pre = n() > 1 ? 'pulsera ' + (E.k + 1) + ' · ' : '';
      FL = { total: q.precio, det: f ? pre + (ca.n === NC ? '¡lista!' : ca.n + ' de ' + NC + ' · colgante ' + ca.col + ' de ' + MAXC) : '¡Lista!', href: f ? null : wa, falta: f ? vf + ' para pedir tu paquete.' : '' }; flota();
    }
    function pintarTabs() { $$('.paq__tabs .pestana', arma).forEach(function (t) { var k = +t.dataset.tab, c = cuenta(k), on = k === E.k; t.setAttribute('aria-selected', String(on)); t.classList.toggle('es-activa', on); t.tabIndex = on ? 0 : -1;
      t.innerHTML = 'Pulsera ' + (k + 1) + ' <small>' + (c.n === NC ? '¡lista!' : c.n + ' de ' + NC) + '</small>'; }); }
    function pintar() { pintarPulseras(); pintarTabs(); pintarMini(); pintarLista(); pintarFin(); guardar(); try { document.dispatchEvent(new CustomEvent('ls-paquete')); } catch (e) {} }
    function irA(k) { if (k === E.k || k < 0 || k >= n()) return; E.k = k; pintar(); var c = $('.paqp[data-k="' + k + '"]', arma); if (c && G && MOV && matchMedia('(max-width:899px)').matches) G.fromTo(c, { x: k ? 40 : -40, opacity: 0.4 }, { x: 0, opacity: 1, duration: 0.32, ease: 'back.out(1.6)', clearProps: 'transform,opacity' }); aviso('Pulsera ' + (k + 1) + '.'); }

    /* armar la vista de un paquete */
    function montar(seguir) {
      var q = PAQ[E.id], h = '';
      for (var k = 0; k < q.pulseras; k++) { var u = E.pu[k], esl = '';
        for (var e = 0; e < NE; e++) { var i = SLOT0 - e, slot = i >= 0 && i < NC;
          esl += '<li class="paqo__e' + (slot ? ' paqo__e--slot' : '') + '"><img class="paqo__base" src="' + baseImg(u) + '" alt="" width="120" height="100" draggable="false">' + (slot ? '<button type="button" class="paqs" data-k="' + k + '" data-i="' + i + '"></button>' : '') + '</li>'; }
        h += '<div class="paqp" data-k="' + k + '" role="group" aria-label="' + (q.pulseras > 1 ? 'Pulsera ' + (k + 1) : 'Tu pulsera') + '">' +
          '<p class="paqp__t mano">' + (q.pulseras > 1 ? 'pulsera ' + (k + 1) : 'tu pulsera') + '</p>' +
          '<div class="paqo"><ol class="paqo__l">' + esl + '</ol><p class="paqo__c" role="status"></p></div>' +
          '<div class="paqp__datos"><label>Color de la base<select data-k="' + k + '" data-c="base">' + BASES.map(function (b) { return '<option' + (b === u.base ? ' selected' : '') + '>' + b + '</option>'; }).join('') + '</select></label>' +
          '<p class="paqp__talla"><b>Para muñecas de hasta ' + CM + ' cm · ' + NE + ' eslabones</b><a class="enlace" href="#crea">¿Tu muñeca mide más de ' + CM + ' cm? Arma tu pulsera a medida</a></p></div></div>'; }
      if (q.pulseras > 1) h = '<div class="pestanas paq__tabs" role="tablist" aria-label="Pulseras del Match">' + [0, 1].map(function (k) { return '<button type="button" class="pestana" role="tab" data-tab="' + k + '"></button>'; }).join('') + '</div>' + h;
      $('#paq-pulseras').innerHTML = h; $('#paq-pulseras').classList.toggle('es-dos', q.pulseras > 1);
      $('#paq-nombre').textContent = q.nombre;
      if (!seguir) { E.k = 0; E.busca = ''; $('#paq-busca').value = ''; E.pag = 1; E.f = 'todos'; }
      if (E.k >= q.pulseras) E.k = 0; avanzar();
      pintar(); trazarTodo(); if (ro) $$('.paqo', arma).forEach(function (o) { ro.observe(o); });
    }
    var ro = 'ResizeObserver' in window ? new ResizeObserver(function (en) { en.forEach(function (x) { var c = x.target.closest('.paqp'); if (c) trazar(c); }); }) : null;
    if (!ro) addEventListener('resize', trazarTodo);
    function abrir(id, inst) {
      if (!PAQ[id]) return; var seguir = E.id === id && E.mont === id; E.id = id; E.min = false; E.mont = id; arma.hidden = false; montar(seguir);
      $$('.paqt', menu).forEach(function (t) { t.classList.toggle('es-elegido', t.dataset.paq === id); var b = t.querySelector('.paqt__b'); b.setAttribute('aria-expanded', String(t.dataset.paq === id)); b.textContent = t.dataset.paq === id ? 'Lo estás armando' : b.dataset.txt; });
      if (!inst) { if (G) MOV ? G.fromTo(arma, { rotationX: -70, opacity: 0, transformOrigin: '50% 0', transformPerspective: 1200 }, { rotationX: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.4)', clearProps: 'transform,opacity' }) : A.fundir(arma);
        if (window.ScrollTrigger) ScrollTrigger.refresh();
        var y = arma.getBoundingClientRect().top + scrollY - (innerWidth < 900 ? 70 : 100); scrollTo({ top: y, behavior: A.REDUCE ? 'auto' : 'smooth' });
        $('#paq-nombre').focus({ preventScroll: true }); aviso(PAQ[id].nombre + ' abierto. Elige ' + NC + ' charms' + (PAQ[id].pulseras > 1 ? ' para cada pulsera.' : '.')); }
    }
    $$('.paqt__b', menu).forEach(function (b) { b.dataset.txt = b.textContent; b.addEventListener('click', function () { var id = b.closest('.paqt').dataset.paq; if (E.id === id && !arma.hidden) { arma.scrollIntoView({ behavior: A.REDUCE ? 'auto' : 'smooth', block: 'start' }); return; } abrir(id); }); });

    /* interacción */
    function charmEn(k, i) { return $('.paqs[data-k="' + k + '"][data-i="' + i + '"] .paqs__charm', arma); }
    function rebote(k, i) { var b = charmEn(k, i); if (!b || !G) return; if (!MOV) { A.fundir(b); return; }
      if (b._col) { G.fromTo(b, { scale: 1.3, rotation: b._r - 22 }, { scale: 1, rotation: b._r, duration: 1.3, ease: 'elastic.out(1,0.3)' }); return; } // el colgante entra y se queda meciéndose
      G.fromTo(b, { scale: 1.35, rotation: -9 }, { scale: 1, rotation: 0, duration: A.T.est, ease: 'back.out(2.2)' }); }
    function mecer(b, fuerza) { if (!b || !b._col || !G || !MOV) return; G.fromTo(b, { rotation: b._r + fuerza }, { rotation: b._r, duration: 1.4, ease: 'elastic.out(1,0.25)', overwrite: true }); }
    function vibra(ms) { if (navigator.vibrate && matchMedia('(pointer:coarse)').matches) try { navigator.vibrate(ms); } catch (er) {} }
    function noEntra(b, txt) { toast(txt); aviso(txt); vibra(12); if (G && MOV && b) G.fromTo(b, { x: -6 }, { x: 0, duration: 0.45, ease: 'elastic.out(1,0.3)', clearProps: 'transform' }); }
    $('#paq-grid').addEventListener('click', function (e) {
      var b = e.target.closest('.charm'); if (!b) return; var p = C.porH[b.dataset.h]; if (!p) return;
      if (!entra(p)) { noEntra(b, C.nom(p) + ' ocupa 2 espacios: no entra en el paquete.'); return; }
      if (!C.hay(p)) { noEntra(b, C.nom(p) + ' se agotó por ahora.'); return; }
      if (proximo(E.k) < 0 && !avanzar()) { noEntra(b, 'Tu paquete ya está completo. Toca un charm de la pulsera para cambiarlo.'); return; }
      var k = E.k, col = esColg(p);
      if (col && cuenta(k).col >= MAXC) { noEntra(b, MAXC === 1 ? 'Solo 1 colgante por pulsera' : MAXC ? 'Solo ' + MAXC + ' colgantes por pulsera' : 'Este paquete no lleva colgantes');
        E.pu[k].sl.forEach(function (h, i) { if (h && esColg(C.porH[h])) { var c = charmEn(k, i); if (c && G && MOV) G.fromTo(c, { scale: 1.3 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }); mecer(c, 20); } }); return; }
      var antes = E.pu[k].sl.slice(), i = lugarPara(k, p); if (i < 0) return;
      E.pu[k].sl[i] = p.h; var lista = cuenta(k).n === NC, hay = avanzar();
      pintar(); rebote(k, i); E.pu[k].sl.forEach(function (h, j) { if (j !== i && h && h !== antes[j]) rebote(k, j); });
      vibra(10);
      aviso(C.nom(p) + (col ? ' (colgante)' : '') + ' en el lugar ' + (i + 1) + (n() > 1 ? ' de la pulsera ' + (k + 1) : '') + '. ' + (faltan() ? verboFalta(falta()) + '.' : 'Paquete completo.'));
      if (!hay) toast('¡Lista! Ya puedes pedir tu paquete por WhatsApp.'); else if (lista && n() > 1) toast('¡Pulsera ' + (k + 1) + ' lista! Ahora la pulsera ' + (E.k + 1) + '.');
    });
    function quitar(k, i) { var h = E.pu[k].sl[i]; if (!h) return; var p = C.porH[h]; E.pu[k].sl[i] = null; E.k = k; aviso('Quitaste ' + C.nom(p) + '.'); pintar();
      var s = $('.paqs[data-k="' + k + '"][data-i="' + i + '"]', arma); if (s && G && MOV) G.fromTo(s, { scale: 0.86 }, { scale: 1, duration: A.T.est, ease: A.CLIC, clearProps: 'transform' }); }
    function cambiar(k, i, t) { var sl = E.pu[k].sl; if (i === t || t < 0 || t >= NC) return false; var x = sl[i]; sl[i] = sl[t]; sl[t] = x; E.k = k; pintar(); rebote(k, t); if (sl[i]) rebote(k, i);
      aviso(C.nom(C.porH[sl[t]]) + ' pasó al lugar ' + (t + 1) + '.'); return true; }

    /* reordenar arrastrando, sin salir del grupo de charms; un toque sin mover lo quita */
    var D = null, noClic = 0;
    var pul = $('#paq-pulseras');
    pul.addEventListener('pointerdown', function (e) { var s = e.target.closest('.paqs'); if (!s || !s.classList.contains('es-lleno') || (e.pointerType === 'mouse' && e.button)) return;
      D = { s: s, k: +s.dataset.k, i: +s.dataset.i, x: e.clientX, y: e.clientY, id: e.pointerId, on: false, dedo: e.pointerType !== 'mouse' };
      if (D.dedo) { var d0 = D; D.t = setTimeout(function () { if (D === d0 && !D.on) { agarrar(D.x, D.y); vibra(12); } }, 380); } });
    function agarrar(x, y) { var im = D.s.querySelector('.paqs__charm'), r = D.s.getBoundingClientRect(); D.on = true; D.w = r.width; D.v = document.createElement('span'); D.v.className = 'paq__vuela'; D.v.style.width = r.width + 'px';
      var c = new Image(); c.src = im.src; c.alt = ''; D.v.appendChild(c); document.body.appendChild(D.v); D.s.classList.add('es-arrastra'); pul.classList.add('es-moviendo'); try { D.s.setPointerCapture(D.id); } catch (er) {}
      D.v.style.transform = 'translate(' + (x - D.w / 2) + 'px,' + (y - D.w * (D.dedo ? 1.1 : 0.5)) + 'px) rotate(-6deg) scale(' + (D.dedo ? 1.25 : 1) + ')'; }
    function slots(k) { return $$('.paqs[data-k="' + k + '"]', arma); }
    function cerca(x, y) { var m = null, md = 1e9; slots(D.k).forEach(function (s) { var r = s.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y); if (d < md) { md = d; m = s; } }); return md < (D.w || 40) * 1.7 ? m : null; }
    addEventListener('pointermove', function (e) { if (!D || e.pointerId !== D.id) return;
      if (!D.on) { if (Math.hypot(e.clientX - D.x, e.clientY - D.y) < 8) return;
        if (D.dedo) { clearTimeout(D.t); D = null; return; }   // el dedo se movió antes del toque largo: es scroll, no arrastre
        agarrar(e.clientX, e.clientY); }
      D.v.style.transform = 'translate(' + (e.clientX - D.w / 2) + 'px,' + (e.clientY - D.w * (D.dedo ? 1.1 : 0.5)) + 'px) rotate(-6deg) scale(' + (D.dedo ? 1.25 : 1) + ')';
      var t = cerca(e.clientX, e.clientY); slots(D.k).forEach(function (s) { s.classList.toggle('es-cerca', s === t && s !== D.s); }); e.preventDefault(); }, { passive: false });
    function soltar(e, cancelado) { if (!D || (e && e.pointerId !== D.id)) return; var d = D; D = null; clearTimeout(d.t); if (!d.on) return;
      noClic = performance.now(); d.s.classList.remove('es-arrastra'); pul.classList.remove('es-moviendo'); if (d.v.parentNode) d.v.parentNode.removeChild(d.v); slots(d.k).forEach(function (s) { s.classList.remove('es-cerca'); });
      if (cancelado) return; D = d; var t = cerca(e.clientX, e.clientY); D = null;
      if (t && t !== d.s) cambiar(d.k, d.i, +t.dataset.i); else { rebote(d.k, d.i); if (!t) toast('Los charms del paquete van juntos: muévelo dentro de sus ' + NC + ' lugares.'); } }
    addEventListener('pointerup', function (e) { soltar(e, false); }); addEventListener('pointercancel', function (e) { soltar(e, true); });
    pul.addEventListener('touchmove', function (e) { if (D && D.on) e.preventDefault(); }, { passive: false }); // con un charm en la mano, la página no hace scroll
    pul.addEventListener('contextmenu', function (e) { if (e.target.closest('.paqs')) e.preventDefault(); });
    // Match en celular: deslizar la pulsera de lado pasa a la otra
    var sw = null; pul.addEventListener('touchstart', function (e) { sw = e.touches.length === 1 && n() > 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
    pul.addEventListener('touchend', function (e) { if (!sw || performance.now() - noClic < 350 || (D && D.on)) { sw = null; return; } var t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y; sw = null;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6 && matchMedia('(max-width:899px)').matches) { noClic = performance.now(); irA(E.k + (dx < 0 ? 1 : -1)); } }, { passive: true });
    pul.addEventListener('click', function (e) {
      var a = e.target.closest('.paqp__talla a'); if (a) return;
      var tb = e.target.closest('.paq__tabs .pestana'); if (tb) { irA(+tb.dataset.tab); return; }
      var s = e.target.closest('.paqs'), caja = e.target.closest('.paqp');
      if (s) { if (performance.now() - noClic < 350) return; var k = +s.dataset.k, i = +s.dataset.i; if (E.pu[k].sl[i]) { quitar(k, i); return; } }
      if (caja && !e.target.closest('select,label') && +caja.dataset.k !== E.k) { E.k = +caja.dataset.k; pintar(); } });
    pul.addEventListener('keydown', function (e) { var s = e.target.closest && e.target.closest('.paqs'); if (!s || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return; var k = +s.dataset.k, i = +s.dataset.i; if (!E.pu[k].sl[i]) return;
      e.preventDefault(); var t = i + (e.key === 'ArrowRight' ? 1 : -1); if (cambiar(k, i, t)) { var f = $('.paqs[data-k="' + k + '"][data-i="' + t + '"]', arma); if (f) f.focus(); } });
    pul.addEventListener('pointerover', function (e) { if (e.pointerType !== 'mouse') return; var s = e.target.closest('.paqs'); if (s && !D) mecer(s.querySelector('.paqs__charm'), 12); });
    pul.addEventListener('change', function (e) { var s = e.target.closest('select'); if (!s) return; var k = +s.dataset.k; E.pu[k].base = s.value; E.k = k; pintar(); aviso('Base ' + s.value.toLowerCase() + '.'); });
    $('#paq-filtros').addEventListener('click', function (e) { var b = e.target.closest('.paqq'); if (!b || b.dataset.f === E.f) return; E.f = b.dataset.f; E.pag = 1; pintarLista(); $('#paq-grid').scrollLeft = 0; $('#paq-grid').scrollTop = 0; });
    $('#paq-filtros').addEventListener('keydown', function (e) { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; var l = $$('.paqq', $('#paq-filtros')), i = l.indexOf(document.activeElement); if (i < 0) return; e.preventDefault(); var t = l[(i + (e.key === 'ArrowRight' ? 1 : l.length - 1)) % l.length]; t.focus(); t.click(); });
    var bt; $('#paq-busca').addEventListener('input', function (e) { E.busca = e.target.value; E.pag = 1; clearTimeout(bt); bt = setTimeout(function () { pintarLista(); $('#paq-grid').scrollLeft = 0; }, 90); });
    $('#paq-mas').addEventListener('click', function () { var a = $$('.charm', $('#paq-grid')).length; E.pag++; pintarLista(); var nu = $$('.charm', $('#paq-grid'))[a]; if (nu) nu.focus({ preventScroll: true }); });
    function noTodavia(e) { var a = $('#paq-pedir'); if (a.getAttribute('aria-disabled') !== 'true') return; e.preventDefault();
      toast(FL && FL.falta ? FL.falta : 'Completa tu paquete para pedirlo.');
      if (avanzar()) { pintar(); var el = $('.paq__elige', arma); scrollTo({ top: el.getBoundingClientRect().top + scrollY - (innerWidth < 900 ? 70 : 110), behavior: A.REDUCE ? 'auto' : 'smooth' }); } }
    $('#paq-pedir').addEventListener('click', noTodavia); $('#paq-pedir').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') noTodavia(e); });
    $('#paq-vaciar').addEventListener('click', function () { for (var k = 0; k < 2; k++) E.pu[k].sl = vacia().sl; E.k = 0; pintar(); aviso('Paquete vacío.'); });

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
    document.addEventListener('keydown', function (e) { if (e.key !== 'Escape' || arma.hidden || document.querySelector('.ya__hoja:not([hidden])') || document.body.classList.contains('hp-on')) return;
      var r = arma.getBoundingClientRect(); if (arma.contains(document.activeElement) || (r.top < innerHeight && r.bottom > 0)) { e.preventDefault(); minimizar(); } });
    if (G && MOV) { // entrada en vaivén; al terminar se limpia para que mande el CSS (antes quedaban giradas 9° y al 86 %)
      var tj = $$('.paqt', menu); G.set(tj, { rotation: function (i) { return i ? 9 : -9; }, scale: 0.86, opacity: 0, transformOrigin: function (i) { return i ? '90% 0%' : '10% 0%'; } });
      ScrollTrigger.create({ trigger: menu, start: 'top 82%', once: true, onEnter: function () { G.to(tj, { rotation: function (i) { return i ? 1.3 : -1.2; }, scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(2.2)', stagger: 0.14, clearProps: 'transform,opacity,transformOrigin' }); } }); }
    window.LS_paquete = { cuenta: cuenta, irA: irA, minimizar: minimizar, estado: E, reglas: { eslabones: NE, lisos: LISOS, charms: NC, maxColgantes: MAXC, muneca: CM }, mensaje: mensaje, abrir: abrir };
  });
})();
