/* ============================================================
   REGALOS · "¿Para quién es?"
   Aquí se eligen los regalos que la web sugiere para cada persona.
   Cada persona tiene varias PROPUESTAS; en la web se pasa de una
   a otra con las flechas, los puntitos o deslizando la etiqueta.

   Cómo cambiarlos:
   - "para"       = lo que dice la etiqueta después de "Para:".
   - "frase"      = la línea de abajo (si una propuesta no trae
                    la suya, se usa esta).
   - "propuestas" = la lista de regalos. Cada uno lleva:
       nombre  → el nombre corto del regalo (sale escrito a mano).
       frase   → (opcional) su propia línea de abajo.
       charms  → los charms, con su código: el final del link del
                 producto en la tienda:
                 lovestories.com.pe/products/ESTE-ES-EL-CODIGO
   - El total se calcula solo con los precios del catálogo.
   - No escribas cantidades en las frases ("tres charms…"):
     si uno se agota quedaría falsa.

   Si un charm se agota o ya no existe, la web lo salta sola.
   Si una propuesta se queda sin charms, no se muestra.
   Si este archivo queda mal escrito, la web usa la lista de fábrica.
   El de cumpleaños (mes + inicial) se arma solo: no va aquí.
   ============================================================ */
window.LS_CONFIG = window.LS_CONFIG || {};
window.LS_CONFIG.regalos = {
  mama: {
    para: 'mamá',
    frase: 'Charms que le dicen lo que a veces no le dices.',
    propuestas: [
      { nombre: 'Lo que no le dices',
        charms: ['charm-colgante-plateado-777-copia', 'charm-destello-coleccion-plateado-corazon-con-gemas-copia', 'charm-destello-coleccion-plateado-family'] },
      { nombre: 'Mamá dorada',
        frase: 'Su nombre en dorado y un corazón que cuelga.',
        charms: ['charm-colgante-dorado-mama', 'charm-coleccion-especial-i-love-my-mom', 'charm-colgante-dorado-corazon-rosado'] },
      { nombre: 'Toda la familia',
        frase: 'Para la que junta a todos en la mesa.',
        charms: ['charm-destello-coleccion-family-i-love-my-grandma-copia', 'charm-destello-coleccion-viaje-camara-copia-1', 'charm-destello-coleccion-plateado-flor'] }
    ]
  },
  amiga: {
    para: 'mi mejor amiga',
    frase: 'Uno para ti, otro para ella, y el de las dos.',
    propuestas: [
      { nombre: 'Mejores amigas',
        charms: ['charm-coleccion-blanco-shut-up-and-kiss-me-copia', 'charm-coleccion-plateado-to-the-moon-and-back-te-amo-hasta-la-luna-copia', 'charm-destello-coleccion-plateado-mariposa-con-gemas'] },
      { nombre: 'Hermanas de vida',
        frase: 'Para la que es familia aunque no lleve tu apellido.',
        charms: ['charm-destello-coleccion-plateado-sisters', 'charm-coleccion-swag-plateado-i-love-my-girls-copia', 'charm-destello-coleccion-plateado-luna-y-estrella'] },
      { nombre: 'Juntas a todo',
        frase: 'Para la de todos los planes.',
        charms: ['charm-coleccion-verde-liston-rosa-copia', 'charm-colgante-dorado-mariposa', 'charm-coleccion-plateado-liston'] }
    ]
  },
  pareja: {
    para: 'mi pareja',
    frase: 'Dos mitades con imán que juntas arman un corazón, y un para siempre.',
    propuestas: [
      { nombre: 'Mi otra mitad',
        charms: ['edicion-san-valentin-charm-colgante-mi-otra-mitad-plata-copia', 'edicion-san-valentin-charm-colgante-mi-otra-mitad-oro-copia-1', 'charm-destello-coleccion-plateado-forever-copia'] },
      { nombre: 'Juntos para siempre',
        frase: 'Un charm doble en dorado, un te amo y un corazón rojo.',
        charms: ['charm-doble-coleccion-oro-forever-together', 'charm-con-frase-i-love-u', 'charm-colgante-dorado-corazon-rojo'] },
      { nombre: 'Novio y novia en dorado',
        frase: 'Uno para cada muñeca, y la llave de su corazón.',
        charms: ['charm-coleccion-oro-i-love-my-boyfriend', 'charm-edicion-san-valentin-oroi-love-my-girlfriend', 'charm-colgante-plateado-mom-copia'] },
      { nombre: 'Hasta la luna, en plata',
        frase: 'Uno para cada muñeca, y hasta la luna de ida y vuelta.',
        charms: ['charm-edicion-san-valentin-plata-i-love-my-girlfriend-copia', 'charm-edicion-san-valentin-plata-i-love-my-girlfriendi-love-my-boyfriend-copia', 'charm-coleccion-plateado-to-the-moon-and-back-te-amo-hasta-la-luna'] }
    ]
  }
};
