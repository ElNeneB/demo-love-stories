/* Love Stories · páginas legales: pone los datos de config/legal.js (window.LS_LEGAL) donde la página tenga
   {RUC}, {RAZON_SOCIAL}, {CORREO_RECLAMOS} o {DIRECCION}, y muestra el aviso "PARA APROBAR POR LA CLIENTA"
   mientras LS_LEGAL.PARA_APROBAR sea true. Si un dato sigue sin poner, se ve el marcador tal cual. */
(function () {
  var L = window.LS_LEGAL || {}, CLAVES = ['RUC', 'RAZON_SOCIAL', 'CORREO_RECLAMOS', 'DIRECCION'];
  function valor(k) { var v = L[k]; return (typeof v === 'string' && v.trim()) ? v : '{' + k + '}'; }
  function reemplazar(t) { return t.replace(/\{(RUC|RAZON_SOCIAL|CORREO_RECLAMOS|DIRECCION)\}/g, function (m, k) { return valor(k); }); }
  window.LS_legalTexto = reemplazar;
  function correr() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, lista = [];
    while ((n = w.nextNode())) if (/\{(RUC|RAZON_SOCIAL|CORREO_RECLAMOS|DIRECCION)\}/.test(n.nodeValue)) lista.push(n);
    lista.forEach(function (x) { x.nodeValue = reemplazar(x.nodeValue); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-legal]'), function (el) {
      var k = el.getAttribute('data-legal'); if (CLAVES.indexOf(k) >= 0) el.textContent = valor(k);
    });
    Array.prototype.forEach.call(document.querySelectorAll('a[href*="%7BCORREO_RECLAMOS%7D"],a[href*="{CORREO_RECLAMOS}"]'), function (a) {
      a.setAttribute('href', 'mailto:' + valor('CORREO_RECLAMOS'));
    });
    if (L.PARA_APROBAR !== false && !document.querySelector('.para-aprobar')) {
      var p = document.createElement('p');
      p.className = 'para-aprobar'; p.setAttribute('role', 'note'); p.textContent = 'PARA APROBAR POR LA CLIENTA';
      document.body.insertBefore(p, document.body.firstChild);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', correr); else correr();
})();
