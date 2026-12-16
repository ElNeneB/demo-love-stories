/* v3.6 · Celular (menos de 900 px). Ver PROPUESTA_MOVIL.md.
   Barra del pulgar con menú · hoja de charms que sube desde abajo · menú a una mano · "Tu talla" plegable.
   No cambia nada del configurador: solo mueve de sitio lo que ya existe. En computadora no hace nada. */
(function () {
  'use strict';
  var MQ = matchMedia('(max-width:899px)'), RED = matchMedia('(prefers-reduced-motion: reduce)'), listo = false;
  function $(s, c) { return (c || document).querySelector(s); }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; }
  function vibra(ms) { if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} } }

  function barra() {
    var fl = $('#flota'), abre = $('.nav__abrir'); if (!fl) return;
    if (abre) { var m = el('button', 'esl flota__menu', '<i></i><i></i><i></i>'); m.type = 'button'; m.setAttribute('aria-label', 'Menú'); m.addEventListener('click', function () { abre.click(); }); fl.insertBefore(m, fl.firstChild); }
    var t = $('#flota-total'), ant = t ? t.textContent : '';
    if (t) new MutationObserver(function () { if (t.textContent === ant) return; ant = t.textContent; t.classList.remove('es-late'); void t.offsetWidth; t.classList.add('es-late'); }).observe(t, { childList: true, characterData: true, subtree: true });
    var det = $('#flota-det'), corto = function () { if (det) var t = det.textContent, m = /^tus charms,\s*(\d+)$/i.exec(t); det.setAttribute('data-corto', m ? m[1] + (m[1] === '1' ? ' charm' : ' charms') : t.replace(/^(tu pulsera|tu paquete)[,:]?\s*/i, '') || t); };
    if (det) { new MutationObserver(corto).observe(det, { childList: true, characterData: true, subtree: true }); corto(); }
    var ft = $('.flota__t', fl); if (ft) ft.addEventListener('click', function () { if (!MQ.matches) return; var c = window.LS_flotaPaquete ? $('#paquetes') : $('.crea__cuerpo') || $('#crea'); if (c) c.scrollIntoView({ behavior: RED.matches ? 'auto' : 'smooth', block: 'start' }); });
    var alto = function () { document.documentElement.style.setProperty('--hc-b', (fl.hidden ? 0 : fl.offsetHeight) + 'px'); };
    new MutationObserver(alto).observe(fl, { attributes: true, attributeFilter: ['hidden'] }); addEventListener('resize', alto); alto();
  }

  function menu() {
    var hoja = $('#hoja'), abre = $('.nav__abrir'), lista = hoja && $('.hoja__lista', hoja); if (!hoja || !abre || !lista) return;
    var c = el('button', 'hoja__cerrar', 'Cerrar'); c.type = 'button'; c.addEventListener('click', function () { abre.click(); }); lista.appendChild(c);
    var y0 = null; hoja.addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; }, { passive: true });
    hoja.addEventListener('touchend', function (e) { if (y0 !== null && e.changedTouches[0].clientY - y0 > 80 && !hoja.hidden) abre.click(); y0 = null; }, { passive: true });
  }

  function hojaCharms() {
    var ban = $('#bandeja'), paso = ban && ban.closest('.paso'), vista = $('.crea__vista'), crea = $('#crea'); if (!paso || !vista || !crea) return;
    var abre = el('div', 'hc-abre', '<button type="button" class="btn btn--accion" aria-expanded="false" aria-controls="hc"><span>＋ Elegir charms</span></button><p>Se abren aquí abajo y tu pulsera queda a la vista.</p>');
    paso.parentNode.insertBefore(abre, paso); paso.id = paso.id || 'hc'; paso.classList.add('hc'); paso.setAttribute('role', 'region'); paso.setAttribute('aria-label', 'Elegir charms');
    var cab = el('div', 'hc-cab', '<b>Tus charms<small></small></b><button type="button" class="esl">Listo</button>'); paso.insertBefore(cab, paso.firstChild);
    var pas = el('button', 'esl hc-pastilla', '＋ Charms'); pas.type = 'button'; pas.hidden = true; pas.setAttribute('aria-label', 'Elegir charms'); document.body.appendChild(pas);
    var btn = $('button', abre), on = false, enCrea = false, abreVisible = true;
    function medida() { var r = vista.getBoundingClientRect(), b = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hc-b')) || 0, H = innerHeight;
      var h = innerWidth > H && H <= 520 ? 0 : Math.max(H * 0.42, Math.min(H * 0.72, H - b - Math.max(r.bottom, 0) + 4)); if (h) paso.style.setProperty('--hc-h', Math.round(h) + 'px'); }
    function pastilla() { pas.hidden = !(MQ.matches && enCrea && !on && !abreVisible); }
    function abrir() { if (on || !MQ.matches) return; on = true;
      var c = $('.crea__cuerpo') || crea, y = c.getBoundingClientRect().top + scrollY; if (Math.abs(scrollY - y) > 8) scrollTo({ top: y, behavior: 'auto' });
      medida(); paso.scrollTop = 0; paso.inert = false; paso.style.setProperty('--hc-y', '0px'); document.body.classList.add('hc-on'); btn.setAttribute('aria-expanded', 'true'); fotos(); pastilla(); cuenta(); vibra(8);
      if (innerWidth > innerHeight) dispatchEvent(new Event('resize'));
      setTimeout(function () { if (on) { medida(); if (window.LS_cadena) LS_cadena.despertar(); } }, 380); }
    function cerrar(foco) { if (!on) return; on = false; document.body.classList.remove('hc-on'); btn.setAttribute('aria-expanded', 'false'); if (MQ.matches) paso.inert = true; if (innerWidth > innerHeight) dispatchEvent(new Event('resize')); var b = $('#busca'); if (b) b.blur(); pastilla(); if (foco) btn.focus({ preventScroll: true }); }
    function cuenta() { var P = window.LS_pulsera, s = $('small', cab); if (!P || !s) return; var t = P.totales(), k = t.ch ? t.ch.length : 0; s.textContent = k ? (k === 1 ? '1 puesto' : k + ' puestos') : 'toca uno y va a tu pulsera'; }
    btn.addEventListener('click', function () { on ? cerrar() : abrir(); }); pas.addEventListener('click', abrir); $('button', cab).addEventListener('click', function () { cerrar(true); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && on) cerrar(true); });
    var fotos = function () { if (!on) return; var l = ban.querySelectorAll('img[data-src]'); for (var i = 0; i < l.length; i++) { l[i].src = l[i].dataset.src; l[i].removeAttribute('data-src'); } }; // dentro de la hoja las fotos se cargan al abrirla (cada una, al acercarse)
    new MutationObserver(fotos).observe(ban, { childList: true });
    ban.addEventListener('click', function (e) { if (on && e.target.closest('.charm')) { vibra(10); setTimeout(cuenta, 60); } });
    // arrastrar el asa hacia abajo la cierra
    var y0 = null, dy = 0;
    cab.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; y0 = e.clientY; dy = 0; document.body.classList.add('hc-arrastra'); cab.setPointerCapture && cab.setPointerCapture(e.pointerId); });
    cab.addEventListener('pointermove', function (e) { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); paso.style.setProperty('--hc-y', dy + 'px'); });
    var suelta = function () { if (y0 === null) return; y0 = null; document.body.classList.remove('hc-arrastra'); paso.style.setProperty('--hc-y', '0px'); if (dy > 70) cerrar(); };
    cab.addEventListener('pointerup', suelta); cab.addEventListener('pointercancel', suelta);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { enCrea = es[0].isIntersecting; if (!enCrea && on) cerrar(); pastilla(); }, { rootMargin: '-30% 0px -30% 0px' }).observe(crea);
      new IntersectionObserver(function (es) { abreVisible = es[0].isIntersecting; pastilla(); }, { threshold: 0.6 }).observe(abre);
    }
    if (window.visualViewport) visualViewport.addEventListener('resize', function () { var kb = innerHeight - visualViewport.height - visualViewport.offsetTop; paso.style.setProperty('--hc-kb', (kb > 120 ? kb : 0) + 'px'); });
    addEventListener('resize', function () { if (on) medida(); });
    var modo = function () { if (MQ.matches) { paso.inert = !on; } else { on = false; paso.inert = false; document.body.classList.remove('hc-on'); btn.setAttribute('aria-expanded', 'false'); } pastilla(); };
    (MQ.addEventListener ? MQ.addEventListener('change', modo) : MQ.addListener(modo)); modo();
    window.LS_hojaCharms = { abrir: abrir, cerrar: cerrar, abierta: function () { return on; } };
  }

  /* v3.7 · paquetes: los charms del paquete se eligen en la misma hoja que sube desde abajo; la pulsera de 18 eslabones queda arriba */
  function hojaPaquete() {
    var arma = $('#paq-arma'), elige = arma && $('.paq__elige', arma), pul = $('#paq-pulseras'); if (!elige || !pul) return;
    var abre = el('div', 'hc-abre hp-abre', '<button type="button" class="btn btn--accion" aria-expanded="false" aria-controls="hp"><span>＋ Elegir charms</span></button><p>Se abren aquí abajo y tu pulsera queda a la vista.</p>');
    elige.parentNode.insertBefore(abre, elige); elige.id = 'hp'; elige.classList.add('hp'); elige.setAttribute('role', 'region'); elige.setAttribute('aria-label', 'Elegir los charms del paquete');
    var cab = el('div', 'hc-cab', '<b>Tus charms<small></small></b><button type="button" class="esl">Listo</button>'); elige.insertBefore(cab, elige.firstChild);
    var pie = el('div', 'hp-pie', '<button type="button" class="enlace" data-a="paq-vaciar">Empezar de nuevo</button><button type="button" class="enlace" data-a="paq-min">Minimizar</button>'); elige.appendChild(pie);
    var pas = el('button', 'esl hc-pastilla hp-pastilla', '＋ Charms'); pas.type = 'button'; pas.hidden = true; pas.setAttribute('aria-label', 'Elegir los charms del paquete'); document.body.appendChild(pas);
    var btn = $('button', abre), on = false, enArma = false, abreVisible = true, finT;
    function fijo() { return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hc-b')) || 0; }
    function medida() { var ov = $('.paqp.es-activa .paqo', pul) || $('.paqo', pul) || pul, q = ov.getBoundingClientRect(), r = { bottom: q.bottom + q.height * 0.2 + 6 }, H = innerHeight;
      var h = innerWidth > H && H <= 520 ? 0 : Math.max(H * 0.42, Math.min(H * 0.72, H - fijo() - Math.max(r.bottom, 0) + 4)); if (h) elige.style.setProperty('--hc-h', Math.round(h) + 'px'); }
    function pastilla() { pas.hidden = !(MQ.matches && enArma && !arma.hidden && !on && !abreVisible); }
    function abrir() { if (on || !MQ.matches || arma.hidden) return; on = true; clearTimeout(finT);
      document.body.classList.add('hp-on'); elige.inert = false; elige.scrollTop = 0; elige.style.setProperty('--hc-y', '0px'); btn.setAttribute('aria-expanded', 'true');
      var nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) * parseFloat(getComputedStyle(document.documentElement).fontSize) || 64;
      if (innerWidth > innerHeight) dispatchEvent(new Event('resize'));
      var y = pul.getBoundingClientRect().top + scrollY - nav - 2; if (Math.abs(scrollY - y) > 6) scrollTo({ top: y, behavior: 'auto' });
      medida(); pastilla(); cuenta(); vibra(8); setTimeout(function () { if (on) medida(); }, 380); }
    function cerrar(foco) { if (!on) return; on = false; clearTimeout(finT); document.body.classList.remove('hp-on'); btn.setAttribute('aria-expanded', 'false'); if (MQ.matches) elige.inert = true; if (innerWidth > innerHeight) dispatchEvent(new Event('resize'));
      var b = $('#paq-busca'); if (b) b.blur(); pastilla(); if (foco) btn.focus({ preventScroll: true }); }
    function cuenta() { var Q = window.LS_paquete, s = $('small', cab); if (!Q || !s || !Q.estado.id) return; var c = Q.cuenta(Q.estado.k), R = Q.reglas, dos = Q.estado.id === 'match';
      s.textContent = (c.n === R.charms ? '¡lista!' : c.n + ' de ' + R.charms + ' · colgante ' + c.col + ' de ' + R.maxColgantes);
      var falta = 0; for (var k = 0; k < (dos ? 2 : 1); k++) falta += R.charms - Q.cuenta(k).n;
      if (on && !falta) { clearTimeout(finT); finT = setTimeout(function () { cerrar(); var y = pul.getBoundingClientRect().top + scrollY - 76; scrollTo({ top: y, behavior: RED.matches ? 'auto' : 'smooth' }); }, 900); } }   // paquete completo: la hoja baja sola y queda "¡Lista!" con el pedido activo
    document.addEventListener('ls-paquete', function () { cuenta(); if (on) requestAnimationFrame(medida); if (arma.hidden && on) cerrar(); pastilla(); });
    btn.addEventListener('click', function () { on ? cerrar() : abrir(); }); pas.addEventListener('click', abrir); $('button', cab).addEventListener('click', function () { cerrar(true); });
    pie.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b) return; var o = document.getElementById(b.dataset.a); if (b.dataset.a === 'paq-min') cerrar(); if (o) o.click(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && on) { e.stopImmediatePropagation(); e.preventDefault(); cerrar(true); } }, true);
    $('#paq-min').addEventListener('click', function () { cerrar(); });
    var y0 = null, dy = 0;
    cab.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; y0 = e.clientY; dy = 0; document.body.classList.add('hc-arrastra'); cab.setPointerCapture && cab.setPointerCapture(e.pointerId); });
    cab.addEventListener('pointermove', function (e) { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); elige.style.setProperty('--hc-y', dy + 'px'); });
    var suelta = function () { if (y0 === null) return; y0 = null; document.body.classList.remove('hc-arrastra'); elige.style.setProperty('--hc-y', '0px'); if (dy > 70) cerrar(); };
    cab.addEventListener('pointerup', suelta); cab.addEventListener('pointercancel', suelta);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { enArma = es[0].isIntersecting; if (!enArma && on) cerrar(); pastilla(); }, { rootMargin: '-30% 0px -30% 0px' }).observe(arma);
      new IntersectionObserver(function (es) { abreVisible = es[0].isIntersecting; pastilla(); }, { threshold: 0.6 }).observe(abre);
    }
    new MutationObserver(function () { if (arma.hidden && on) cerrar(); pastilla(); }).observe(arma, { attributes: true, attributeFilter: ['hidden'] });
    if (window.visualViewport) visualViewport.addEventListener('resize', function () { var kb = innerHeight - visualViewport.height - visualViewport.offsetTop; elige.style.setProperty('--hc-kb', (kb > 120 ? kb : 0) + 'px'); });
    addEventListener('resize', function () { if (on) medida(); });
    var modo = function () { if (MQ.matches) { elige.inert = !on; } else { on = false; elige.inert = false; document.body.classList.remove('hp-on'); btn.setAttribute('aria-expanded', 'false'); } pastilla(); };
    (MQ.addEventListener ? MQ.addEventListener('change', modo) : MQ.addListener(modo)); modo();
    window.LS_hojaPaquete = { abrir: abrir, cerrar: cerrar, abierta: function () { return on; } };
  }

  function plegar() {
    var k = 0;
    [['.cuenta__txt h3.sub', false], ['.cuida h3.sub', false]].forEach(function (par) { var h = $(par[0]); if (!h) return; var id = 'pl-' + (++k), env = el('div', 'pl-cuerpo'), dentro = el('div'), s = h.nextElementSibling, mover = [];
      while (s) { if (!s.matches('a.btn,.btn')) mover.push(s); s = s.nextElementSibling; } if (!mover.length) return;
      h.parentNode.insertBefore(env, mover[0]); env.appendChild(dentro); mover.forEach(function (m) { dentro.appendChild(m); }); env.id = id;
      var b = el('button', 'pl-btn'); b.type = 'button'; b.setAttribute('aria-controls', id); while (h.firstChild) b.appendChild(h.firstChild); h.appendChild(b); h.classList.add('pl-t');
      var pon = function (v) { b.setAttribute('aria-expanded', v ? 'true' : 'false'); env.classList.toggle('es-abierto', v); dentro.inert = !v && MQ.matches; };
      b.addEventListener('click', function () { pon(b.getAttribute('aria-expanded') !== 'true'); if (window.ScrollTrigger) setTimeout(function () { ScrollTrigger.refresh(); }, 340); }); pon(par[1]);
      var modo = function () { if (!MQ.matches) { env.classList.add('es-abierto'); dentro.inert = false; } else pon(b.getAttribute('aria-expanded') === 'true'); };
      (MQ.addEventListener ? MQ.addEventListener('change', modo) : MQ.addListener(modo)); });
  }

  function init() { if (listo || !MQ.matches) return; listo = true; [barra, menu, hojaCharms, hojaPaquete, plegar].forEach(function (f) { try { f(); } catch (e) { if (window.console) console.error('movil', e); } }); }
  if (document.readyState !== 'loading') setTimeout(init, 0); else document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  (MQ.addEventListener ? MQ.addEventListener('change', init) : MQ.addListener(init));
})();
