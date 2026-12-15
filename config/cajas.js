/* ============================================================
   CAJAS · las dos fotos de "El regalo que sí va a usar"
   [PENDIENTE] Las fotos actuales son las cajas navideñas.
   Cuando tengan fotos de las cajas nuevas:

   1. Pásenle las fotos a Enrique. Él corre un solo comando
      (herramientas_v3/cambiar_cajas.sh) que las recorta y las
      deja en sitio/assets/cajas/ con el mismo nombre.
   2. Aquí solo se cambia el texto que describe cada foto
      (lo leen los lectores de pantalla y Google) y el color
      del fondo de esa parte: 'rojo', 'vino' o 'rosa'.
   ============================================================ */
window.LS_CONFIG = window.LS_CONFIG || {};
window.LS_CONFIG.cajas = {
  fondo: 'rojo',
  foto1: 'Manos acomodando una pila de cajas de regalo blancas y negras con estrellas y lazo rojo',
  foto2: 'Una mano junto a una caja de regalo con estrellas y lazo, sobre fondo rojo'
};
