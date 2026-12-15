/* Vista previa: comparar variantes. Sin parámetro se usa la "a". Se borra junto con las variantes que no se elijan.
   ?fondo=a|b|c  fondo de "Ven y ármala en persona"      ?paq=a|b|c  tarjetas de paquetes
   (v3.4: ?frases= e ?ig= ya no existen; quedó una versión de cada una. Las otras están en versiones/frases-propuestas/ e ig-propuestas/) */
(function () {
  var q = location.search, d = document.documentElement;
  function v(n) { return (q.match(new RegExp('[?&]' + n + '=([abc])')) || [])[1] || 'a'; }
  d.setAttribute('data-fondo', v('fondo')); d.setAttribute('data-paq', v('paq'));
})();
