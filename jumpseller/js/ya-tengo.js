/* ================= "YA TENGO MI PULSERA" · escena (v3.1; v3.3: queda solo la propuesta A) =================
   "Silueta punteada": la pulsera se dibuja solo con líneas de corte (rayita, hueco, rayita); los huecos laten y cada charm
   que llega convierte su silueta en el charm real con el clic.
   Lo que ya no entra cae con física en la BOLSITA: se infla, rebota y muestra "× N"; al tocarla se abre la lista.
   Movimiento reducido: todo aparece en su sitio, sin latidos ni caídas.
   Las propuestas B (tendedero) y C (bandeja) se guardaron en versiones/ya-tengo-propuestas-bc/. */
(function () {
  'use strict';
  window.LS_registrar(function (A) {
    var $ = A.$, $$ = A.$$, G = A.G, MOV = A.MOV, P = window.LS_pulsera, su = $('#sueltos'), lista = $('#su-lista');
    if (!P || !su || !lista || !G) return;
    var C = P.catalogo, E = P.estado;
    var NS = 'http://www.w3.org/2000/svg';
    function el(tag, cls, padre) { var e = document.createElement(tag); if (cls) e.className = cls; if (padre) padre.appendChild(e); return e; }

    /* ---------- estructura ---------- */
    var ya = el('div', 'ya'), esc = el('div', 'ya__escena', ya); // v3.5: solo los extremos de las cadenas son enfocables; lo demás es decorado (aria-hidden por lugar)
    su.insertBefore(ya, lista);
    var bolsa = el('button', 'ya__bolsa', ya); bolsa.type = 'button'; bolsa.id = 'ya-bolsa'; bolsa.setAttribute('aria-expanded', 'false'); bolsa.setAttribute('aria-controls', 'ya-hoja');
    bolsa.innerHTML = '<span class="ya__asoma" aria-hidden="true"></span><span class="ya__saco" aria-hidden="true"><svg viewBox="0 0 120 140">' +
      '<ellipse cx="60" cy="134" rx="40" ry="5" fill="rgba(74,14,40,.18)"/>' +
      '<path class="ya__cuerpo" d="M42 44C20 56 8 80 10 100c2 24 24 34 50 34s48-10 50-34c2-20-10-44-32-56z"/>' +
      '<path d="M42 44C20 56 8 80 10 100c2 24 24 34 50 34s48-10 50-34c2-20-10-44-32-56z" transform="translate(60 94) scale(.84) translate(-60 -94)" fill="none" stroke="#C8136F" stroke-width="1.7" stroke-dasharray="5 4" stroke-linecap="round"/>' +
      '<ellipse cx="29" cy="94" rx="5.5" ry="15" fill="#fff" opacity=".4" transform="rotate(12 29 94)"/>' +
      '<rect x="42" y="76" width="36" height="34" rx="7" fill="#F6F1EC" stroke="#3D0A24" stroke-width="2.2"/><rect x="46" y="80" width="28" height="26" rx="4" fill="none" stroke="#3D0A24" stroke-width="1" opacity=".35"/>' +
      '<path d="M60 101c-8-6-11-10-10-13 1-3.5 6-4 10 .5 4-4.5 9-4 10-.5 1 3-2 7-10 13z" fill="#C8136F"/>' +
      '<g class="ya__cuello"><path d="M46 44c-4-10-10-22-4-30 6 6 11 2 18-4 7 6 12 10 18 4 6 8 0 20-4 30z" fill="#EFC6D0" stroke="#3D0A24" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M52 40c-2-8-3-16-1-22M68 40c2-8 3-16 1-22" fill="none" stroke="#3D0A24" stroke-width="1.5" opacity=".45" stroke-linecap="round"/></g>' +
      '<rect x="40" y="40" width="40" height="8" rx="4" fill="#C8136F" stroke="#3D0A24" stroke-width="2"/>' +
      '<path d="M60 44c-10-10-20-6-14 2 4 4 10 0 14-2zM60 44c10-10 20-6 14 2-4 4-10 0-14-2z" fill="#C8136F" stroke="#3D0A24" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M58 46l-6 12M62 46l6 12" stroke="#C8136F" stroke-width="3" stroke-linecap="round"/></svg></span>' +
      '<span class="ya__tag mano" aria-hidden="true">× 0</span>';
    var saco = bolsa.querySelector('.ya__saco'), cuello = bolsa.querySelector('.ya__cuello'), tag = bolsa.querySelector('.ya__tag'), asoma = bolsa.querySelector('.ya__asoma');
    var hoja = el('div', 'ya__hoja', document.body); hoja.id = 'ya-hoja'; hoja.setAttribute('role', 'region'); hoja.setAttribute('aria-label', 'Tu bolsita de charms'); hoja.hidden = true;
    hoja.innerHTML = '<div class="ya__hojacab"><p><span class="mano">tu bolsita</span> <b id="ya-hcuenta"></b></p><button type="button" class="esl esl--chip" id="ya-cerrar">Listo</button></div><p class="ya__hojaay">Toca un charm para quitar uno.</p>';
    hoja.appendChild(lista);

    /* ---------- estado de la escena ---------- */
    var L = null, prev = [], vuelos = 0, tragar = false, mueve = null;
    function unidades() { var u = []; E.su.forEach(function (x) { for (var k = 0; k < x.c; k++) u.push(x.h); }); return u; }
    function reparto() { E.yaK = L ? L.slots.length : 18; return P.repartoSu(E.yaK); }
    function src(h) { var p = C.porH[h]; return p ? C.img(p.i) : ''; }

    function armar(fuerza) {
      if (su.hidden || !ya.offsetParent) return;
      var w = esc.clientWidth, h = esc.clientHeight; if (!w || !h) return;
      if (!fuerza && L && L.w === w && L.h === h) return;
      esc.innerHTML = ''; ya.className = 'ya ya--a'; prev = [];
      L = { w: w, h: h, slots: [] };
      armarA(w, h, h < 200); E.yaK = L.slots.length;
      // la bolsita
      bolsa.style.width = L.bw + 'px'; bolsa.style.left = (L.bx - L.bw / 2) + 'px'; bolsa.style.top = (L.by - L.bw * 1.17 / 2) + 'px';
      sync(null, null, true);
      if (window.LS_yaNota) window.LS_yaNota(L);
    }
    function slot(x, y, r, s, extra) {
      var e = el('div', 'ya__s', esc); e.style.width = e.style.height = s + 'px'; e.style.margin = (-s / 2) + 'px 0 0 ' + (-s / 2) + 'px'; e.setAttribute('aria-hidden', 'true');
      if (extra) e.appendChild(extra);
      var f = el('span', 'ya__f', e), im = el('img', '', f); im.alt = ''; im.draggable = false; im.decoding = 'async';
      G.set(e, { x: x, y: y, rotation: r || 0 });
      var o = { el: e, f: f, img: im, x: x, y: y, r: r || 0, s: s, h: null }; L.slots.push(o);
      e.addEventListener('click', function () { if (tragar) { tragar = false; return; } if (mueve) { var m = mueve; salir(); var b = L.slots.indexOf(o); if (b !== m.de) P.moverExtremoSu(m.h, m.j, m.de, b); return; } if (o.h) quitar(o); });
      return o;
    }
    function quitar(o) { var h = o.h; if (MOV) G.to(o.f, { scale: 0, rotation: 25, duration: 0.18, ease: 'power2.in', onComplete: function () { G.set(o.f, { scale: 1, rotation: 0 }); P.quitarSuelto(h); } }); else P.quitarSuelto(h); }

    /* silueta punteada (eslabón de doble marco dibujado con línea de corte) */
    function silueta(s) {
      var v = document.createElementNS(NS, 'svg'); v.setAttribute('class', 'ya__sil'); v.setAttribute('viewBox', '0 0 40 40');
      v.innerHTML = '<rect x="1.5" y="1.5" width="37" height="37" rx="8" pathLength="100"/><rect class="in" x="6.5" y="6.5" width="27" height="27" rx="4.5" pathLength="100"/>'; return v; }
    function armarA(w, h, chico) {
      var K = 18, pad = chico ? 0.6 : 0.62, s0 = Math.min(h * 0.24, w * 0.11), rx = w / 2 - s0 * pad, ry = h / 2 - s0 * pad;
      var pts = [], tot = 0, N = 360, px = rx, py = 0; for (var i = 1; i <= N; i++) { var t = i / N * Math.PI * 2, x = rx * Math.cos(t), y = ry * Math.sin(t); tot += Math.hypot(x - px, y - py); pts.push([x, y, tot, t]); px = x; py = y; }
      var s = Math.min(s0, tot / K * 0.86), j = 0;
      for (var k = 0; k < K; k++) { var meta = (tot * (k / K + 0.75)) % tot; j = 0; while (j < pts.length - 1 && pts[j][2] < meta) j++;
        var a = pts[j][3], rot = Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 180 / Math.PI; if (rot > 90) rot -= 180; if (rot < -90) rot += 180;
        var o = slot(w / 2 + pts[j][0], h / 2 + pts[j][1], rot, s, silueta(s)); o.el.style.setProperty('--i', k); }
      // ordenar en sentido horario desde arriba
      L.slots.sort(function (p, q2) { var ap = Math.atan2(p.y - h / 2, p.x - w / 2), aq = Math.atan2(q2.y - h / 2, q2.x - w / 2); ap = (ap + Math.PI * 2.5) % (Math.PI * 2); aq = (aq + Math.PI * 2.5) % (Math.PI * 2); return ap - aq; });
      L.slots.forEach(function (o, k) { o.el.style.setProperty('--i', k); });
      L.bw = Math.min((ry - s / 2) * 2 * 0.62, (rx - s / 2) * 0.62, chico ? 62 : 112); L.bx = w / 2 - L.bw * 0.18; L.by = h / 2 + L.bw * 0.05;
    }

    /* ---------- la bolsita ---------- */
    function pintarBolsa(u, K, sube, fuera) {
      var over = fuera !== undefined ? fuera : Math.max(0, u.length - K), sc = 1 + Math.min(0.22, Math.log1p(over) * 0.05);
      tag.textContent = '× ' + u.length; tag.hidden = !u.length;
      bolsa.classList.toggle('es-llena', over > 0); bolsa.classList.toggle('es-vacia', !u.length);
      bolsa.setAttribute('aria-label', 'Tu bolsita: ' + u.length + (u.length === 1 ? ' charm' : ' charms') + (over ? ', ' + over + ' guardados aquí' : '') + '. Ver y editar la lista');
      var ult = (fuera !== undefined ? reparto().bolsa.map(function (x) { return x.h; }) : u.slice(K)).slice(-3); asoma.innerHTML = ult.map(function (h, i) { return '<img src="' + src(h) + '" alt="" style="--k:' + i + '">'; }).join('');
      if (MOV) G.to(saco, { scale: sc, duration: sube ? 0.5 : 0.3, ease: sube ? 'elastic.out(1,0.45)' : 'power2.out', overwrite: 'auto' }); else G.set(saco, { scale: sc });
      var hc = $('#ya-hcuenta'); if (hc) hc.textContent = u.length + (u.length === 1 ? ' charm' : ' charms') + ' · ' + ($('#su-total') ? $('#su-total').textContent : '');
    }
    function apachurrar() { if (!MOV) return; G.timeline({ overwrite: true }).to(bolsa, { scaleX: 1.16, scaleY: 0.84, rotation: G.utils.random(-5, 5), duration: 0.09, ease: 'power2.out', transformOrigin: '50% 95%' })
      .to(bolsa, { scaleX: 1, scaleY: 1, rotation: 0, duration: 0.7, ease: 'elastic.out(1.1,0.32)' });
      G.fromTo(tag, { rotation: -22 }, { rotation: -6, duration: 1.1, ease: 'elastic.out(1,0.25)' }); }
    // caída con física (tiro parabólico con gravedad) hasta la boca de la bolsa; al entrar, la bolsa se apachurra
    function caer(h, desde, alFinal, destino) {
      if (!MOV || vuelos > 7) { if (alFinal) alFinal(); return; }
      var r0 = desde && desde.getBoundingClientRect ? desde.getBoundingClientRect() : null, re = esc.getBoundingClientRect(), b = bolsa.getBoundingClientRect(), rd = destino ? destino.el.getBoundingClientRect() : null;
      if (r0 && !r0.width) r0 = null;
      var tam = rd ? Math.max(rd.width, destino.s) : Math.max(26, b.width * 0.42);
      var x1 = rd ? rd.left + rd.width / 2 : b.left + b.width / 2, y1 = rd ? rd.top + rd.height / 2 : b.top + b.height * 0.12;
      var x0 = r0 ? r0.left + r0.width / 2 : x1 + G.utils.random(-40, 40), y0 = r0 ? r0.top + r0.height / 2 : re.top - tam;
      var T = r0 ? 0.5 : 0.42, g = 2600, vx = (x1 - x0) / T, vy = (y1 - y0 - 0.5 * g * T * T) / T, spin = G.utils.random(-360, 360);
      var v = el('img', 'ya__vuela', document.body); v.src = src(h); v.alt = ''; v.style.width = v.style.height = tam + 'px'; vuelos++;
      var t0 = performance.now(), cuadro = function (t) { var s = Math.min(T, (t - t0) / 1000);
        v.style.transform = 'translate(' + (x0 + vx * s - tam / 2) + 'px,' + (y0 + vy * s + 0.5 * g * s * s - tam / 2) + 'px) rotate(' + spin * s + 'deg) scale(' + (destino ? 1 : 1 - 0.35 * s / T) + ')';
        if (s < T) requestAnimationFrame(cuadro); else { v.remove(); vuelos--; if (alFinal) alFinal(); } };
      requestAnimationFrame(cuadro);
    }

    /* ---------- sincronizar con el pedido ---------- */
    function sync(nuevo, desde, inst) {
      if (!L) return;
      var u = unidades(), K = L.slots.length, rp = reparto(), crece = !inst && !!nuevo && u.length === prev.length + 1;
      var nu = crece ? rp.un.filter(function (x) { return x.h === nuevo; }).pop() : null, pos = nu ? (nu.i >= 0 ? nu.i : K) : -1;
      L.slots.forEach(function (o, i) { var x = rp.sl[i], h = x ? x.h : null, dob = !!x && x.w === 2; o.el.classList.toggle('es-lleno', !!h); o.u = x; o.rol = dob ? (x.i === i ? 'cab' : 'cola') : '';
        o.el.classList.toggle('es-extremo', dob); o.el.classList.toggle('es-cadena', dob && P.catalogo.esCadena(h));
        var hs = dob ? null : h; if (hs !== o.hs) { o.hs = hs; if (hs) o.img.src = src(hs); else o.img.removeAttribute('src'); } o.h = h;
        if (dob && P.catalogo.esCadena(h)) { o.el.removeAttribute('aria-hidden'); o.el.setAttribute('role', 'button'); o.el.tabIndex = 0; o.el.setAttribute('aria-label', C.nom(C.porH[h]) + ', extremo en el eslabón ' + (i + 1) + '. Las flechas lo mueven (el otro extremo queda al lado o con 1 en medio); Enter lo quita'); }
        else { o.el.setAttribute('aria-hidden', 'true'); o.el.removeAttribute('role'); o.el.removeAttribute('tabindex'); o.el.removeAttribute('aria-label'); }
        var llegando = crece && MOV && (i === pos || (nu && i === nu.t)); o.img.style.opacity = llegando ? '0' : ''; o.el.classList.toggle('es-llegando', llegando); });
      dobles(rp, crece && MOV ? nu : null);
      pintarBolsa(u, K, false, rp.bolsa.length);
      if (crece && pos < K) { var o = L.slots[pos];
        if (!MOV || !desde) llega(o); else caer(nuevo, desde, function () { llega(o); }, o);
        if (u.length > K) setTimeout(apachurrar, 380); }   // el último de la pulsera pasó a la bolsita
      else if (crece) caer(nuevo, desde, function () { apachurrar(); pintarBolsa(unidades(), L.slots.length, true, reparto().bolsa.length); }, null);
      prev = u;
    }
    function llega(o) {
      if (!o || !o.h) return; o.img.style.opacity = ''; if (o.u && o.u.t >= 0 && L.slots[o.u.t]) L.slots[o.u.t].img.style.opacity = '';
      var dd = esc.querySelector('.ya__dob.es-llegando'); if (dd) { dd.classList.remove('es-llegando'); if (MOV) G.fromTo(dd, { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2.2)' }); else dd.style.opacity = ''; }
      if (!MOV) { o.el.classList.remove('es-llegando'); A.fundir(o.f); return; }
      var sl = o.el.querySelector('.ya__sil'); if (sl) G.fromTo(sl, { scale: 1, opacity: 1 }, { scale: 1.35, opacity: 0, duration: 0.3, ease: 'power2.out', onComplete: function () { o.el.classList.remove('es-llegando'); G.set(sl, { clearProps: 'all' }); } }); else o.el.classList.remove('es-llegando');
      G.fromTo(o.f, { scale: 1.45, rotation: -14 }, { scale: 1, rotation: 0, duration: 0.45, ease: 'back.out(2.4)' }); chispa(o);
    }
    /* v3.5 · los dobles: una pieza que va de un extremo al otro. Las cadenas se estiran (js de main: armarCadena) si hay 1 eslabón en medio */
    var capaC = null; function capa() { if (!capaC || !capaC.isConnected) { capaC = el('div', 'ya__cadenas', esc); capaC.setAttribute('aria-hidden', 'true'); } return capaC; }
    function dobles(rp, nuevo) {
      $$('.ya__dob', esc).forEach(function (d) { d.remove(); }); var ids = [];
      rp.un.forEach(function (u) { if (u.w !== 2 || u.i < 0) return; var a = L.slots[u.i], b = L.slots[u.t]; if (!a || !b) return;
        var p = C.porH[u.h], cad = C.esCadena(u.h), dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy), ang = Math.atan2(dy, dx) * 180 / Math.PI;
        var paso = Math.hypot(L.slots[1].x - L.slots[0].x, L.slots[1].y - L.slots[0].y) || a.s, d = el('span', 'ya__dob' + (cad ? ' ya__dob--cadena' : '') + (C.hay(p) ? '' : ' es-agotado'), esc); d.setAttribute('aria-hidden', 'true');
        if (nuevo && nuevo === u) { d.classList.add('es-llegando'); d.style.opacity = '0'; }
        var kc = cad && window.LS_cadena ? LS_cadena.kit(p.i) : null;
        if (kc) { // v3.6: una placa en cada lugar (gira con él) y la cadena cuelga hacia abajo entre las dos argollas
          d.classList.add('ya__dob--placas'); var inv = a.x > b.x + 0.5, an = [a, b].map(function (o, k) { var w = el('span', 'ya__placa', d); w.style.left = o.x + 'px'; w.style.top = o.y + 'px'; w.style.transform = 'rotate(' + (o.r || 0) + 'deg)'; return LS_cadena.placa(el('span', '', w), kc, (k === 0) === inv ? 1 : 0, o.s); });
          ids.push(u.h + '@' + u.i + '-' + u.t); LS_cadena.colgar(capa(), u.h + '@' + u.i + '-' + u.t, { kit: kc, izq: inv ? an[1] : an[0], der: inv ? an[0] : an[1], s: a.s, fondo: Math.max(a.s * 1.2, 30), agotado: !C.hay(p), empuje: nuevo === u });
        } else { var w = dist + a.s, hh = a.s * 0.9, im = el('img', '', d); im.src = C.img(p.i); im.alt = ''; im.draggable = false; d.style.width = w + 'px'; d.style.height = hh + 'px'; // v3.6: justo 2 lugares de ancho y 1 de alto
          G.set(d, { left: (a.x + b.x) / 2 - w / 2, top: (a.y + b.y) / 2 - hh / 2, rotation: ang > 90 ? ang - 180 : ang < -90 ? ang + 180 : ang, transformOrigin: '50% 50%' }); }
      });
      if (window.LS_cadena && (ids.length || capaC)) LS_cadena.limpiar(capa(), ids);
    }
    function validos(lista) { L.slots.forEach(function (o, k) { o.el.classList.toggle('es-valido', lista.indexOf(k) >= 0); }); }
    function salir() { mueve = null; validos([]); L && L.slots.forEach(function (o) { o.el.classList.remove('es-mueve'); }); }
    function empezar(k) { var o = L.slots[k]; if (!o || !o.u || o.u.w !== 2 || !C.esCadena(o.h)) return false; mueve = { h: o.h, j: o.u.j, de: k }; validos(P.validosExtremoSu(o.h, o.u.j, k)); o.el.classList.add('es-mueve');
      if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} } P.aviso('Moviendo un extremo de ' + C.nom(C.porH[o.h]) + '. Toca un eslabón marcado.'); return true; }
    // mouse: se arrastra · dedo: toque largo y luego toca dónde va · teclado: flechas
    var arr = null, lp = null, lpXY = null;
    esc.addEventListener('pointerdown', function (e) { var s0 = e.target.closest('.ya__s'); if (!s0 || !L) return; var k = L.slots.map(function (o) { return o.el; }).indexOf(s0), o = L.slots[k]; if (!o || !o.u || o.u.w !== 2 || !C.esCadena(o.h)) return;
      if (e.pointerType === 'touch') { lpXY = [e.clientX, e.clientY]; clearTimeout(lp); lp = setTimeout(function () { lp = null; tragar = true; empezar(k); }, 380); return; }
      if (e.button !== 0) return; arr = { k: k, x: e.clientX, y: e.clientY, on: false }; });
    addEventListener('pointermove', function (e) { if (lp && Math.hypot(e.clientX - lpXY[0], e.clientY - lpXY[1]) > 10) { clearTimeout(lp); lp = null; }
      if (!arr) return; if (!arr.on) { if (Math.hypot(e.clientX - arr.x, e.clientY - arr.y) < 7) return; arr.on = true; empezar(arr.k);
        var o = L.slots[arr.k], r = o.el.getBoundingClientRect(); arr.v = el('span', 'vuela vuela--mano ya__mano', document.body); arr.v.style.width = arr.v.style.height = r.width + 'px'; G.set(arr.v, { x: r.left, y: r.top, scale: 1.15, rotation: -6 }); arr.w = r.width; }
      G.set(arr.v, { x: e.clientX - arr.w / 2, y: e.clientY - arr.w / 2 });
      var c = cerca(e.clientX, e.clientY); L.slots.forEach(function (o, k) { o.el.classList.toggle('es-cerca', k === c); }); }, { passive: true });
    function cerca(x, y) { var m = -1, dm = 1e9; L.slots.forEach(function (o, k) { var r = o.el.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y); if (d < dm) { dm = d; m = k; } }); return dm < Math.max(44, L.slots[0].s * 1.1) ? m : -1; }
    function fin(e, cancela) { clearTimeout(lp); lp = null; if (!arr) return; var a = arr; arr = null; if (!a.on) return; tragar = true; setTimeout(function () { tragar = false; }, 80);
      L.slots.forEach(function (o) { o.el.classList.remove('es-cerca'); }); var m = mueve, j = cancela ? -1 : cerca(e.clientX, e.clientY); salir();
      var fue = j >= 0 && j !== a.k && m ? P.moverExtremoSu(m.h, m.j, m.de, j) : false;
      if (fue !== false || !MOV) { a.v.remove(); return; }
      var r = L.slots[a.k].el.getBoundingClientRect(); G.to(a.v, { x: r.left, y: r.top, scale: 1, rotation: 0, duration: 0.45, ease: 'elastic.out(1,0.6)', onComplete: function () { a.v.remove(); } }); }
    addEventListener('pointerup', function (e) { fin(e, false); }); addEventListener('pointercancel', function (e) { fin(e, true); });
    document.addEventListener('click', function (e) { if (mueve && !e.target.closest('.ya__escena')) salir(); });
    esc.addEventListener('keydown', function (e) { var s0 = e.target.closest('.ya__s'); if (!s0 || !L) return; var k = L.slots.map(function (o) { return o.el; }).indexOf(s0), o = L.slots[k];
      if (e.key === 'Escape') { salir(); return; } if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (o.h) quitar(o); return; }
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (!d || !o.u || o.u.w !== 2) return; e.preventDefault();
      var K = L.slots.length, otro = k === o.u.i ? o.u.t : o.u.i, b = (k + d + K) % K; if (b === otro) b = (k + 2 * d + K) % K;
      var fue = P.moverExtremoSu(o.h, o.u.j, k, b); if (fue !== false && L.slots[fue]) L.slots[fue].el.focus({ preventScroll: true }); });
    function chispa(o) { var c = el('i', 'ya__chispa', esc); c.style.width = c.style.height = o.s * 1.2 + 'px'; G.set(c, { x: o.x - o.s * 0.6, y: o.y - o.s * 0.6, rotation: o.r });
      G.fromTo(c, { scale: 0.6, opacity: 1 }, { scale: 1.5, opacity: 0, duration: 0.35, ease: 'power2.out', onComplete: function () { c.remove(); } }); }

    /* ---------- abrir y cerrar la bolsita ---------- */
    var abierta = false;
    function abrir() { if (abierta) return; abierta = true; hoja.hidden = false; bolsa.setAttribute('aria-expanded', 'true'); pintarBolsa(unidades(), L ? L.slots.length : 18);
      if (MOV) { var b = bolsa.getBoundingClientRect(), r = hoja.getBoundingClientRect(), cx = b.left + b.width / 2 - r.left, cy = b.top + b.height / 3 - r.top;
        G.fromTo(hoja, { clipPath: 'circle(0px at ' + cx + 'px ' + cy + 'px)' }, { clipPath: 'circle(' + Math.hypot(r.width, r.height) * 1.1 + 'px at ' + cx + 'px ' + cy + 'px)', duration: 0.5, ease: 'power3.out', clearProps: 'clipPath' });
        G.fromTo(cuello, { scaleX: 1 }, { scaleX: 1.25, duration: 0.4, ease: 'back.out(3)', transformOrigin: '50% 100%' }); }
      var f = lista.querySelector('.suelto') || $('#ya-cerrar'); if (f) f.focus({ preventScroll: true }); }
    function cerrar(volver) { if (!abierta) return; abierta = false; bolsa.setAttribute('aria-expanded', 'false');
      var fin = function () { hoja.hidden = true; if (volver) bolsa.focus({ preventScroll: true }); };
      if (MOV) { G.to(cuello, { scaleX: 1, duration: 0.5, ease: 'elastic.out(1,0.4)' }); G.to(hoja, { opacity: 0, scale: 0.96, duration: 0.18, ease: 'power2.in', onComplete: function () { G.set(hoja, { clearProps: 'opacity,scale,transform' }); fin(); } }); } else fin(); }
    bolsa.addEventListener('click', function () { abierta ? cerrar(false) : abrir(); });
    $('#ya-cerrar', hoja).addEventListener('click', function () { cerrar(true); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && abierta) cerrar(true); });
    document.addEventListener('pointerdown', function (e) { if (abierta && !hoja.contains(e.target) && !bolsa.contains(e.target)) cerrar(false); });

    /* ---------- enganche con el configurador ---------- */
    window.LS_yaSync = function (nuevo, desde) { if (su.hidden) { if (abierta) cerrar(false); return; } if (!L || L.w !== esc.clientWidth || L.h !== esc.clientHeight) armar(true); else sync(nuevo, desde); };
    var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (!su.hidden) armar(); }, 160); });
    new MutationObserver(function () { if (su.hidden) { if (abierta) cerrar(false); } else requestAnimationFrame(function () { armar(); }); }).observe(su, { attributes: true, attributeFilter: ['hidden'] });
    if (!su.hidden) armar(true);
    window.LS_ya = { variante: function () { return 'a'; }, armar: armar, abrir: abrir, cerrar: cerrar, escena: function () { return L; }, empezar: empezar };
  });
})();
