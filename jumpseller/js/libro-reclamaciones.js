/* Love Stories · Libro de Reclamaciones virtual (sin cuentas ni servidor).
   Al enviar: valida, arma la Hoja de Reclamación completa con número (LR-AAAA-<marca de tiempo>) y fecha,
   la muestra para imprimir / descargar / copiar y abre el correo del cliente (mailto:) dirigido a
   LS_LEGAL.CORREO_RECLAMOS, con copia al correo del consumidor, asunto y cuerpo ya escritos.
   Limitaciones (ver jumpseller/LEGALES_Y_LIBRO.md): el envío depende de que el dispositivo tenga un
   programa de correo; el número no es un correlativo central (es único por la marca de tiempo, no secuencial).
   window.LS_abrirCorreo(url) se puede reemplazar (p. ej. en pruebas) para no abrir el correo. */
(function () {
  var L = window.LS_LEGAL || {}, $ = function (s) { return document.querySelector(s); };
  var form = $('#lr-form'); if (!form) return;
  var dato = function (k) { var v = L[k]; return (typeof v === 'string' && v.trim()) ? v : '{' + k + '}'; };
  var correoOk = function (c) { return /^[^\s@{}]+@[^\s@{}]+\.[^\s@{}]+$/.test(c); };
  var dos = function (n) { return (n < 10 ? '0' : '') + n; };
  function fechaLima(d) {
    try {
      var p = {}; new Intl.DateTimeFormat('es-PE', { timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })
        .formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
      return { anio: p.year, texto: p.day + '/' + p.month + '/' + p.year + ' ' + p.hour + ':' + p.minute + ' (hora de Lima)' };
    } catch (e) {
      return { anio: String(d.getFullYear()), texto: dos(d.getDate()) + '/' + dos(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + dos(d.getHours()) + ':' + dos(d.getMinutes()) };
    }
  }
  $('#lr-fecha').textContent = fechaLima(new Date()).texto.replace(/ \d\d:\d\d.*$/, '');
  var menor = $('#lr-menor'), apo = $('#lr-apoderado');
  function verMenor() {
    apo.hidden = !menor.checked;
    ['apo_nombre', 'apo_doc'].forEach(function (n) { form.elements[n].required = menor.checked; });
  }
  menor.addEventListener('change', verMenor); verMenor();

  var ultimo = null;
  window.LS_abrirCorreo = window.LS_abrirCorreo || function (url) { window.location.href = url; };

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var err = $('#lr-err'); err.hidden = true;
    var f = form.elements, v = function (n) { return String((f[n] && f[n].value) || '').trim(); };
    if (!form.checkValidity()) {
      err.textContent = 'Revisa los datos marcados: faltan datos obligatorios o el correo no es válido.'; err.hidden = false;
      form.reportValidity(); return;
    }
    var ahora = new Date(), fl = fechaLima(ahora), num = 'LR-' + fl.anio + '-' + ahora.getTime();
    var tipo = (form.querySelector('input[name=tipo]:checked') || {}).value || '';
    var monto = v('monto') ? 'S/ ' + Number(v('monto')).toFixed(2) : 'No indicado';
    var correoTienda = dato('CORREO_RECLAMOS');
    var T = [
      'LIBRO DE RECLAMACIONES - HOJA DE RECLAMACIÓN',
      'N.°: ' + num,
      'Fecha: ' + fl.texto,
      '',
      'DATOS DEL PROVEEDOR',
      'Nombre comercial: Love Stories',
      'Razón social: ' + dato('RAZON_SOCIAL'),
      'RUC: ' + dato('RUC'),
      'Dirección: ' + dato('DIRECCION'),
      '',
      '1. IDENTIFICACIÓN DEL CONSUMIDOR RECLAMANTE',
      'Nombre: ' + v('nombre'),
      'Documento: ' + v('doc_tipo') + ' ' + v('doc_num'),
      'Domicilio: ' + v('domicilio'),
      'Teléfono: ' + v('telefono'),
      'Correo electrónico: ' + v('correo'),
      'Padre, madre o apoderado (menor de edad): ' + (menor.checked ? v('apo_nombre') + ' - ' + v('apo_doc') + (v('apo_contacto') ? ' - ' + v('apo_contacto') : '') : 'No aplica'),
      '',
      '2. IDENTIFICACIÓN DEL BIEN CONTRATADO',
      'Tipo: ' + v('bien'),
      'Monto reclamado: ' + monto,
      'N.° de pedido: ' + (v('pedido_num') || 'No indicado'),
      'Descripción: ' + v('descripcion'),
      '',
      '3. DETALLE DE LA RECLAMACIÓN Y PEDIDO DEL CONSUMIDOR',
      'Tipo: ' + (tipo === 'Queja' ? 'QUEJA (disconformidad no relacionada a los productos o servicios; o malestar o descontento respecto a la atención al público)'
        : 'RECLAMO (disconformidad relacionada a los productos o servicios)'),
      'Detalle: ' + v('detalle'),
      'Pedido del consumidor: ' + v('pedido'),
      'Acepto recibir la respuesta en mi correo electrónico: ' + (f.resp_correo.checked ? 'Sí' : 'No'),
      '',
      '4. OBSERVACIONES Y ACCIONES ADOPTADAS POR EL PROVEEDOR',
      '(Para completar por Love Stories)',
      'Fecha de comunicación de la respuesta:',
      '',
      'La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante el Indecopi.',
      'El proveedor deberá dar respuesta al reclamo o queja en un plazo no mayor a quince (15) días hábiles improrrogables.'
    ].join('\n');
    var asunto = 'Libro de Reclamaciones ' + num + ' - ' + (tipo || 'Reclamo') + ' - ' + v('nombre');
    var url = 'mailto:' + (correoOk(correoTienda) ? correoTienda : encodeURIComponent(correoTienda)) +
      '?cc=' + encodeURIComponent(v('correo')) + '&subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(T.replace(/\n/g, '\r\n'));
    ultimo = { num: num, texto: T, url: url, asunto: asunto };
    window.LS_ultimaHoja = ultimo;
    $('#lr-num').textContent = num;
    $('#lr-fecha').textContent = fl.texto;
    $('#lr-texto').textContent = T;
    $('#lr-mail').setAttribute('href', url);
    $('#lr-hoja-aviso').textContent = correoOk(correoTienda)
      ? 'Se abrirá tu correo con la hoja lista para enviar a ' + correoTienda + ' (con copia para ti). Revisa y pulsa Enviar en tu correo.'
      : 'Falta el correo de reclamos de la tienda: copia o descarga tu hoja y envíala por WhatsApp al +51 960 231 302.';
    var hoja = $('#lr-hoja'); hoja.hidden = false;
    try { hoja.focus({ preventScroll: true }); hoja.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
    if (correoOk(correoTienda)) window.LS_abrirCorreo(url);
  });

  $('#lr-mail').addEventListener('click', function (e) { if (!ultimo) { e.preventDefault(); return; } e.preventDefault(); window.LS_abrirCorreo(ultimo.url); });
  $('#lr-imprimir').addEventListener('click', function () { window.print(); });
  $('#lr-descargar').addEventListener('click', function () {
    if (!ultimo) return;
    var a = document.createElement('a'), b = new Blob(['\ufeff' + ultimo.texto.replace(/\n/g, '\r\n')], { type: 'text/plain;charset=utf-8' });
    a.href = URL.createObjectURL(b); a.download = ultimo.num + '.txt'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  });
  $('#lr-copiar').addEventListener('click', function () {
    if (!ultimo) return;
    var btn = this, listo = function () { btn.textContent = 'Copiado'; setTimeout(function () { btn.textContent = 'Copiar texto'; }, 2000); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ultimo.texto).then(listo, copiaVieja); else copiaVieja();
    function copiaVieja() { var t = document.createElement('textarea'); t.value = ultimo.texto; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); listo(); } catch (e) {} t.remove(); }
  });
})();
