/* Love Stories v2 · hero de charms flotando, historias en scroll, clips y tienda.
   Se engancha a la v1 con window.LS_registrar. El WebGL se carga aparte y nunca bloquea la página. */
(function () {
  'use strict';
  if (!window.LS_registrar) return;
  /* aviso visible y breve (p. ej. al bajar la talla con la pulsera llena) */
  var toastT;
  window.LS_toast = function (txt) {
    var t = document.getElementById('toast'); if (!t) { t = document.createElement('p'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = txt; t.classList.add('es-visible'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('es-visible'); }, 4200);
  };
  window.LS_registrar(function (A) {
    var $ = A.$, $$ = A.$$, G = A.G, MOV = A.MOV, soles = A.soles;
    var ANCHO = matchMedia('(min-width:900px)');

    /* ================= 1 · HERO ================= */
    (function () {
      var hero = $('.hero--v2'), flot = $('#flot'); if (!hero || !flot) return;
      var ficha = $('#ficha'), elegido = null, vivo = null;

      function evitar() { // el bloque de texto, para que los charms le dejen aire
        var b = flot.getBoundingClientRect(), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        $$('.hero__h1,.hero__apoyo,.hero__acc,.hero--v2 .hero__texto .rot', hero).forEach(function (el) {
          var r = el.getBoundingClientRect(); if (!r.width) return;
          x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom);
        });
        if (x1 < x0) return null;
        return { x: x0 - b.left - 6, y: y0 - b.top - 6, w: x1 - x0 + 12, h: y1 - y0 + 12, techo: 70, suelo: 44, pliegue: CORTA() && window.innerWidth >= 360 ? window.innerHeight - b.top - (window.scrollY || 0) : 0 };
      }
      function aro(W, H) { // dónde se cierra la pulsera al bajar
        if (ANCHO.matches) return { cx: W * 0.73, cy: H * 0.56, rx: Math.min(W * 0.21, 360), ry: Math.min(H * 0.34, 310) };
        // celular: el aro se cierra dentro de la pantalla visible (el hero puede ser más alto que la pantalla)
        var Hv = Math.min(H, window.innerHeight), ry = Math.min(104, Hv * 0.15), cy = Math.round(Hv * 0.57);
        hero.style.setProperty('--frase-y', Math.round(cy - ry - 92) + 'px');
        return { cx: W / 2, cy: cy, rx: W * 0.4, ry: ry };
      }

      /* ---- ficha: nombre y precio del catálogo, y al configurador ---- */
      function cerrar() { if (ficha.hidden) return; elegido = null; if (MOV) G.to(ficha, { opacity: 0, scale: 0.94, duration: 0.12, ease: 'power2.in', onComplete: function () { ficha.hidden = true; } }); else ficha.hidden = true; }
      function abrir(c, pos) {
        if (!c) { cerrar(); return; }
        elegido = c;
        $('#ficha-p').textContent = '[ ' + soles(c.p) + ' ]';
        $('#ficha-n').textContent = (window.LS_nombre ? window.LS_nombre(c.n) : c.n);
        var cat = window.LS_pulsera && window.LS_pulsera.catalogo, prod = cat && cat.porH[c.ph], agot = !!cat && (!prod || !cat.hay(prod));
        $('#ficha-g').textContent = agot ? '(out of stock) Se agotó por ahora. Escríbenos y te avisamos cuando vuelva.' : c.col ? 'Colgante. Va en un eslabón de tu pulsera.' : 'Charm. Ocupa un eslabón de tu pulsera.';
        $('#ficha-b').hidden = agot; $('#ficha-b').textContent = window.LS_pulsera && window.LS_pulsera.estado.modo === 'charms' ? 'Sumarlo a mis charms' : 'Ponerlo en mi pulsera'; $('#ficha-v').hidden = true;
        ficha.hidden = false;
        var W = hero.clientWidth, H = hero.clientHeight, fw = ficha.offsetWidth, fh = ficha.offsetHeight;
        var sep = pos.t * 0.75 + 14, x = pos.x + sep; if (x + fw > W - 10) x = pos.x - sep - fw;
        x = Math.max(10, Math.min(W - fw - 10, x));
        var nav = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 4.25) * 16 + 8;
        var tope = hero.getBoundingClientRect().top, visto = Math.min(H, window.innerHeight - tope); // lo que de verdad se ve del hero
        var y = pos.y - fh * 0.4;
        if (!ANCHO.matches) { x = Math.max(10, (W - fw) / 2); y = pos.y - pos.t * 0.62 - fh - 8; if (y < nav - tope) y = pos.y + pos.t * 0.62 + 8; }
        y = Math.max(nav - tope, Math.min(visto - fh - 14, y));
        ficha.style.left = x + 'px'; ficha.style.top = y + 'px';
        if (MOV) G.fromTo(ficha, { opacity: 0, scale: 0.86, rotation: -3 }, { opacity: 1, scale: 1, rotation: 0, duration: A.T.est, ease: A.CLIC, overwrite: true });
        else G && G.set(ficha, { opacity: 1, scale: 1 });
      }
      $('#ficha-x').addEventListener('click', cerrar);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
      $('#ficha-b').addEventListener('click', function () {
        var P = window.LS_pulsera, c = elegido; if (!P || !c) return;
        var r = P.agregar(c.ph);
        $('#ficha-g').textContent = r.msg;
        $('#ficha-b').hidden = true; $('#ficha-v').hidden = false; $('#ficha-v').textContent = P.estado.modo === 'charms' ? 'Ver mis charms' : 'Ver mi pulsera'; if (r.ok) $('#ficha-v').focus({ preventScroll: true });
      });
      $('#ficha-v').addEventListener('click', cerrar);

      /* ---- carga: WebGL solo en escritorio; en celular, con movimiento reducido o sin WebGL, la versión liviana (sin three.js) ---- */
      // el atlas justo para la pantalla: en pantallas de densidad 1 hasta 1600 px el de 192 ya da la misma nitidez (cada charm se dibuja a ≤ 160 px)
      function atlasEsc() { var px = flot.clientWidth * Math.min(window.devicePixelRatio || 1, 2); return 'assets/charms/atlas-' + (px > 3000 ? '512' : px > 1600 ? '384' : '192'); }
      // AVIF pesa la mitad; si el navegador no lo abre, WebP
      function mejor(base) { return new Promise(function (ok) { var im = new Image(); im.onload = function () { ok(base + '.avif'); }; im.onerror = function () { ok(base + '.webp'); }; im.src = base + '.avif'; }); }
      function liviana(datos, quieto, seQueda) {
        var chico = !ANCHO.matches, m = datos.movil;
        return Promise.all([import('./js/charms-dom.min.js'), mejor('assets/charms/atlas-' + (chico ? 'movil' : '192'))]).then(function (r) {
          var mod = r[0];
          if (vivo) { try { vivo.destruir(); } catch (e) {} }
          var lista = chico ? m.indices.map(function (i) { return datos.charms[i]; }) : datos.charms;
          var d = vivo = mod.crear(flot, { lista: lista, quieto: quieto, zona: hero, evitar: evitar, aro: aro, alElegir: abrir, precio: soles, nombre: window.LS_nombre,
            atlas: r[1], cols: chico ? m.cols : datos.cols, filas: chico ? m.filas : datos.filas,
            indice: function (c) { return chico ? lista.indexOf(c) : datos.charms.indexOf(c); } });
          window.LS_flot = vivo; flot.classList.toggle('es-quieto', !!quieto);
          // en escritorio entra con un atlas chico (aparece al toque); si esta versión es la que se queda, sube al nítido
          if (!chico && (quieto || seQueda)) d.listo.then(function () { return mejor(atlasEsc()); }).then(function (u) { if (vivo === d) d.atlas(u); });
          return vivo;
        });
      }
      var st = null;
      function alBajar() { // de sueltos a pulsera cerrada: el hero se queda fijo hasta que el aro cierra a la vista
        if (st) return;
        st = ScrollTrigger.create({ trigger: hero, start: 'top top', end: function () { return '+=' + Math.round(innerHeight * 0.7); }, refreshPriority: 2, pin: true, pinSpacing: true, anticipatePin: 1, scrub: true,
          onUpdate: function (s) { var p = Math.min(1, s.progress / 0.72); vivo && vivo.orden(p * 1.1); hero.style.setProperty('--orden', p.toFixed(3)); if (s.progress > 0.3) cerrar(); } });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { vivo && vivo.medir(); });
      }
      /* escritorio: primero la versión liviana (aparece apenas llega el atlas) y, cuando el navegador está libre, pasa a WebGL sin salto */
      function aWebGL(datos) {
        var sube = function () { if (vivo && vivo.atlas) mejor(atlasEsc()).then(function (u) { vivo && vivo.atlas && vivo.atlas(u); }); };
        Promise.all([import('./js/charms-flotantes.min.js'), mejor(atlasEsc())]).then(function (r) {
          var mod = r[0];
          if (!mod.hayWebGL() || !ANCHO.matches) { sube(); return; }
          var dom = vivo, gl;
          try { gl = mod.crear(flot, { atlas: r[1], datos: datos, liviano: false, zona: hero, evitar: evitar, aro: aro, alElegir: abrir, desde: dom && dom.posiciones ? dom.posiciones() : null,
            alFallar: function () { try { gl.destruir(); } catch (e) {} liviana(datos, false, true); } }); } catch (e) { console.error(e); sube(); return; }
          gl.listo.then(function () {
            if (st) gl.orden(Math.min(1, st.progress / 0.72) * 1.1);
            setTimeout(function () { if (dom) { try { dom.destruir(); } catch (e) {} } flot.setAttribute('aria-hidden', 'true'); }, 520);
            vivo = gl; window.LS_flot = gl; hero.classList.add('es-gl');
            new MutationObserver(function () { hero.classList.toggle('es-sobre', flot.classList.contains('es-sobre')); }).observe(flot, { attributes: true, attributeFilter: ['class'] });
          }).catch(function () { try { gl.destruir(); } catch (e) {} sube(); });
        }).catch(function (e) { console.error(e); sube(); });
      }
      function iniciar() {
        var completo = ANCHO.matches && A.FINO && (navigator.hardwareConcurrency || 4) >= 4;
        fetch('assets/charms/atlas.json', { mode: 'cors', credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (datos) {
          if (A.REDUCE || !G) return liviana(datos, true);
          return liviana(datos, false, !completo).then(function (d) { alBajar(); if (!completo) return;
            d.listo.then(function () { var ir = function () { aWebGL(datos); }; if (document.readyState === 'complete') setTimeout(ir, 300); else addEventListener('load', function () { setTimeout(ir, 300); }); }); });
        }).catch(function (e) { console.error(e); });
      }
      // nunca compite con el primer pintado: arranca cuando el navegador está libre
      var ya = false, ir = function () { if (ya) return; ya = true; iniciar(); };
      if ('requestIdleCallback' in window) requestIdleCallback(ir, { timeout: 400 }); else setTimeout(ir, 120);
    })();

    /* ---- pantallas cortas de celular (≤ 759 px de alto): el hero reparte los charms sin que el borde inferior corte ninguno ---- */
    function CORTA() { return !ANCHO.matches && window.innerHeight < 760; }

    /* ---- regalos: en celular, al elegir para quién, la etiqueta sube a la vista (antes quedaba bajo la barra fija) ---- */
    (function () {
      var q = $('.quien'), z = $('.etiqueta-zona'); if (!q || !z) return;
      q.addEventListener('click', function (e) {
        if (!e.target.closest('[data-q]') || ANCHO.matches) return;
        setTimeout(function () { var r = z.getBoundingClientRect(); var e = $('#etiqueta').getBoundingClientRect(), bt = $('#reg-cargar').getBoundingClientRect(), pd = $('#reg-pedir').getBoundingClientRect(), libre = innerHeight - 84, y = bt.bottom > libre ? Math.max(pd.bottom - libre + 12, Math.min(bt.bottom - libre + 12, pd.top - 12)) : (e.top < 70 ? e.top - 70 : 0); if (y) scrollBy({ top: y, behavior: A.REDUCE ? 'auto' : 'smooth' }); }, 420);
      });
    })();

    /* ================= CLIPS: cargan y corren solo en pantalla ================= */
    (function () {
      var clips = $$('video.clip'); if (!clips.length || !('IntersectionObserver' in window)) return;
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          var v = e.target;
          if (e.isIntersecting) {
            if (!v.dataset.listo) { v.dataset.listo = '1';
              ['webm', 'mp4'].forEach(function (x) { var s = document.createElement('source'); s.src = v.dataset.clip + '.' + x; s.type = 'video/' + x; v.appendChild(s); });
              v.load(); }
            if (!A.REDUCE) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
          } else if (!v.paused) v.pause();
        });
      }, { rootMargin: '200px 0px' });
      // el póster tampoco se pide al inicio: llega cuando el clip está a una pantalla y media
      var ioP = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.poster = e.target.dataset.poster; ioP.unobserve(e.target); } }); }, { rootMargin: '1400px 0px' });
      clips.forEach(function (v) { if (A.REDUCE) v.setAttribute('controls', ''); io.observe(v); ioP.observe(v); });
    })();

    /* ================= 3 · HISTORIAS EN SCROLL + TIENDA ================= */
    (function () { // frases numeradas y fotos de cajas: salen de config/ si está bien escrito
      var CF = window.LS_CONFIG || {}, fr = Array.isArray(CF.frases) ? CF.frases : [];
      $$('.frase[data-frase]').forEach(function (f) { var c = fr[+f.dataset.frase]; if (!c || !Array.isArray(c.opciones)) return;
        var t = c.opciones[(c.usar | 0) - 1] || c.opciones[0]; if (typeof t !== 'string') return; t = t.replace(/^\s*\[PROPUESTA\]\s*/i, '').trim(); if (t) f.querySelector('span').textContent = t; });
      var cj = CF.cajas || {}, esc = $('#esc-cajas');
      ['1', '2'].forEach(function (k) { var im = $('img[data-caja="' + k + '"]'); if (im && typeof cj['foto' + k] === 'string' && cj['foto' + k].trim()) im.alt = cj['foto' + k].trim(); });
      if (esc && (cj.fondo === 'vino' || cj.fondo === 'rosa')) { esc.classList.remove('campo-rojo'); esc.classList.add(cj.fondo === 'vino' ? 'campo-vino' : 'campo-rosa'); }
    })();
    (function () {
      if (!MOV) return;
      A.mm.add({ ancho: '(min-width:900px)', chico: '(max-width:899px)' }, function (ctx) {
        var f = ctx.conditions.ancho ? 1 : 0.42;
        $$('.capa[data-vel]').forEach(function (el) {
          var v = +el.dataset.vel * f, vent = el.querySelector('.vent'), med = vent.firstElementChild;
          // cada capa a su velocidad
          G.fromTo(el, { yPercent: v }, { yPercent: -v, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
          // la foto se asienta dentro de su ventana
          G.fromTo(med, { scale: 1.22 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom 35%', scrub: 0.5 } });
          // la ventana se abre: de eslabón chico a foto entera; la estrella gira y crece
          if (vent.classList.contains('vent--estrella')) G.fromTo(vent, { scale: 0.5, rotation: -35 }, { scale: 1, rotation: 0, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: 0.4 } });
          else G.fromTo(vent, { clipPath: 'inset(16% 16% 16% 16% round 2.4rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 0.85rem)', ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 96%', end: 'top 48%', scrub: 0.4 } });
        });
        // la frase grande: dos renglones que se cruzan despacio, siempre enteros dentro de la pantalla
        var lineas = $$('.cruza__l'), aire = function (l) { return Math.max(0, (innerWidth - l.offsetWidth) / 2 - parseFloat(getComputedStyle(l.parentNode).paddingLeft || 0)); };
        lineas.forEach(function (l, i) { var d = i % 2 ? 1 : -1;
          G.fromTo(l, { x: function () { return d * aire(l); } }, { x: function () { return -d * aire(l); }, ease: 'sine.inOut', scrollTrigger: { trigger: '.cruza', start: 'top 92%', end: 'bottom 8%', scrub: 0.9, invalidateOnRefresh: true } }); });
        G.fromTo('.cruza .estrella', { rotation: -90 }, { rotation: 180, ease: 'none', scrollTrigger: { trigger: '.cruza', start: 'top bottom', end: 'bottom top', scrub: 0.9 } });
        // el título de las historias: entra renglón por renglón y después cada renglón deriva hacia su lado, sin salirse
        var hl = $$('.hist__l'), holg = function (l) { return Math.max(0, Math.min(innerWidth * 0.14, l.parentNode.clientWidth - l.offsetWidth)); };
        if (hl.length) { G.from(hl, { yPercent: 60, opacity: 0, duration: A.T.len, ease: A.SUAVE, stagger: 0.12, scrollTrigger: { trigger: '.hist__cab', start: 'top 84%', once: true } });
          hl.forEach(function (l, i) { G.fromTo(l, { x: function () { return i ? holg(l) : 0; } }, { x: function () { return i ? 0 : holg(l); }, ease: 'none', scrollTrigger: { trigger: '.hist__cab', start: 'top 80%', end: 'bottom top', scrub: 0.8, invalidateOnRefresh: true } }); });
          G.fromTo('.hist__t .voz', { rotation: -7 }, { rotation: -1, ease: 'none', scrollTrigger: { trigger: '.hist__cab', start: 'top 80%', end: 'bottom top', scrub: 0.8 } }); }
        $$('.esc__rot').forEach(function (r) { G.from(r, { opacity: 0, x: -14, duration: A.T.est, ease: A.SUAVE, scrollTrigger: { trigger: r, start: 'top 90%', once: true } }); });
        $$('.capa .frase:not(.frase--bajo)').forEach(function (r) { G.from(r, { opacity: 0, y: 14, scale: 0.9, duration: A.T.est, ease: A.CLIC, scrollTrigger: { trigger: r.parentNode, start: 'top 62%', once: true } }); });
        $$('.tienda .titulo, .esc__txt').forEach(function (t) { G.from(t, { opacity: 0, y: 26, duration: A.T.len, ease: A.SUAVE, scrollTrigger: { trigger: t, start: 'top 86%', once: true } }); });
        G.from('.tienda__datos div', { opacity: 0, y: 16, duration: A.T.est, ease: A.SUAVE, stagger: 0.09, scrollTrigger: { trigger: '.tienda__datos', start: 'top 86%', once: true } });
      });
    })();
  });
})();
