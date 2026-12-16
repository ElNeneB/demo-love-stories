/* ============================================================
   PAQUETES · menú de la isla
   Regla de la tienda (dic-2026):
   Cada pulsera del paquete tiene 18 eslabones: 13 eslabones
   lisos de base + 5 charms a elección.
   Unitario S/ 120: 1 pulsera.
   Match S/ 235: 2 pulseras, cada una con sus 5 charms y su
   propio color de base.
   El colgante es opcional: como máximo 1 por pulsera.
   Los charms se eligen entre todo el catálogo de la web que
   esté en stock. No entran los agotados ni los dobles o cadenas
   que ocupan 2 espacios.

   Qué puedes cambiar aquí sin tocar el código:
   - lista          nombre y precio de cada paquete.
   - eslabones      eslabones de cada pulsera (lisos + charms).
   - charms         cuántos charms lleva cada pulsera.
   - lisos          solo informativo: eslabones - charms.
   - maxColgantes   colgantes permitidos por pulsera (0 = ninguno).
   - dobles         false = los dobles y cadenas no entran.
                    [PENDIENTE] La web todavía no arma dobles
                    dentro del paquete: déjalo en false hasta que
                    la tienda confirme si entran.
   - munecaHasta    talla máxima de muñeca del paquete, en cm.
   - munecas        medidas del selector "Centímetros de tu muñeca"
                    de cada pulsera (hasta munecaHasta). Es opcional:
                    si no elige, el pedido dice "muñeca hasta 16 cm".
   - bases          colores de base que se ofrecen.
   - soloEstos      vacío = todo el catálogo en stock. Para
                    limitarlo, escribe los códigos de los charms
                    (el final del link del producto en la tienda).
   - escena         charms de las pulseras de muestra de la
                    animación y de las tarjetas, de izquierda a
                    derecha (2, el colgante al medio, y 2). Si uno
                    se agota, la web pone otro real en su lugar.

   Si este archivo queda mal escrito, la web usa estos mismos
   valores de fábrica.
   ============================================================ */
window.LS_CONFIG = window.LS_CONFIG || {};
window.LS_CONFIG.paquetes = {
  lista: [
    { id: 'unitario', nombre: 'Paquete Unitario', precio: 120, pulseras: 1 },
    { id: 'match', nombre: 'Paquete Match', precio: 235, pulseras: 2 }
  ],
  eslabones: 18,
  lisos: 13,
  charms: 5,
  maxColgantes: 1,
  dobles: false,
  munecaHasta: 16,
  munecas: [14, 15, 16],
  bases: ['Plateada', 'Dorada'],
  soloEstos: [],
  escena: {
    uno: ['charm-destello-coleccion-plateado-gema-corazon-holografica', 'charm-coleccion-roja-mariposa-copia', 'charm-destello-coleccion-plateado-gema-corazon-lila', 'charm-coleccion-flor-flores-rosa-palo'],
    unoColgante: 'charm-colgante-plateado-cherry',
    dos: ['charm-coleccion-amarilla-red-sun', 'charm-destello-coleccion-oro-mariposa-azul', 'charm-destello-coleccion-dorado-gema-rosa-copia', 'charm-destello-coleccion-plateado-star'],
    dosColgante: 'charm-colgante-dorado-corazon-rosado'
  }
};
