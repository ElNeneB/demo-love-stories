/* ============================================================
   PAQUETES · menú de la isla
   Precios confirmados por la clienta (dic-2026):
   Unitario S/ 120: 1 pulsera con 4 charms premium + 1 colgante.
   Match S/ 235: 2 pulseras, cada una con 4 charms premium + 1 colgante.
   La regla es fija: los 4 primeros lugares son charms premium y el
   quinto SIEMPRE es un colgante.

   [PENDIENTE] Qué charms son "premium": el catálogo de la tienda
   no lo distingue. Mientras "premium" esté vacío, la web deja
   elegir cualquier charm de un eslabón que esté en stock.
   Para limitarlo, escribe aquí los códigos de los charms premium
   (el código es el final del link del producto en la tienda):
       premium: ['charm-ejemplo-uno', 'charm-ejemplo-dos'],
   Lo mismo con "colgantes" (vacío = todos los colgantes en stock):
   es la lista de la que se elige el quinto lugar.

   "bases" son los colores de pulsera que se ofrecen en el paquete.
   Si este archivo queda mal escrito, la web usa estos mismos
   valores de fábrica.
   ============================================================ */
window.LS_CONFIG = window.LS_CONFIG || {};
window.LS_CONFIG.paquetes = {
  lista: [
    { id: 'unitario', nombre: 'Paquete Unitario', precio: 120, pulseras: 1 },
    { id: 'match', nombre: 'Paquete Match', precio: 235, pulseras: 2 }
  ],
  premium: [],
  colgantes: [],
  bases: ['Plateado', 'Oro rosa', 'Oro mate', 'Oro brillante']
};
