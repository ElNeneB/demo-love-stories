/* ================= PAQUETES · armador (Unitario y Match) =================
   Regla de la tienda (config/paquetes.js): cada pulsera tiene 18 eslabones = 13 lisos de base + 5 charms a elección
   de todo el catálogo en stock. El colgante es opcional y como máximo 1 por pulsera. No entran agotados ni dobles.
   v3.9: se arma como en «Crea tu pulsera»: hay un eslabón marcado, cualquiera de los 18 puede llevar charm, y los charms
   se mueven, se intercambian y (en el Match) pasan de una pulsera a la otra. Por defecto se empieza por el frente.
   El pedido sale solo por WhatsApp (los paquetes no existen como producto en la tienda en línea). */
(function () {
  'use strict';
  window.LS_registrar(function (A) {
    var $ = A.$, $$ = A.$$, G = A.G, MOV = A.MOV, soles = A.soles;
    var sec = $('#paquetes'), P = window.LS_pulsera; if (!sec || !P) return;
    var C = P.catalogo, arma = $('#paq-arma'), menu = $('#paq-menu');
    var FAB = { lista: [{ id: 'unitario', nombre: 'Paquete Unitario', precio: 120, pulseras: 1 }, { id: 'match', nombre: 'Paquete Match', precio: 235, pulseras: 2 }], eslabones: 18, charms: 5, maxColgantes: 1, munecaHasta: 16, munecas: [14, 15, 16], bases: ['Plateada', 'Dorada'] };
    var CF = (window.LS_CONFIG || {}).paquetes || {}, PAQ = {};
    FAB.lista.forEach(function (f) { var c = (Array.isArray(CF.lista) ? CF.lista : []).filter(function (x) { return x && x.id === f.id; })[0] || {};
      PAQ[f.id] = { id: f.id, nombre: typeof c.nombre === 'string' && c.nombre.trim() ? c.nombre.trim() : f.nombre, precio: c.precio > 0 ? +c.precio : f.precio, pulseras: f.pulseras }; });
    function entero(v, d, a, b) { v = Math.round(+v); return v >= a && v <= b ? v : d; }
    var NC = entero(CF.charms, FAB.charms, 3, 7), NE = entero(CF.eslabones, FAB.eslabones, NC + 6, 26), LISOS = NE - NC;
    var MAXC = entero(CF.maxColgantes, FAB.maxColgantes, 0, NC), CM = entero(CF.munecaHasta, FAB.munecaHasta, 12, 24);
    // A2 (16-dic) · «Centímetros de tu muñeca»: opcional, uno por pulsera; sin elegir el pedido dice «muñeca hasta 16 cm» como antes
    var CMS = (function () { var l = (Array.isArray(CF.munecas) ? CF.munecas : FAB.munecas).map(function (v) { return Math.round(+v); }).filter(function (v, i, a) { return v >= 12 && v <= CM && a.indexOf(v) === i; }); return l.length ? l : FAB.munecas.filter(function (v) { return v <= CM; }); })();
    var BASES = Array.isArray(CF.bases) && CF.bases.filter(function (b) { return typeof b === 'string' && b.trim(); }).length ? CF.bases.filter(function (b) { return typeof b === 'string' && b.trim(); }) : FAB.bases;
    var MED = (NC - 1) / 2 | 0, FRENTE = Math.round(NE / 2), INI = FRENTE + MED; // FRENTE: el eslabón de abajo al centro. INI: donde se marca el primero (los siguientes siguen hacia la derecha)
    var esColg = function (p) { return !!p && p.k === 'colgante'; };
    var entra = function (p) { return !!p && !C.esDoble(p) && (p.c || []).indexOf('charms-dobles') < 0; }; // los dobles y cadenas ocupan 2 espacios: no entran (A2: también lo que esté en la colección «Charms dobles»)
    var rango = function (p) { return !entra(p) ? 1 : C.hay(p) ? 0 : 2; };
    var TODOS = (function () { var t = C.charms.slice(); if (Array.isArray(CF.soloEstos) && CF.soloEstos.length) { var ok = t.filter(function (p) { return CF.soloEstos.indexOf(p.h) >= 0; }); if (ok.length) t = ok; } return t; })();
    var orden = function (a, b) { return rango(a) - rango(b); };
    TODOS = TODOS.map(function (p, i) { return [p, i]; }).sort(function (a, b) { return orden(a[0], b[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; });
    /* v3.9 · orden de «Todos»: por posición. En los primeros 24, como máximo 4 colgantes (nunca el primero ni dos seguidos; solo 1 en los primeros 15);
       después, 2 con diseño por cada colgante. Al final, los dobles y los agotados. Es fijo: no cambia al elegir. */
    var INTER = (function () { var ok = TODOS.filter(function (p) { return rango(p) === 0; }), D = ok.filter(function (p) { return !esColg(p); }), K = ok.filter(esColg), resto = TODOS.filter(function (p) { return rango(p) !== 0; }), o = [], EN = { 8: 1, 16: 1, 19: 1, 22: 1 }, t = 0;
      for (var i = 0; i < 24 && (D.length || K.length); i++) o.push(EN[i] && K.length && D.length ? K.shift() : D.length ? D.shift() : K.shift());
      while (D.length && K.length) { o.push(t % 3 === 2 ? K.shift() : D.shift()); t++; }
      return o.concat(D, K, resto); })();
    var BUS = window.LS_BUSCA ? window.LS_BUSCA.crear(TODOS) : null;
    var par = window.LS_BUSCA ? window.LS_BUSCA.par : function (x) { return { es: x, orig: '' }; };
    var S = function (v) { return soles(v).replace(' ', ' '); };
    var toast = function (t) { if (window.LS_toast) window.LS_toast(t); };
    var pl = function (k, uno, varios) { return k + ' ' + (k === 1 ? uno : varios); };
    $$('[data-paq-precio]', sec).forEach(function (e) { var q = PAQ[e.dataset.paqPrecio]; if (q) e.innerHTML = soles(q.precio).replace(' ', '&nbsp;'); });

    /* estado */
    function vacia() { var sl = []; for (var i = 0; i < NE; i++) sl.push(null); return { sl: sl, base: BASES[0], meta: INI, cm: null }; }
    var E = { id: '', pu: [vacia(), vacia()], k: 0, f: 'todos', busca: '', pag: 1, min: false };
    try { var g = JSON.parse(localStorage.getItem('ls_paquete') || 'null');
      if (g && PAQ[g.id]) { E.id = g.id; E.min = !!g.min; (g.pu || []).slice(0, 2).forEach(function (x, k) { if (!x) return; var u = E.pu[k], col = 0;
        u.base = BASES.indexOf(x.base) >= 0 ? x.base : /oro|dorad/i.test(x.base || '') && BASES[1] ? BASES[1] : BASES[0];
        var viejo = (x.sl || []).length === NC, van = 0; // lo guardado con la versión anterior (5 lugares al frente) se pasa a sus eslabones
        (x.sl || []).slice(0, NE).forEach(function (h, i) { var p = C.porH[h]; if (!p || !C.hay(p) || !entra(p) || TODOS.indexOf(p) < 0 || van >= NC) return; if (esColg(p)) { if (col >= MAXC) return; col++; } van++; u.sl[viejo ? INI - i : i] = h; });
        if (x.meta >= 0 && x.meta < NE) u.meta = Math.round(x.meta);
        u.cm = CMS.indexOf(+x.cm) >= 0 ? +x.cm : null; }); } // estados guardados antes del 16-dic no traen cm: quedan sin elegir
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
    function md(i) { return ((i % NE) + NE) % NE; }
    function sigVacio(u, desde) { for (var t = 0; t < NE; t++) { var i = md(desde - t); if (u.sl[i] === null) return i; } return -1; } // en el frente, restar es avanzar hacia la derecha
    function proximo(k) { var u = E.pu[k]; if (cuenta(k).n >= NC) return -1; if (!(u.meta >= 0 && u.meta < NE && u.sl[u.meta] === null)) u.meta = sigVacio(u, u.meta >= 0 && u.meta < NE ? u.meta : INI); return u.meta; } // el eslabón marcado
    function enOrden(u) { var o = [], d = Math.floor(NE * 3 / 4); for (var t = 0; t < NE; t++) { var h = u.sl[md(d - t)]; if (h) o.push(h); } return o; } // como se lee la pulsera: desde la izquierda, pasando por el frente
    function avanzar() { for (var t = 0; t < n(); t++) { var k = (E.k + t) % n(); if (proximo(k) >= 0) { E.k = k; return true; } } return false; } // la pulsera en la que estás; si ya está lista, la otra
    var avisoT; function aviso(t) { clearTimeout(avisoT); avisoT = setTimeout(function () { $('#paq-aviso').textContent = t; }, 500); }

    /* pedido */
    function baseTxt(u) { return u.base.toLowerCase(); }
    function cmTxt(u) { return u.cm ? u.cm + ' cm' : 'hasta ' + CM + ' cm'; } // sin elegir: «hasta 16 cm» (el texto de siempre)
    function nombres(u) { return enOrden(u).map(function (h) { var p = C.porH[h]; return C.nomPedido(p) + (esColg(p) ? ' (colgante)' : ''); }); } // los charms como se leen en la pulsera
    function mensaje() {
      var q = PAQ[E.id], L = ['Hola! Quiero el ' + q.nombre.replace(/^Paquete\s+/i, 'paquete ') + ' (' + S(q.precio) + '):'];
      var porPulsera = n() > 1 && E.pu.slice(0, n()).some(function (u) { return u.cm; }); // Match con algún cm elegido: la muñeca va en cada pulsera; si no, la línea de siempre
      for (var k = 0; k < n(); k++) { var u = E.pu[k]; if (n() > 1) L.push('Pulsera ' + (k + 1));
        L.push('Base: ' + baseTxt(u) + ' (' + LISOS + ' eslabones)');
        var o = nombres(u); while (o.length < NC) o.push('(por elegir)');
        L.push('Charms: ' + o.join(', ')); if (porPulsera) L.push('Muñeca: ' + cmTxt(u)); }
      if (!porPulsera) L.push('Muñeca: ' + cmTxt(E.pu[0])); if (n() > 1) L.push('Total: ' + S(q.precio));
      return L.join('\n');
    }

    /* Fase 4 · solo con la tienda Jumpseller (?tienda=jumpseller o config/tienda.js): "Pagar con tarjeta" (el mismo botón del armador) arriba
       y el de WhatsApp ("Pagar por WhatsApp", más chico, debajo; su link no cambia; A3 16-dic: en columna también en laptop). La tarjeta lleva 1 unidad del producto del paquete y la elección
       en la opción de texto "Charms elegidos" (IDs en config/ids-jumpseller.js → paquetes). Sin ID: solo WhatsApp + nota. Con Shopify no cambia nada. */
    var JS = P.tienda && P.tienda() === 'jumpseller' && P.jumpseller ? P.jumpseller : null;
    var BJ = JS ? JS.botones($('#paq-pedir'), 'paquete', 'Este paquete lo armamos contigo por WhatsApp.') : null;
    function idPaq(id) { var m = ((window.LS_IDS_JUMPSELLER || {}).paquetes || {})[id]; return m && parseInt(m.producto, 10) > 0 && m.opcionTexto && parseInt(m.opcionTexto.id, 10) > 0 ? m : null; }
    function textoTarjeta() { var L = []; for (var k = 0; k < n(); k++) { var u = E.pu[k]; L.push('Pulsera ' + (k + 1) + ': base ' + baseTxt(u) + ', muñeca ' + cmTxt(u) + ', charms: ' + nombres(u).join(', ')); } return L.join(' | '); }
    // link del puente: ID:1:OPCION=TEXTO. El texto va codificado dos veces: el navegador quita una al leer ?armar= y así sus comas y dos puntos no parten el link.
    function linkTarjeta(m) { return JS.url() + '/?armar=' + parseInt(m.producto, 10) + ':1:' + parseInt(m.opcionTexto.id, 10) + '=' + encodeURIComponent(encodeURIComponent(textoTarjeta())); }
    function pintarTarjeta(f) {
      var m = JS.url() ? idPaq(E.id) : null, t = BJ.tarjeta;
      t.hidden = !m; BJ.nota.hidden = !!m;
      if (m && !f) { t.href = linkTarjeta(m); t.removeAttribute('aria-disabled'); t.removeAttribute('role'); t.removeAttribute('tabindex'); }
      else { t.removeAttribute('href'); t.setAttribute('aria-disabled', 'true'); t.setAttribute('role', 'button'); t.tabIndex = 0; }
      if (!f) $('#paq-pedir').textContent = 'Pagar por WhatsApp'; // A3: con Jumpseller, con o sin tarjeta (sin ID: solo este + la nota). Link y mensaje no cambian
      if (JS.espera) JS.espera(t);
    }

    /* la pulsera: NE eslabones repartidos a distancia igual sobre un óvalo (el 0 arriba, siguen como el reloj) */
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
          b.setAttribute('aria-label', (n() > 1 ? 'Pulsera ' + (k + 1) + ', eslabón ' : 'Eslabón ') + (i + 1) + ' de ' + NE + ': ' + (p ? C.nom(p) + (esColg(p) ? ' (colgante)' : '') + '. Enter lo quita; las flechas o arrastrarlo lo cambian de eslabón' : 'liso' + (act ? ', aquí va el próximo charm' : '. Enter lo marca para el próximo charm')));
          b.classList.toggle('es-mueve', !!M && M.k === k && M.i === i);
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
    function pintarMini() { var m = $('#paq-mini'); if (!m || !E.id) return; var u = E.pu[E.k], c = cuenta(E.k), o = enOrden(u); while (o.length < NC) o.push(null);
      m.innerHTML = '<p>' + (n() > 1 ? 'Pulsera ' + (E.k + 1) : 'Tu pulsera') + '<br>' + (c.n === NC ? '¡lista!' : c.n + ' de ' + NC) + '</p><ol style="grid-template-columns:repeat(' + NC + ',2.5rem)">' + o.map(function (h, i) { var p = h && C.porH[h];
        return '<li class="' + (p ? 'es-lleno' : '') + (!p && i === c.n ? ' es-meta' : '') + '">' + (p ? '<img src="' + C.img(p.i) + '" alt="">' : '') + '</li>'; }).join('') + '</ol>'; }
    function pintarHerr() { var mb = $('#paq-mover'), pb = $('#paq-pasar'), nt = $('#paq-notam'); if (!mb) return; var hay = 0; for (var k = 0; k < n(); k++) hay += cuenta(k).n;
      mb.hidden = !hay; mb.setAttribute('aria-pressed', String(elige || !!M)); pb.hidden = !(M && n() > 1); if (M && n() > 1) pb.textContent = 'Pasar a la pulsera ' + (2 - M.k);
      nt.textContent = M ? 'ahora toca dónde va' : elige ? 'toca el charm que quieres mover' : ''; nt.hidden = !(M || elige); pul.classList.toggle('es-moviendo', !!M); pul.classList.toggle('es-eligiendo', elige && !M); }
    function listaActual() { var q = E.busca.trim(), r = q && BUS ? BUS.buscar(q) : null, items = r ? r.items.slice().sort(orden) : E.f === 'todos' ? INTER : TODOS;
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
      if (BJ) pintarTarjeta(f);
      var ca = cuenta(E.k), pre = n() > 1 ? 'pulsera ' + (E.k + 1) + ' · ' : '';
      FL = { total: q.precio, det: f ? pre + (ca.n === NC ? '¡lista!' : ca.n + ' de ' + NC + ' · colgante ' + ca.col + ' de ' + MAXC) : '¡Lista!', href: f ? null : wa, falta: f ? vf + ' para pedir tu paquete.' : '' }; flota();
    }
    function pintarTabs() { $$('.paq__tabs .pestana', arma).forEach(function (t) { var k = +t.dataset.tab, c = cuenta(k), on = k === E.k; t.setAttribute('aria-selected', String(on)); t.classList.toggle('es-activa', on); t.tabIndex = on ? 0 : -1;
      t.innerHTML = 'Pulsera ' + (k + 1) + ' <small>' + (c.n === NC ? '¡lista!' : c.n + ' de ' + NC) + '</small>'; }); }
    function pintar() { pintarPulseras(); pintarTabs(); pintarMini(); pintarHerr(); pintarLista(); pintarFin(); guardar(); try { document.dispatchEvent(new CustomEvent('ls-paquete')); } catch (e) {} }
    function irA(k) { if (k === E.k || k < 0 || k >= n()) return; E.k = k; pintar(); var c = $('.paqp[data-k="' + k + '"]', arma); if (c && G && MOV && matchMedia('(max-width:899px)').matches) G.fromTo(c, { x: k ? 40 : -40, opacity: 0.4 }, { x: 0, opacity: 1, duration: 0.32, ease: 'back.out(1.6)', clearProps: 'transform,opacity' }); aviso('Pulsera ' + (k + 1) + '.'); }

    /* armar la vista de un paquete */
    function montar(seguir) {
      var q = PAQ[E.id], h = '';
      for (var k = 0; k < q.pulseras; k++) { var u = E.pu[k], esl = '';
        for (var e = 0; e < NE; e++) esl += '<li class="paqo__e"><img class="paqo__base" src="' + baseImg(u) + '" alt="" width="120" height="100" draggable="false"><button type="button" class="paqs" data-k="' + k + '" data-i="' + e + '"></button></li>';
        h += '<div class="paqp" data-k="' + k + '" role="group" aria-label="' + (q.pulseras > 1 ? 'Pulsera ' + (k + 1) : 'Tu pulsera') + '">' +
          '<p class="paqp__t mano">' + (q.pulseras > 1 ? 'pulsera ' + (k + 1) : 'tu pulsera') + '</p>' +
          '<div class="paqo"><ol class="paqo__l">' + esl + '</ol><p class="paqo__c" role="status"></p></div>' +
          '<div class="paqp__datos"><label>Color de la base<select data-k="' + k + '" data-c="base">' + BASES.map(function (b) { return '<option' + (b === u.base ? ' selected' : '') + '>' + b + '</option>'; }).join('') + '</select></label>' +
          '<fieldset class="opc paqp__cm"><legend>Centímetros de tu muñeca</legend>' + CMS.map(function (v) { return '<label><input type="radio" name="paq-cm-' + k + '" value="' + v + '" data-k="' + k + '" data-c="cm"' + (u.cm === v ? ' checked' : '') + '><span>' + v + '&nbsp;cm</span></label>'; }).join('') + '</fieldset>' +
          '<p class="paqp__talla"><b>Para muñecas de hasta ' + CM + ' cm · ' + NE + ' eslabones</b></p>' +
          '<p class="paqp__medida"><a class="enlace" href="#crea">¿Tu muñeca mide más de ' + CM + ' cm? Arma tu pulsera a medida</a></p></div></div>'; }
      if (q.pulseras > 1) h = '<div class="pestanas paq__tabs" role="tablist" aria-label="Pulseras del Match">' + [0, 1].map(function (k) { return '<button type="button" class="pestana" role="tab" data-tab="' + k + '"></button>'; }).join('') + '</div>' + h;
      h += '<div class="paq__herr"><button class="esl esl--chip" type="button" id="paq-mover" aria-pressed="false" hidden>Mover un charm</button><button class="esl esl--chip" type="button" id="paq-pasar" hidden>Pasar a la otra pulsera</button><p class="paq__notam mano" id="paq-notam" role="status" hidden></p></div>';
      M = null; elige = false;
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
    var M = null, elige = false;
    function charmEn(k, i) { return $('.paqs[data-k="' + k + '"][data-i="' + i + '"] .paqs__charm', arma); }
    function rebote(k, i) { var b = charmEn(k, i); if (!b || !G) return; if (!MOV) { A.fundir(b); return; }
      if (b._col) { G.fromTo(b, { scale: 1.3, rotation: b._r - 22 }, { scale: 1, rotation: b._r, duration: 1.3, ease: 'elastic.out(1,0.3)' }); return; } // el colgante entra y se queda meciéndose
      G.fromTo(b, { scale: 1.35, rotation: -9 }, { scale: 1, rotation: 0, duration: A.T.est, ease: 'back.out(2.2)' }); }
    function mecer(b, fuerza) { if (!b || !b._col || !G || !MOV) return; G.fromTo(b, { rotation: b._r + fuerza }, { rotation: b._r, duration: 1.4, ease: 'elastic.out(1,0.25)', overwrite: true }); }
    function vibra(ms) { if (navigator.vibrate && matchMedia('(pointer:coarse)').matches) try { navigator.vibrate(ms); } catch (er) {} }
    function noEntra(b, txt) { toast(txt); aviso(txt); vibra(12); if (G && MOV && b) G.fromTo(b, { x: -6 }, { x: 0, duration: 0.45, ease: 'elastic.out(1,0.3)', clearProps: 'transform' }); }
    function rechazo(k, txt) { toast(txt); aviso(txt); vibra(12); var c = $('.paqp[data-k="' + k + '"] .paqo', arma); if (G && MOV && c) G.fromTo(c, { x: -7 }, { x: 0, duration: 0.45, ease: 'elastic.out(1,0.3)', overwrite: true, clearProps: 'transform' }); }
    $('#paq-grid').addEventListener('click', function (e) {
      var b = e.target.closest('.charm'); if (!b) return; var p = C.porH[b.dataset.h]; if (!p) return;
      if (!entra(p)) { noEntra(b, C.nom(p) + ' ocupa 2 espacios: no entra en el paquete.'); return; }
      if (!C.hay(p)) { noEntra(b, C.nom(p) + ' se agotó por ahora.'); return; }
      if (proximo(E.k) < 0 && !avanzar()) { noEntra(b, 'Tu paquete ya está completo. Toca un charm de la pulsera para quitarlo o cambiarlo.'); return; }
      var k = E.k, col = esColg(p), u = E.pu[k];
      if (col && cuenta(k).col >= MAXC) { noEntra(b, MAXC === 1 ? 'Solo 1 colgante por pulsera' : MAXC ? 'Solo ' + MAXC + ' colgantes por pulsera' : 'Este paquete no lleva colgantes');
        u.sl.forEach(function (h, i) { if (h && esColg(C.porH[h])) { var c = charmEn(k, i); if (c && G && MOV) G.fromTo(c, { scale: 1.3 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }); mecer(c, 20); } }); return; }
      salirMover(); var i = proximo(k); if (i < 0) return;
      u.sl[i] = p.h; u.meta = sigVacio(u, i);                    // el lugar queda tomado ya (dos toques seguidos no chocan)
      var lista = cuenta(k).n === NC, hay = avanzar(), im = b.querySelector('img'), dest = $('.paqs[data-k="' + k + '"][data-i="' + i + '"]', arma);
      var fin = function () { pintar(); rebote(k, i); };
      if (G && MOV && im && dest && dest.offsetParent) { // vuela desde la bandeja hasta su eslabón, como en «Crea tu pulsera»
        var a = im.getBoundingClientRect(), d = dest.getBoundingClientRect(), v = im.cloneNode(); v.className = 'vuela'; v.removeAttribute('loading'); v.style.width = a.width + 'px'; v.style.height = 'auto'; document.body.appendChild(v);
        G.fromTo(v, { x: a.left, y: a.top, scale: 1 }, { x: d.left + d.width / 2 - a.width / 2, y: d.top + d.height / 2 - a.height / 2, scale: d.width / a.width, rotation: dest.parentNode._r || 0, duration: 0.24, ease: 'power2.in', onComplete: function () { if (v.parentNode) v.parentNode.removeChild(v); fin(); } });
      } else fin();
      vibra(10);
      aviso(C.nom(p) + (col ? ' (colgante)' : '') + ' en el eslabón ' + (i + 1) + (n() > 1 ? ' de la pulsera ' + (k + 1) : '') + '. ' + (faltan() ? verboFalta(falta()) + '.' : 'Paquete completo.'));
      if (!hay) toast('¡Lista! Ya puedes pedir tu paquete por WhatsApp.'); else if (lista && n() > 1) toast('¡Pulsera ' + (k + 1) + ' lista! Ahora la pulsera ' + (E.k + 1) + '.');
    });
    function quitar(k, i) { var u = E.pu[k], h = u.sl[i]; if (!h) return; var p = C.porH[h], ch = charmEn(k, i);
      var fin = function () { if (u.sl[i] !== h) return; u.sl[i] = null; u.meta = i; E.k = k; aviso('Quitaste ' + C.nom(p) + '. El eslabón ' + (i + 1) + ' vuelve a ser liso.'); pintar(); };
      if (G && ch) G.to(ch, MOV ? { scale: 0.5, opacity: 0, duration: A.T.rap, ease: 'power2.in', onComplete: fin } : { opacity: 0, duration: 0.12, ease: 'none', onComplete: fin }); else fin(); }
    /* mover un charm ya puesto a otro eslabón, de la misma pulsera o (Match) de la otra. Si el destino está ocupado, se intercambian.
       Las reglas van por pulsera: NC charms y MAXC colgante. Devuelve true si entró. */
    function mover(k1, i1, k2, i2) {
      var a = E.pu[k1], b = E.pu[k2]; if (!a || !b || k2 >= n() || i2 < 0 || i2 >= NE) return false; var h = a.sl[i1], x = b.sl[i2]; if (!h || (k1 === k2 && i1 === i2)) return false;
      if (k1 !== k2) { var ch = esColg(C.porH[h]) ? 1 : 0, cx = x && esColg(C.porH[x]) ? 1 : 0;
        if (!x && cuenta(k2).n >= NC) { rechazo(k2, 'Esa pulsera ya tiene ' + NC); return false; }
        if (cuenta(k2).col - cx + ch > MAXC) { rechazo(k2, 'Esa pulsera ya tiene su colgante'); return false; }
        if (cuenta(k1).col - ch + cx > MAXC) { rechazo(k1, 'Esa pulsera ya tiene su colgante'); return false; } }
      a.sl[i1] = x || null; b.sl[i2] = h; E.k = k2; pintar(); rebote(k2, i2); if (x) rebote(k1, i1);
      aviso(C.nom(C.porH[h]) + ' ahora está en el eslabón ' + (i2 + 1) + (n() > 1 ? ' de la pulsera ' + (k2 + 1) : '') + (x ? ', y ' + C.nom(C.porH[x]) + ' cambió de lugar' : '') + '.'); return true; }
    function pasar(k, i) { var k2 = 1 - k; if (n() < 2 || !E.pu[k].sl[i]) return false; var d = proximo(k2); if (d < 0) { rechazo(k2, 'Esa pulsera ya tiene ' + NC); return false; }
      var ok = mover(k, i, k2, d); if (ok) toast('Pasó a la pulsera ' + (k2 + 1) + '.'); return ok; }

    /* escritorio: se agarra y se arrastra. Celular: toque largo → «ahora toca dónde va». Botón «Mover un charm». Teclado: flechas. (Igual que «Crea tu pulsera».) */
    var arr = null, tragar = false, lp = null, lpXY = null, noClic = 0;
    var pul = $('#paq-pulseras');
    function boton(k, i) { return $('.paqs[data-k="' + k + '"][data-i="' + i + '"]', arma); }
    function salirMover() { if (!M && !elige) return; M = null; elige = false; $$('.paqs.es-mueve', arma).forEach(function (x) { x.classList.remove('es-mueve'); }); pintarHerr(); }
    function entrarMover(k, i) { M = { k: k, i: i }; elige = false; E.k = k; $$('.paqs.es-mueve', arma).forEach(function (x) { x.classList.remove('es-mueve'); }); var b = boton(k, i); if (b) b.classList.add('es-mueve'); pintarHerr(); vibra(12);
      if (G && MOV && b) G.fromTo(b, { scale: 1.18 }, { scale: 1, duration: A.T.est, ease: A.CLIC, clearProps: 'transform' });
      aviso('Moviendo ' + C.nom(C.porH[E.pu[k].sl[i]]) + '. Toca el eslabón donde lo quieres' + (n() > 1 ? ', o el botón para pasarlo a la otra pulsera.' : '.')); }
    function cercaXY(x, y) { var m = null, dm = 1e9, w = 40; $$('.paqs', arma).forEach(function (s) { if (!s.offsetParent) return; var r = s.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y); w = r.width; if (d < dm) { dm = d; m = s; } }); return dm < Math.max(60, w * 1.25) ? m : null; }
    function marcar(s) { $$('.paqs.es-cerca', arma).forEach(function (x) { if (x !== s) x.classList.remove('es-cerca'); }); if (s) s.classList.add('es-cerca'); }
    pul.addEventListener('pointerdown', function (e) { var s = e.target.closest('.paqs'); if (!s || !s.classList.contains('es-lleno')) return; var k = +s.dataset.k, i = +s.dataset.i;
      if (e.pointerType === 'touch') { lpXY = [e.clientX, e.clientY]; clearTimeout(lp); lp = setTimeout(function () { lp = null; tragar = true; entrarMover(k, i); }, 380); return; }
      if (e.button !== 0) return;
      arr = { k: k, i: i, x: e.clientX, y: e.clientY, on: false, v: null, ch: s.querySelector('.paqs__charm') }; });
    pul.addEventListener('contextmenu', function (e) { if (e.target.closest('.paqs')) e.preventDefault(); });
    addEventListener('pointermove', function (e) {
      if (lp && Math.hypot(e.clientX - lpXY[0], e.clientY - lpXY[1]) > 10) { clearTimeout(lp); lp = null; }
      if (!arr) return;
      if (!arr.on) { if (Math.hypot(e.clientX - arr.x, e.clientY - arr.y) < 7 || !arr.ch) return;
        arr.on = true; salirMover(); var r = arr.ch.getBoundingClientRect(), v = arr.ch.cloneNode(); v.className = 'vuela vuela--mano'; v.removeAttribute('style'); arr.w = arr.ch.offsetWidth; arr.h = arr.ch.offsetHeight; v.style.width = arr.w + 'px'; v.style.height = arr.h + 'px'; document.body.appendChild(v);
        arr.v = v; arr.ch.style.opacity = '0.25'; document.documentElement.classList.add('es-arrastrando');
        if (G) G.set(v, { x: r.left + r.width / 2 - arr.w / 2, y: r.top + r.height / 2 - arr.h / 2, scale: 1.12, rotation: -5 }); }
      var x = e.clientX - arr.w / 2, y = e.clientY - arr.h * 0.35;
      if (G) G.set(arr.v, { x: x, y: y }); else arr.v.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      marcar(cercaXY(e.clientX, e.clientY));
    }, { passive: true });
    function finArrastre(e, cancela) {
      clearTimeout(lp); lp = null; if (!arr) return; var a = arr; arr = null; if (!a.on) return;
      tragar = true; setTimeout(function () { tragar = false; }, 80); noClic = performance.now(); marcar(null); document.documentElement.classList.remove('es-arrastrando');
      var orig = boton(a.k, a.i), r = orig.getBoundingClientRect(), t = cancela ? null : cercaXY(e.clientX, e.clientY), fue = t && t !== orig ? mover(a.k, a.i, +t.dataset.k, +t.dataset.i) : false;
      var quita = function () { if (a.v && a.v.parentNode) a.v.parentNode.removeChild(a.v); };
      if (a.ch) a.ch.style.opacity = '';
      if (fue || !G || !MOV) { quita(); return; }
      var ch = charmEn(a.k, a.i); // no entró: vuelve a su sitio con elástico
      G.to(a.v, { x: r.left + r.width / 2 - a.w / 2, y: r.top + r.height / 2 - a.h / 2, scale: 1, rotation: 0, duration: 0.45, ease: 'elastic.out(1,0.6)', onStart: function () { if (ch) ch.style.opacity = '0'; }, onComplete: function () { quita(); if (ch) ch.style.opacity = ''; } });
    }
    addEventListener('pointerup', function (e) { finArrastre(e, false); }); addEventListener('pointercancel', function (e) { finArrastre(e, true); });
    // Match en celular: deslizar la pulsera de lado pasa a la otra
    var sw = null; pul.addEventListener('touchstart', function (e) { sw = e.touches.length === 1 && n() > 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
    pul.addEventListener('touchend', function (e) { if (!sw || performance.now() - noClic < 350 || tragar) { sw = null; return; } var t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y; sw = null;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6 && matchMedia('(max-width:899px)').matches) { noClic = performance.now(); irA(E.k + (dx < 0 ? 1 : -1)); } }, { passive: true });
    pul.addEventListener('click', function (e) {
      var a = e.target.closest('.paqp__medida a'); if (a) return;
      if (e.target.closest('#paq-mover')) { e.stopPropagation(); if (M || elige) salirMover(); else { elige = true; pintarHerr(); aviso('Toca el charm que quieres mover.'); } return; }
      if (e.target.closest('#paq-pasar')) { e.stopPropagation(); if (M) { var m0 = M; salirMover(); pasar(m0.k, m0.i); } return; }
      var tb = e.target.closest('.paq__tabs .pestana'); if (tb) { irA(+tb.dataset.tab); return; }
      var s = e.target.closest('.paqs'), caja = e.target.closest('.paqp');
      if (s) { if (tragar) { tragar = false; return; } if (performance.now() - noClic < 350) return; var k = +s.dataset.k, i = +s.dataset.i, u = E.pu[k];
        if (M) { var de = M; salirMover(); if (de.k !== k || de.i !== i) mover(de.k, de.i, k, i); return; }
        if (elige) { if (u.sl[i]) entrarMover(k, i); return; }
        if (u.sl[i]) { quitar(k, i); return; }
        if (cuenta(k).n >= NC) { E.k = k; pintar(); toast(n() > 1 ? 'Esa pulsera ya tiene ' + NC + '. Quita un charm o muévelo aquí.' : 'Tu pulsera ya tiene sus ' + NC + ' charms. Mueve uno aquí si quieres.'); return; }
        u.meta = i; E.k = k; pintar(); if (G && MOV) G.fromTo(s, { scale: 0.86 }, { scale: 1, duration: A.T.est, ease: A.CLIC, clearProps: 'transform' }); aviso('Eslabón ' + (i + 1) + ' marcado: ahí va el próximo charm.'); return; }
      if (caja && !e.target.closest('select,label') && +caja.dataset.k !== E.k) { E.k = +caja.dataset.k; pintar(); } });
    document.addEventListener('click', function (e) { if ((M || elige) && !e.target.closest('#paq-pulseras')) salirMover(); });
    pul.addEventListener('keydown', function (e) { var s = e.target.closest && e.target.closest('.paqs'); if (!s) return; var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (!d) return;
      e.preventDefault(); var k = +s.dataset.k, i = +s.dataset.i, t = md(i + d); if (E.pu[k].sl[i]) mover(k, i, k, t); var f = boton(k, t); if (f) f.focus(); });
    pul.addEventListener('pointerover', function (e) { if (e.pointerType !== 'mouse') return; var s = e.target.closest('.paqs'); if (s && !arr) mecer(s.querySelector('.paqs__charm'), 12); });
    pul.addEventListener('change', function (e) {
      var r = e.target.closest('input[data-c="cm"]'); if (r) { var kr = +r.dataset.k, v = +r.value; if (CMS.indexOf(v) < 0) return; E.pu[kr].cm = v; E.k = kr; pintar(); aviso('Muñeca de ' + v + ' cm' + (n() > 1 ? ' para la pulsera ' + (kr + 1) : '') + '.'); return; }
      var s = e.target.closest('select'); if (!s) return; var k = +s.dataset.k; E.pu[k].base = s.value; E.k = k; pintar(); aviso('Base ' + s.value.toLowerCase() + '.'); });
    $('#paq-filtros').addEventListener('click', function (e) { var b = e.target.closest('.paqq'); if (!b || b.dataset.f === E.f) return; E.f = b.dataset.f; E.pag = 1; pintarLista(); $('#paq-grid').scrollLeft = 0; $('#paq-grid').scrollTop = 0; });
    $('#paq-filtros').addEventListener('keydown', function (e) { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; var l = $$('.paqq', $('#paq-filtros')), i = l.indexOf(document.activeElement); if (i < 0) return; e.preventDefault(); var t = l[(i + (e.key === 'ArrowRight' ? 1 : l.length - 1)) % l.length]; t.focus(); t.click(); });
    var bt; $('#paq-busca').addEventListener('input', function (e) { E.busca = e.target.value; E.pag = 1; clearTimeout(bt); bt = setTimeout(function () { pintarLista(); $('#paq-grid').scrollLeft = 0; }, 90); });
    $('#paq-mas').addEventListener('click', function () { var a = $$('.charm', $('#paq-grid')).length; E.pag++; pintarLista(); var nu = $$('.charm', $('#paq-grid'))[a]; if (nu) nu.focus({ preventScroll: true }); });
    function noTodavia(e) { var a = e.currentTarget; if (a.getAttribute('aria-disabled') !== 'true') return; e.preventDefault();
      toast(FL && FL.falta ? FL.falta : 'Completa tu paquete para pedirlo.');
      if (avanzar()) { pintar(); var el = $('.paq__elige', arma); scrollTo({ top: el.getBoundingClientRect().top + scrollY - (innerWidth < 900 ? 70 : 110), behavior: A.REDUCE ? 'auto' : 'smooth' }); } }
    [$('#paq-pedir'), BJ && BJ.tarjeta].forEach(function (b) { if (!b) return; b.addEventListener('click', noTodavia); b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') noTodavia(e); }); }); // incompleto: la tarjeta recibe el mismo trato que WhatsApp
    $('#paq-vaciar').addEventListener('click', function () { salirMover(); for (var k = 0; k < 2; k++) { E.pu[k].sl = vacia().sl; E.pu[k].meta = INI; } E.k = 0; pintar(); aviso('Paquete vacío.'); });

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
      if (M || elige) { e.preventDefault(); salirMover(); return; }
      var r = arma.getBoundingClientRect(); if (arma.contains(document.activeElement) || (r.top < innerHeight && r.bottom > 0)) { e.preventDefault(); minimizar(); } });
    if (G && MOV) { // entrada en vaivén; al terminar se limpia para que mande el CSS (antes quedaban giradas 9° y al 86 %)
      var tj = $$('.paqt', menu); G.set(tj, { rotation: function (i) { return i ? 9 : -9; }, scale: 0.86, opacity: 0, transformOrigin: function (i) { return i ? '90% 0%' : '10% 0%'; } });
      ScrollTrigger.create({ trigger: menu, start: 'top 82%', once: true, onEnter: function () { G.to(tj, { rotation: function (i) { return i ? 1.3 : -1.2; }, scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(2.2)', stagger: 0.14, clearProps: 'transform,opacity,transformOrigin' }); } }); }
    window.LS_paquete = { cuenta: cuenta, irA: irA, minimizar: minimizar, estado: E, reglas: { eslabones: NE, lisos: LISOS, charms: NC, maxColgantes: MAXC, muneca: CM, munecas: CMS }, mensaje: mensaje, textoTarjeta: textoTarjeta, abrir: abrir, mover: mover, pasar: pasar, orden: INTER, enOrden: enOrden, frente: FRENTE, inicio: INI };
  });
})();
