/* ================= v3.3 · animaciones de lo nuevo =================
   - Pedido 4: "La pared de charms" y "Tu bandeja" (Gochi Hand): las letras caen una por una con el clic y quedan
     un poquito chuecas; al pasar el mouse (o tocar) hacen una ola que rebota.
   - Pedidos 6 y 8: frases 1 y 2 debajo de su foto, escritas a mano (única versión desde la v3.4).
   - Pedido 11: "Visto en @lovestories.pe" con la cámara de 2010 dibujada a mano (única desde la v3.4): se dibuja con DrawSVG y rebota al pasar el mouse.
   Movimiento reducido: todo queda quieto y legible. */
(function () {
  'use strict';
  window.LS_registrar(function (A) {
    var $ = A.$, $$ = A.$$, G = A.G, MOV = A.MOV, html = document.documentElement;
    function alEntrar(el, f, margen) { if (!('IntersectionObserver' in window)) { f(); return; }
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); f(); } }, { rootMargin: margen || '0px 0px -14% 0px' }); io.observe(el); }

    /* ---------- pedido 4 · letreros letra por letra ---------- */
    $$('[data-letrero]').forEach(function (el, n) {
      var txt = el.textContent; el.setAttribute('aria-label', txt); el.textContent = '';
      var le = [];
      txt.split(' ').forEach(function (w, k) { if (k) el.appendChild(document.createTextNode(' ')); var pal = document.createElement('span'); pal.className = 'pal'; pal.setAttribute('aria-hidden', 'true'); el.appendChild(pal);
        w.split('').forEach(function (c) { var s = document.createElement('span'); s.className = 'le'; s.textContent = c; pal.appendChild(s); le.push(s); }); });
      if (!MOV) return;
      var giro = le.map(function (s, i) { return ((i * 37 + n * 11) % 7 - 3) * 1.4; }); // chuecura fija, de letra a mano
      G.set(le, { yPercent: -120, opacity: 0, rotation: function (i) { return giro[i] * 4; } });
      alEntrar(el, function () { G.to(le, { yPercent: 0, opacity: 1, rotation: function (i) { return giro[i]; }, duration: 0.55, ease: A.CLIC, stagger: 0.045, delay: n * 0.25 }); });
      var ultima = 0;
      function ola() { var t = performance.now(); if (t - ultima < 700) return; ultima = t;
        le.forEach(function (s, i) { G.timeline({ delay: i * 0.035 }).to(s, { yPercent: -28, rotation: giro[i] - 6, duration: 0.16, ease: 'power2.out' }).to(s, { yPercent: 0, rotation: giro[i], duration: 0.5, ease: 'elastic.out(1,0.4)' }); }); }
      var fig = el.closest('figure') || el;
      fig.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') ola(); });
      fig.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') ola(); }, { passive: true });
    });

    /* ---------- pedidos 6 y 8 · frases debajo de la foto, escritas a mano (v3.4: única versión; las otras están en versiones/frases-propuestas/) ---------- */
    setTimeout(function () { $$('.frase--bajo').forEach(function (f, n) { // después de que v2.js ponga el texto de config/frases.js
      var b = f.querySelector('b'), sp = f.querySelector('span'); if (!sp) return;
      var txt = sp.textContent;
      var sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'fr__raya'); sv.setAttribute('viewBox', '0 0 200 12'); sv.setAttribute('preserveAspectRatio', 'none'); sv.setAttribute('aria-hidden', 'true');
      sv.innerHTML = '<path d="' + (n ? 'M3 7C46 2 98 10 140 5s46 2 57 0' : 'M2 8C40 3 92 6 132 4s50 4 66 1') + '"/>'; f.appendChild(sv);
      var medir = function () { var rg = document.createRange(); rg.selectNodeContents(sp); var ls = [].slice.call(rg.getClientRects()), w = 0; ls.forEach(function (r) { w = Math.max(w, r.width); });
        if (w) { sv.style.left = sp.offsetLeft + 'px'; sv.style.width = Math.round(w * 0.94) + 'px'; } };
      medir(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir); var rzf; addEventListener('resize', function () { clearTimeout(rzf); rzf = setTimeout(medir, 150); });
      if (!MOV) return;
      // el número cae con el clic, la frase se escribe y el subrayado se dibuja (DrawSVG)
      G.set(sp, { clipPath: 'inset(-20% 100% -30% 0)' }); G.set(b, { scale: 0, rotation: -40 }); G.set(sv.firstChild, { drawSVG: '0%' });
      alEntrar(f, function () { G.timeline().to(b, { scale: 1, rotation: 0, duration: 0.5, ease: A.CLIC })
        .to(sp, { clipPath: 'inset(-20% 0% -30% 0)', duration: Math.min(1.4, 0.04 * txt.length + 0.3), ease: 'steps(' + Math.max(8, Math.round(txt.length * 0.8)) + ')' }, 0.15)
        .to(sv.firstChild, { drawSVG: '100%', duration: 0.5, ease: 'power2.inOut' }, '-=0.15'); });
    }); }, 0);

    /* ---------- pedido 11 · "Visto en @lovestories.pe" ---------- */
    var va = $('.visto__a');
    if (va) { var ig = va.querySelector('.ig'), caja = va.querySelector('.visto__ig');
      if (ig && MOV) {
        var tr = ig.querySelectorAll('.ig__t'), fo = ig.querySelectorAll('.ig__fondo');
        G.set(tr, { drawSVG: '0%' }); G.set(fo, { opacity: 0 }); G.set(caja, { y: -14, rotation: -30, scale: 0.6 });
        alEntrar(va, function () { G.timeline({ delay: 0.15 }).to(caja, { y: 0, rotation: -9, scale: 1, duration: 0.6, ease: A.CLIC })
          .to(tr, { drawSVG: '100%', duration: 0.6, ease: 'power1.inOut', stagger: 0.07 }, 0.05)
          .to(fo, { opacity: 1, duration: 0.35, stagger: 0.04 }, 0.45); }, '0px 0px -8% 0px');
        var salto = 0;
        function rebote() { var t = performance.now(); if (t - salto < 600) return; salto = t;
          G.timeline().to(caja, { y: -9, rotation: -2, duration: 0.17, ease: 'power2.out' }).to(caja, { y: 0, rotation: -9, duration: 0.7, ease: 'elastic.out(1,0.35)' }); }
        va.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') rebote(); });
        va.addEventListener('focus', rebote);
      }
    }
  });
})();
