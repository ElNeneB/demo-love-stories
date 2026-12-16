/* Love Stories v3 · buscador inteligente y nombres "de la mano" (español junto al original).
   Solo para mostrar y buscar: no cambia los datos del catálogo ni el texto del pedido. */
(function () {
  'use strict';
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ#:&<]+/g, ' ').trim(); }

  /* ---- nombres: original del catálogo → español ---- */
  var ES = {
    'pink crash': 'Choque rosa', 'do you listen to girl in red': '¿Escuchas a girl in red?', 'pink star': 'Estrella rosa', 'i lost my mind': 'Perdí la cabeza',
    'i love dance': 'Amo bailar', 'i love reading': 'Amo leer', 'leopardo estrella baby blue': 'Leopardo con estrella celeste', 'i love my girls': 'Amo a mis amigas', 'pink cluster': 'Racimo rosa',
    '#1 dad': 'Papá n.º 1', 'be happy': 'Sé feliz', 'be kind': 'Sé amable', 'big heart': 'Corazón grande', 'big sis': 'Hermana mayor', 'little sis': 'Hermana menor',
    'big star': 'Estrella grande', 'cash': 'Dinero', 'cheetah chic': 'Leopardo chic', 'cherry': 'Cereza', 'cute calavera': 'Calavera tierna', 'daisy azul': 'Margarita azul',
    'daisy celeste': 'Margarita celeste', 'dog lover': 'Amo a mi perro', 'dream': 'Sueña', 'family': 'Familia', 'forever': 'Para siempre', 'forever together': 'Juntos para siempre',
    'freedom is a state of mind': 'La libertad es un estado mental', 'go': 'Vamos', 'good night': 'Buenas noches', 'i love my boyfriend': 'Amo a mi novio',
    'i love my girlfriend': 'Amo a mi novia', 'i love my grandma': 'Amo a mi abuela', 'i love my mom': 'Amo a mi mamá', 'i love my son': 'Amo a mi hijo', 'i love u': 'Te amo', 'kiss me': 'Bésame',
    'l o v e': 'Amor', 'love': 'Amor', 'ladybug': 'Mariquita', 'mom': 'Mamá', 'mr and mrs': 'Señor y señora', 'peace and love': 'Paz y amor', 'pride': 'Orgullo',
    'shut up and kiss me': 'Cállate y bésame', 'sisters': 'Hermanas', 'skateboard': 'Patineta', 'snowflakes': 'Copos de nieve', 'soul mate': 'Almas gemelas', 'spider': 'Araña',
    'star': 'Estrella', 'stars': 'Estrellas', 'star tooth': 'Diente con estrella', 'together': 'Juntos', 'wild star': 'Estrella salvaje', 'you are worth it': 'Tú lo vales',
    'i love voley': 'Amo el vóley', 'gatitos lovers': 'Amo a los gatitos', 'cassette love songs': 'Casete de canciones de amor', 'cassete': 'Casete'
  };
  /* nombres dobles del catálogo ("Angel Wings/Alas de Ángel"): [español, original] */
  var DOBLES = {
    'angel wings alas de angel': ['Alas de ángel', 'Angel Wings'], 'best friends bff': ['Mejores amigas', 'Best Friends'], 'bff best friends': ['Mejores amigas', 'Best Friends'],
    'suerte lucky': ['Suerte', 'Lucky'], 'spider arana': ['Araña', 'Spider'], 'microfono canto': ['Micrófono', ''], 'teclado piano': ['Piano', ''], 'dry martini copa': ['Dry Martini', ''],
    'to the moon and back te amo hasta la luna': ['Te amo hasta la luna', 'To the moon and back'], 'london londres': ['Londres', 'London'], 'salud medicina': ['Medicina', ''],
    'formula 1 f1': ['Fórmula 1', ''], 'xoxo cuadros blanco y negro': ['XOXO, cuadros', ''], '& and y': ['& (y)', ''], 'familia': ['Familia', ''],
    'mi otra mitad corazon imantado derecha': ['Mi otra mitad · derecha', ''], 'mi otra mitad corazon imantado izquierda': ['Mi otra mitad · izquierda', ''],
    'i love my son amo a mi hijo': ['Amo a mi hijo', 'I love my son']
  };
  var MESES = { january: 'Enero', febuary: 'Febrero', february: 'Febrero', march: 'Marzo', april: 'Abril', may: 'Mayo', june: 'Junio', july: 'Julio', august: 'Agosto', september: 'Septiembre', october: 'Octubre', november: 'Noviembre', december: 'Diciembre' };
  function titulo(s) { return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(); }
  var cacheN = {};
  /* → { es: nombre a mostrar, orig: original en inglés (o '' si no hace falta) } */
  function par(n) {
    if (cacheN[n]) return cacheN[n];
    var k = norm(n), r;
    if (DOBLES[k]) r = { es: DOBLES[k][0], orig: DOBLES[k][1] };
    else if (ES[k]) r = { es: ES[k], orig: n === n.toUpperCase() && n.length > 3 ? titulo(n) : n };
    else if (n.indexOf('/') > 0) { var p = n.split('/').map(function (x) { return x.trim(); }), a = norm(p[0]);
      if (MESES[a]) r = { es: MESES[a], orig: titulo(p[0]) }; else r = { es: p[p.length - 1], orig: '' }; }
    else r = { es: n === n.toUpperCase() && n.length > 3 && /[A-Z]{4}/.test(n) ? titulo(n) : n, orig: '' };
    return (cacheN[n] = r);
  }

  /* ---- sinónimos español ↔ inglés (armados con los nombres reales del catálogo) ---- */
  var GRUPOS = [
    ['novio', 'enamorado', 'flaco', 'boyfriend', 'bf'], ['novia', 'enamorada', 'flaca', 'girlfriend', 'gf'], ['>', 'pareja', 'parejas', 'mi pareja', 'boyfriend', 'girlfriend', 'mi otra mitad', 'soul mate', 'forever', 'together', 'mr and mrs'],
    ['mejor amiga', 'mejores amigas', 'amiga', 'amigas', 'bestie', 'besties', 'bff', 'best friend', 'best friends'], ['mama', 'madre', 'mami', 'mamita', 'mom', 'mother'],
    ['papa', 'padre', 'papi', 'dad', 'father'], ['abuela', 'abuelita', 'abue', 'grandma'], ['hermana', 'hermanas', 'hermanita', 'sis', 'sisters', 'sister'], ['hijo', 'hija', 'son'],
    ['familia', 'family', 'fam'], ['perro', 'perrito', 'perrita', 'perra', 'mascota', 'dog', 'doggy', 'patita', 'patitas', 'huella', 'firulais'], ['gato', 'gatito', 'gatita', 'gata', 'michi', 'cat', 'gatos', 'gatitos'],
    ['corazon', 'corazones', 'heart', 'corazoncito'], ['>', 'amor', 'love', 'amar', 'te amo', 'i love u', 'l o v e'], ['estrella', 'estrellas', 'estrellita', 'star', 'stars'],
    ['mariposa', 'mariposas', 'butterfly'], ['>', 'flor', 'flores', 'florcita', 'flower', 'flowers', 'daisy', 'margarita', 'margaritas', 'girasol', 'orquidea', 'tulipanes'],
    ['>', 'suerte', 'lucky', 'fortuna', 'trebol', 'herradura', '7 de la suerte', 'ojo turco', 'pez de la suerte'], ['trebol', 'clover', 'trebolito'],
    ['>', 'viaje', 'viajes', 'viajar', 'travel', 'maleta', 'pasaporte', 'avion', 'bandera', 'manifestando'], ['>', 'playa', 'mar', 'verano', 'beach', 'concha', 'ola', 'surf', 'estrella de mar'],
    ['beso', 'besos', 'kiss', 'xoxo'], ['siempre', 'para siempre', 'forever'], ['juntos', 'juntas', 'together'], ['alma gemela', 'almas gemelas', 'soulmate', 'soul mate'],
    ['feliz', 'felicidad', 'happy'], ['sueno', 'suenos', 'sonar', 'dream'], ['luna', 'moon'], ['sol', 'sun'], ['>', 'noche', 'night', '00:00', 'medianoche'],
    ['>', 'musica', 'music', 'cancion', 'nota musical', 'guitarra', 'bateria', 'microfono', 'piano', 'cassette', 'cassete'], ['casete', 'cassette', 'cassete', 'cinta'],
    ['arana', 'spider', 'telarana'], ['mariquita', 'ladybug', 'chinita'], ['calavera', 'skull', 'craneo'], ['dinero', 'plata', 'cash', 'money', 'billete', 'bolsa de dinero'],
    ['>', 'carro', 'auto', 'coche', 'ferrari', 'bmw', 'mercedes', 'formula'], ['futbol', 'pelota', 'soccer', 'football'], ['cereza', 'cerezas', 'cherry', 'cherrys'], ['fresa', 'fresas', 'strawberry'],
    ['patineta', 'skate', 'skateboard'], ['paz', 'peace'], ['orgullo', 'pride', 'lgbt', 'lgbtq'], ['>', 'cruz', 'religion', 'fe', 'dios'], ['angel', 'alas', 'wings', 'angelito'],
    ['>', 'nieve', 'copo', 'snowflakes', 'navidad'], ['cisne', 'swan'], ['leopardo', 'cheetah', 'animal print'], ['lazo', 'mono', 'liston', 'bow', 'coquette'],
    ['graduacion', 'grado', 'egresada', 'promocion', 'promo'], ['medicina', 'doctora', 'doctor', 'enfermera', 'salud'], ['dientes', 'diente', 'dentista', 'odontologia', 'star tooth'],
    ['peru', 'peruana', 'peruano', 'bandera peruana'], ['londres', 'london', 'inglaterra'], ['paris', 'torre eiffel', 'francia'], ['japon', 'japan', 'monte fuji'], ['eeuu', 'usa', 'estados unidos', 'ee uu'],
    ['reina', 'queen', 'abeja reina'], ['abeja', 'bee'], ['fuego', 'llama', 'fire'], ['llave', 'key'], ['tortuga', 'turtle'], ['elefante', 'elefantito', 'elephant'], ['caballo', 'horse'],
    ['serpiente', 'snake', 'vibora', 'culebra'], ['pez', 'pescado', 'fish', 'pecera'], ['camara', 'foto', 'camera'], ['voley', 'voleibol', 'volleyball'], ['natacion', 'nadar', 'swimming'],
    ['moto', 'motocicleta'], ['amable', 'kind'], ['hermana mayor', 'big sis'], ['hermana menor', 'hermanita', 'little sis'], ['inicial', 'iniciales', 'letra', 'letras'],
    ['>', 'signo', 'zodiaco', 'horoscopo', 'aries', 'tauro', 'geminis', 'cancer', 'leo', 'virgo', 'libra', 'escorpio', 'sagitario', 'capricornio', 'acuario', 'piscis'],
    ['>', 'mes', 'meses', 'cumpleanos', 'cumple', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
    ['doble', 'dobles', 'largo', 'largos', 'cadena'], ['colgante', 'colgantes', 'dije', 'dijes'], ['dorado', 'dorados', 'oro', 'gold'], ['plateado', 'plateados', 'plata', 'silver'],
    ['rosa', 'rosado', 'rosada', 'pink'], ['negro', 'negra', 'dark', 'black'], ['azul', 'blue', 'celeste'], ['rojo', 'roja', 'red']
  ];
  var MAPA = {}; // término → lista de términos equivalentes
  // un grupo que empieza con '>' es de una sola vía: sus primeras palabras (hasta 3) llevan a todo el grupo, pero no al revés
  GRUPOS.forEach(function (g) {
    if (g[0] === '>') { g = g.slice(1); g.slice(0, 3).forEach(function (t) { (MAPA[t] = MAPA[t] || []).push.apply(MAPA[t], g); }); }
    else g.forEach(function (t) { (MAPA[t] = MAPA[t] || []).push.apply(MAPA[t], g); });
  });
  var FRASES = Object.keys(MAPA).filter(function (t) { return t.indexOf(' ') > 0; }).sort(function (a, b) { return b.length - a.length; });

  function dist(a, b, tope) { // distancia de edición con corte
    if (Math.abs(a.length - b.length) > tope) return tope + 1;
    var prev = [], i, j; for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) { var cur = [i], min = i;
      for (j = 1; j <= b.length; j++) { var c = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        cur[j] = c; if (c < min) min = c; }
      if (min > tope) return tope + 1; prev = cur; }
    return prev[b.length];
  }

  function crear(productos) {
    var idx = productos.map(function (p) { var d = par(p.n); return { p: p, t: ' ' + norm(p.n + ' ' + d.es + ' ' + (d.orig || '') + ' ' + (p.g || '') + (p.e === 2 ? ' doble' : '') + ' ' + (p.m || '')) + ' ' }; });
    var vocab = {}; idx.forEach(function (x) { x.t.trim().split(' ').forEach(function (w) { if (w.length > 2) vocab[w] = 1; }); });
    Object.keys(MAPA).forEach(function (t) { if (t.indexOf(' ') < 0) vocab[t] = 1; });
    var VOC = Object.keys(vocab);
    function tiene(x, term) { return x.t.indexOf(' ' + term) >= 0; }          // prefijo de palabra
    function exacto(x, term) { return x.t.indexOf(' ' + term + ' ') >= 0; }
    function partes(q) { // separa la consulta en frases conocidas y palabras
      var out = [], resto = ' ' + q + ' ';
      FRASES.forEach(function (f) { var i = resto.indexOf(' ' + f + ' '); if (i >= 0) { out.push(f); resto = resto.slice(0, i) + ' ' + resto.slice(i + f.length + 1); } });
      resto.trim().split(' ').forEach(function (w) { if (w && ['de', 'la', 'el', 'mi', 'para', 'un', 'una', 'con', 'y', 'los', 'las', 'del', 'charm', 'charms'].indexOf(w) < 0) out.push(w); });
      return out;
    }
    function porPartes(ps) {
      var directos = 0, uso = '', res = idx.map(function (x) {
        var pts = 0, dir = true, u = '';
        for (var i = 0; i < ps.length; i++) { var w = ps[i], ok = 0;
          if (exacto(x, w)) ok = 3; else if (w.length > 1 && tiene(x, w)) ok = 2;
          if (!ok && MAPA[w]) { for (var k = 0; k < MAPA[w].length; k++) { var s = MAPA[w][k]; if (s !== w && (exacto(x, s) || exacto(x, s + 's') || exacto(x, s + 'es'))) { ok = 1; dir = false; u = s; break; } } }
          if (!ok) return null; pts += ok; }
        if (dir) directos++;
        return { p: x.p, pts: pts + (x.p.d === false ? -0.5 : 0), u: u };
      }).filter(Boolean);
      res.sort(function (a, b) { return b.pts - a.pts; });
      if (res.length && !directos) { var us = {}; res.forEach(function (r) { us[r.u] = 1; }); uso = Object.keys(us).length > 2 ? '' : res[0].u; }
      return { items: res.map(function (r) { return r.p; }), directos: directos, uso: uso };
    }
    function corregir(w) { // la palabra del catálogo o del diccionario más parecida
      var tope = w.length <= 4 ? 1 : 2, mejor = null, dm = tope + 1;
      for (var i = 0; i < VOC.length; i++) { var v = VOC[i]; if (v[0] !== w[0] && w.length < 6) continue; var d = dist(w, v, tope); if (d < dm) { dm = d; mejor = v; if (d === 1) break; } }
      return mejor;
    }
    /* → { items, tipo: 'exacto'|'sinonimo'|'corregido'|'parecidos'|'nada', dijo, uso } */
    function buscar(q) {
      var n = norm(q); if (!n) return { items: [], tipo: 'nada', dijo: q };
      var ps = partes(n); if (!ps.length) ps = [n];
      var r = porPartes(ps);
      if (r.items.length) return { items: r.items, tipo: r.directos ? 'exacto' : 'sinonimo', dijo: q, uso: r.directos ? '' : r.uso };
      // error de tipeo: corrige cada palabra que no existe
      var corr = ps.map(function (w) { return vocab[w] || MAPA[w] ? w : (corregir(w) || w); });
      if (corr.join(' ') !== ps.join(' ')) { r = porPartes(corr); if (r.items.length) return { items: r.items, tipo: 'corregido', dijo: q, uso: corr.join(' ') }; }
      // los más parecidos: cualquiera de las palabras (o su corrección)
      var algunos = {}, lista = [];
      corr.concat(ps).forEach(function (w) { porPartes([w]).items.slice(0, 12).forEach(function (p) { if (!algunos[p.h]) { algunos[p.h] = 1; lista.push(p); } }); });
      return { items: lista.slice(0, 12), tipo: lista.length ? 'parecidos' : 'nada', dijo: q };
    }
    return { buscar: buscar };
  }
  window.LS_BUSCA = { crear: crear, par: par, norm: norm };
})();
