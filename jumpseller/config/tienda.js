/* ============================================================
   TIENDA · a dónde lleva el botón "Pagar con tarjeta"
   (migración de Shopify a Jumpseller, dic-2026)

   - tienda          "shopify"    → como siempre: el carrito de
                                    lovestories.com.pe (Shopify).
                     "jumpseller" → el "puente" de la tienda nueva:
                                    https://love-stories.jumpseller.com/?armar=ID:CANT,...
                                    Usa los IDs de config/ids-jumpseller.js
                                    (se regeneran con jumpseller/regenerar_ids.py).
   - urlJumpseller   dirección de la tienda nueva. En enero pasa a
                     ser https://lovestories.com.pe (cambio de dominio).

   Para probar sin cambiar este archivo, solo en esa visita:
     ...index.html?tienda=jumpseller   (o ?tienda=shopify para forzar)

   El día del cambio en vivo: pon tienda: 'jumpseller'.
   El demo público NO se sube con 'jumpseller' mientras la tienda
   nueva no esté abierta al público.
   ============================================================ */
window.LS_CONFIG = window.LS_CONFIG || {};
window.LS_CONFIG.tienda = {
  tienda: 'jumpseller',
  urlJumpseller: 'https://love-stories.jumpseller.com'
};
