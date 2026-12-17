/* ============================================================
   DATOS LEGALES de la landing (páginas legales y Libro de Reclamaciones)
   NO editar a mano: el valor se pone en UN solo lugar,
   jumpseller/datos_legales.json, y se sincroniza con
     python3 jumpseller/reemplazar_marcadores.py --aplicar
   (ese script escribe este archivo y reemplaza los marcadores
   en las páginas de la landing y en jumpseller/paginas/*.html).

   - Mientras un valor siga como {RUC}, {RAZON_SOCIAL} o
     {CORREO_RECLAMOS}, la página muestra el marcador tal cual.
   - PARA_APROBAR: true  → aviso "PARA APROBAR POR LA CLIENTA"
     arriba de cada página legal. false → sin aviso.
   ============================================================ */
window.LS_LEGAL = {
  RUC: '{RUC}',
  RAZON_SOCIAL: '{RAZON_SOCIAL}',
  CORREO_RECLAMOS: '{CORREO_RECLAMOS}',
  DIRECCION: 'Jockey Plaza, Av. Javier Prado Este 4200, Santiago de Surco, 15023',
  PARA_APROBAR: true
};
