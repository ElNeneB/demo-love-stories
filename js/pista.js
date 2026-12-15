/* ================= HERO · invitación a jugar (v3.2) =================
   Al inicio no se ve. Si la persona pasa ~2 s en el hero sin tocar los charms, la nota se "escribe" a mano en fucsia:
   pasa el resaltador chicle, aparece el texto, se dibuja la flecha hacia los charms y rebota con el clic.
   Mientras nadie juega, cada tanto da un empujoncito. Cuando la persona pasa el mouse por un charm, lo toca o abre su ficha,
   dice "¡eso!" y se va. Celular: "tócalos y elige uno". Movimiento reducido: aparece quieta y se esconde al interactuar. */
(function () {
  'use strict';
  window.LS_registrar(function (A) {
    var $ = A.$, G = A.G, MOV = A.MOV, hero = $('.hero--v2'), pista = $('.hero__pista'), flot = $('#flot'), ficha = $('#ficha');
    if (!hero || !pista || !pista.querySelector('.pista__in')) return;
    var inn = pista.querySelector('.pista__in'), mk = pista.querySelector('.pista__mk'), t = pista.querySelector('.pista__t'), eso = pista.querySelector('.pista__eso'),
      fl = [].slice.call(pista.querySelectorAll('.pista__fl1,.pista__fl2')), co = pista.querySelector('.pista__co');
    var estado = 'espera', reloj = null, ritmo = null, visto = true;
    G && G.set(inn, { autoAlpha: 0 });

    function jugo() { // la persona ya interactuó con los charms
      if (estado === 'listo') return; var antes = estado; estado = 'listo'; clearTimeout(reloj); if (ritmo) ritmo.kill();
      if (antes !== 'visible' || !G) { G && G.set(inn, { autoAlpha: 0 }); return; }
      if (!MOV) { G.to(inn, { autoAlpha: 0, duration: 0.2 }); return; }
      G.timeline().to(t, { autoAlpha: 0, duration: 0.15 }).to(fl, { drawSVG: '0%', duration: 0.25 }, 0).to(mk, { scaleX: function () { return Math.min(1, (eso.offsetWidth + 8) / (mk.offsetWidth || 1)); }, duration: 0.3, ease: 'power2.inOut' }, 0)
        .fromTo(eso, { autoAlpha: 0, scale: 0.4, rotation: -12 }, { autoAlpha: 1, scale: 1, rotation: -4, duration: 0.45, ease: 'back.out(3)' }, 0.1)
        .to(co, { scale: 1.6, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, 0.15)
        .to(inn, { autoAlpha: 0, y: -10, duration: 0.4, ease: 'power2.in' }, 1.25);
    }
    function mostrar() {
      if (estado !== 'espera' || !visto) return; if (document.documentElement.classList.contains('pre')) { esperar(900); return; } estado = 'visible';
      if (!G) return;
      if (!MOV) { G.set(inn, { autoAlpha: 1 }); return; }
      G.set(inn, { autoAlpha: 1 }); G.set(eso, { autoAlpha: 0 });
      var tl = G.timeline();
      tl.fromTo(mk, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.35, ease: 'power2.out' })
        .fromTo(t, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'steps(14)' }, 0.1)
        .fromTo(fl, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.4, ease: 'power1.inOut', stagger: 0.25 }, 0.7)
        .fromTo(co, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }, 1.15)
        .fromTo(inn, { scale: 1.18, rotation: -7 }, { scale: 1, rotation: -3, duration: 0.5, ease: A.CLIC }, 1.1);
      // empujoncito cada tanto, solo mientras el hero se ve
      ritmo = G.timeline({ repeat: -1, repeatDelay: 3.2, delay: 3 })
        .to(inn, { rotation: -6, scale: 1.06, duration: 0.18, ease: 'power2.out' })
        .to(inn, { rotation: -3, scale: 1, duration: 0.7, ease: 'elastic.out(1,0.35)' })
        .fromTo(co, { scale: 1 }, { scale: 1.35, duration: 0.18, yoyo: true, repeat: 1 }, 0);
    }
    function esperar(ms) { clearTimeout(reloj); if (estado === 'espera') reloj = setTimeout(mostrar, ms); }

    // interacción con los charms: pasar el mouse sobre uno, tocar o arrastrar en la zona, o abrir una ficha
    if (flot) new MutationObserver(function () { if (flot.classList.contains('es-sobre')) jugo(); }).observe(flot, { attributes: true, attributeFilter: ['class'] });
    if (ficha) new MutationObserver(function () { if (!ficha.hidden) jugo(); }).observe(ficha, { attributes: true, attributeFilter: ['hidden'] });
    hero.addEventListener('pointerdown', function (e) { if (!e.target.closest('a,button,.hero__txt')) jugo(); }, { passive: true });
    // mover el mouse por la página reinicia la espera (todavía no es "jugar"); en celular basta con que el hero esté a la vista
    // con movimiento reducido no hay 'es-sobre' de los charms: pasar el mouse por la zona de charms ya cuenta como jugar
    hero.addEventListener('pointermove', function (e) { if (!MOV && estado === 'visible' && flot && !e.target.closest('.hero__txt,a,button')) { var r = flot.getBoundingClientRect(); if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) jugo(); } }, { passive: true });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visto = en[0].isIntersecting && en[0].intersectionRatio > 0.45;
      if (ritmo) visto ? ritmo.resume() : ritmo.pause(); if (visto) esperar(2200); else clearTimeout(reloj); }, { threshold: [0, 0.45, 0.6] }).observe(hero);
    else esperar(2200);
    window.LS_pista = { estado: function () { return estado; }, mostrar: mostrar, jugo: jugo };
  });
})();
