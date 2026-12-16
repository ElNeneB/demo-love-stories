// IDs de la tienda Jumpseller por handle de Shopify (= permalink en Jumpseller).
// No editar a mano: se regenera con  python3 jumpseller/regenerar_ids.py <export_de_jumpseller.csv>
// Excepto "paquetes" y "cajaRegalo" (no salen del CSV): ponlos en jumpseller/ids_paquetes.json (manda) o aquí; el script los conserva.
//   forma: { "producto": ID, "variante": ID|null, "opcionTexto": { "id": ID_OPCION, "nombre": "Charms elegidos" } }  (null = solo WhatsApp)
// "notaArmador" (producto auxiliar con la nota del armador; misma forma): jumpseller/ids_nota_armador.json (manda) o aquí; null = el link va sin nota.
window.LS_IDS_JUMPSELLER = {
  "generado": "2026-12-16 15:53 desde export_desde_tienda.csv",
  "tienda": "https://love-stories.jumpseller.com",
  "paquetes": {
    "unitario": {
      "producto": 1235817170,
      "variante": null,
      "opcionTexto": {
        "id": 1617157,
        "nombre": "Charms elegidos"
      },
      "precio": 120,
      "permalink": "paquete-unitario"
    },
    "match": {
      "producto": 1235817189,
      "variante": null,
      "opcionTexto": {
        "id": 1617157,
        "nombre": "Charms elegidos"
      },
      "precio": 235,
      "permalink": "paquete-match"
    }
  },
  "cajaRegalo": null,
  "notaArmador": {
    "producto": 1235819850,
    "variante": null,
    "opcionTexto": {
      "id": 1617157,
      "nombre": "Charms elegidos"
    },
    "precio": 0,
    "permalink": "detalle-de-tu-pulsera"
  },
  "porHandle": {
    "charm-colgante-dorado-cangrejo-copia": {
      "producto": 1235812305,
      "variantes": {
        "55335524106424": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-alas-negras-copia": {
      "producto": 1235812307,
      "variantes": {
        "54008344838328": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-amarilla-red-sun": {
      "producto": 1235812304,
      "variantes": {
        "52286910693560": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-swag-flor-trebol": {
      "producto": 1235812309,
      "variantes": {
        "55325192487096": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-barcelona-copia": {
      "producto": 1235812311,
      "variantes": {
        "54008177950904": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateada-i-love-voley-copia": {
      "producto": 1235812313,
      "variantes": {
        "54095377006776": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-spider-copia": {
      "producto": 1235812316,
      "variantes": {
        "54007698030776": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plata-disruptivo": {
      "producto": 1235812318,
      "variantes": {
        "52496961274040": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-avion": {
      "producto": 1235812320,
      "variantes": {
        "55322772734136": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-estrella-3": {
      "producto": 1235812322,
      "variantes": {
        "55322448068792": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-mama": {
      "producto": 1235812324,
      "variantes": {
        "55322103873720": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-corazon-con-gemas": {
      "producto": 1235812326,
      "variantes": {
        "55322031816888": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-corazon-con-gemas-rojo": {
      "producto": 1235812328,
      "variantes": {
        "55321777799352": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-serpiente": {
      "producto": 1235812330,
      "variantes": {
        "55321699713208": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-mariposa-1": {
      "producto": 1235812332,
      "variantes": {
        "55321646366904": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-mariposa": {
      "producto": 1235812334,
      "variantes": {
        "55321540526264": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-lazo-con-gemas": {
      "producto": 1235812336,
      "variantes": {
        "55321432522936": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-corazon-con-alas": {
      "producto": 1235812338,
      "variantes": {
        "55321275531448": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-herradura-de-la-suerte": {
      "producto": 1235812340,
      "variantes": {
        "55321141739704": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-gemas-celestes": {
      "producto": 1235812342,
      "variantes": {
        "55320993988792": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-perlas": {
      "producto": 1235812344,
      "variantes": {
        "55320903254200": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-estrella-2": {
      "producto": 1235812346,
      "variantes": {
        "55320803606712": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-sol": {
      "producto": 1235812348,
      "variantes": {
        "55320690131128": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-cangrejo": {
      "producto": 1235812298,
      "variantes": {
        "55320473305272": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-estrella-de-mar": {
      "producto": 1235812351,
      "variantes": {
        "55320295112888": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-concha-de-mar-y-perla": {
      "producto": 1235812354,
      "variantes": {
        "55320130027704": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-corazon-lila-copia": {
      "producto": 1235812356,
      "variantes": {
        "55319188373688": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-corazon-rojo": {
      "producto": 1235812358,
      "variantes": {
        "55319185129656": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-corazon-rosado-copia": {
      "producto": 1235812361,
      "variantes": {
        "55319179395256": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-corazon-rosado": {
      "producto": 1235812363,
      "variantes": {
        "55319175889080": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-abstracto": {
      "producto": 1235812365,
      "variantes": {
        "55318374875320": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-corset": {
      "producto": 1235812367,
      "variantes": {
        "55318354460856": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-cisne": {
      "producto": 1235812369,
      "variantes": {
        "55318324969656": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-lazo-azul": {
      "producto": 1235812370,
      "variantes": {
        "55318294200504": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-star": {
      "producto": 1235812372,
      "variantes": {
        "55318278766776": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-dog-lover": {
      "producto": 1235812374,
      "variantes": {
        "55318234267832": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-flor": {
      "producto": 1235812377,
      "variantes": {
        "55318197469368": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-nana": {
      "producto": 1235812379,
      "variantes": {
        "55318162604216": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-go": {
      "producto": 1235812381,
      "variantes": {
        "55317192212664": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-swag-cheetah-chic": {
      "producto": 1235812383,
      "variantes": {
        "55297432682680": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-xoxo-cuadros-blanco-y-negro": {
      "producto": 1235812385,
      "variantes": {
        "55293934305464": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-cherrys-y-glitter": {
      "producto": 1235812387,
      "variantes": {
        "55293918937272": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-liston": {
      "producto": 1235812389,
      "variantes": {
        "55293904519352": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-gema-estrella-celeste": {
      "producto": 1235812391,
      "variantes": {
        "55293892493496": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-gema-estrella-holografica": {
      "producto": 1235812392,
      "variantes": {
        "55293858644152": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-gema-corazon-celeste": {
      "producto": 1235812394,
      "variantes": {
        "55293839409336": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-gema-corazon-holografica": {
      "producto": 1235812396,
      "variantes": {
        "55293826924728": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-gema-corazon-lila": {
      "producto": 1235812398,
      "variantes": {
        "55293814472888": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-and-y": {
      "producto": 1235812400,
      "variantes": {
        "55293795958968": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-arbol-de-la-vida": {
      "producto": 1235812402,
      "variantes": {
        "55293786783928": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-japan": {
      "producto": 1235812403,
      "variantes": {
        "55293751034040": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-lakers": {
      "producto": 1235812404,
      "variantes": {
        "55293743366328": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-formula-1-f1": {
      "producto": 1235812306,
      "variantes": {
        "55293737042104": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-amar": {
      "producto": 1235812308,
      "variantes": {
        "55293720690872": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-freedom-is-a-state-of-mind": {
      "producto": 1235812310,
      "variantes": {
        "55293701652664": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-la-noche-estrellada-copia": {
      "producto": 1235812312,
      "variantes": {
        "55293682811064": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-do-you-listen-to-girl-in-red": {
      "producto": 1235812314,
      "variantes": {
        "55293667639480": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-big-sis": {
      "producto": 1235812315,
      "variantes": {
        "55293653090488": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-little-sis": {
      "producto": 1235812317,
      "variantes": {
        "55293630513336": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-i-love-my-son-amo-a-mi-hijo": {
      "producto": 1235812319,
      "variantes": {
        "55293605314744": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-family-1": {
      "producto": 1235812321,
      "variantes": {
        "55293582966968": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-salud-medicina": {
      "producto": 1235812323,
      "variantes": {
        "55293568254136": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-sisters": {
      "producto": 1235812325,
      "variantes": {
        "55293556195512": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-pez-copia": {
      "producto": 1235812327,
      "variantes": {
        "54007278043320": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-family": {
      "producto": 1235812329,
      "variantes": {
        "55293510156472": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-flor": {
      "producto": 1235812331,
      "variantes": {
        "55293496099000": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-corazon-leopardo": {
      "producto": 1235812333,
      "variantes": {
        "55293483221176": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-doble-colgante-cadena-de-estrellas-1": {
      "producto": 1235812335,
      "variantes": {
        "55293466869944": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-doble-colgante-cadena-rosa": {
      "producto": 1235812297,
      "variantes": {
        "55293129064632": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-doble-colgante-cadena-de-estrellas": {
      "producto": 1235812337,
      "variantes": {
        "55293080436920": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-mariposa-con-gemas": {
      "producto": 1235812339,
      "variantes": {
        "55293053731000": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-luna-y-estrella": {
      "producto": 1235812341,
      "variantes": {
        "55293050814648": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-corona": {
      "producto": 1235812343,
      "variantes": {
        "55293031415992": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-patita-de-perro": {
      "producto": 1235812345,
      "variantes": {
        "55292940714168": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-peace-and-love": {
      "producto": 1235812347,
      "variantes": {
        "55292922134712": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-corazon-flechado": {
      "producto": 1235812349,
      "variantes": {
        "55292898148536": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-la-torre-eiffel": {
      "producto": 1235812350,
      "variantes": {
        "55292768714936": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-corazon": {
      "producto": 1235812352,
      "variantes": {
        "55292629876920": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-patita-de-perro": {
      "producto": 1235812353,
      "variantes": {
        "55292565225656": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-dorado-estrella": {
      "producto": 1235812355,
      "variantes": {
        "55292541108408": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-daisy-azul": {
      "producto": 1235812357,
      "variantes": {
        "55292506898616": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-london-londres": {
      "producto": 1235812359,
      "variantes": {
        "55292421832888": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-gatitos-ying-yang": {
      "producto": 1235812360,
      "variantes": {
        "55292329853112": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-dorado-pink-star": {
      "producto": 1235812362,
      "variantes": {
        "55292292595896": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-colgantes-estrella-de-mar-plateada-copia": {
      "producto": 1235812364,
      "variantes": {
        "52186757103800": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-angel-wings-alas-de-angel": {
      "producto": 1235812366,
      "variantes": {
        "54935434887352": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-alas-negras": {
      "producto": 1235812368,
      "variantes": {
        "54935372660920": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-plateada-guitarra-acustica-copia-1": {
      "producto": 1235812371,
      "variantes": {
        "54935333994680": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-fondo-de-estrellas": {
      "producto": 1235812373,
      "variantes": {
        "54935301128376": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-espiral-rosa-copia": {
      "producto": 1235812375,
      "variantes": {
        "54935261741240": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-corazon-con-gemas-copia": {
      "producto": 1235812376,
      "variantes": {
        "54935256301752": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-corazon-con-cuernos": {
      "producto": 1235812378,
      "variantes": {
        "54935250305208": null
      },
      "stock": 0,
      "disponible": false
    },
    "charm-coleccion-plateado-mariposas-en-fondo-negro": {
      "producto": 1235812380,
      "variantes": {
        "54935246143672": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-bolsa-de-dinero-copia": {
      "producto": 1235812382,
      "variantes": {
        "54007191961784": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-plateada-microfono-canto-copia": {
      "producto": 1235812384,
      "variantes": {
        "54935232839864": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-caballo": {
      "producto": 1235812386,
      "variantes": {
        "54935228612792": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-star": {
      "producto": 1235812388,
      "variantes": {
        "54935201939640": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-nota-musical-copia-1": {
      "producto": 1235812390,
      "variantes": {
        "54935164321976": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-forever-copia": {
      "producto": 1235812393,
      "variantes": {
        "54935084859576": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-flor-celeste-estilo-dark-copia": {
      "producto": 1235812395,
      "variantes": {
        "54935064084664": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-plateada-bateria-musical": {
      "producto": 1235812397,
      "variantes": {
        "54934994583736": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-lazos-en-fondo-negro-copia-1": {
      "producto": 1235812399,
      "variantes": {
        "54934962962616": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-angel-wings-alas-de-angel-copia": {
      "producto": 1235812401,
      "variantes": {
        "54934956081336": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-plateada-cassete": {
      "producto": 1235812405,
      "variantes": {
        "54934947037368": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-cute-calavera": {
      "producto": 1235812406,
      "variantes": {
        "54934843457720": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-flor-metalica": {
      "producto": 1235812407,
      "variantes": {
        "54934831235256": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-plateada-guitarra-electrica-copia": {
      "producto": 1235812408,
      "variantes": {
        "54934807773368": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-flor-fantasma": {
      "producto": 1235812409,
      "variantes": {
        "54934666051768": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-corazon-con-puas": {
      "producto": 1235812410,
      "variantes": {
        "54934620176568": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-plateada-teclado-piano-copia-1": {
      "producto": 1235812412,
      "variantes": {
        "54934610313400": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-star-tooth": {
      "producto": 1235812414,
      "variantes": {
        "54934563422392": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-i-lost-my-mind": {
      "producto": 1235812416,
      "variantes": {
        "54934504112312": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-plateada-guitarra-electrica-2": {
      "producto": 1235812418,
      "variantes": {
        "54934476783800": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado": {
      "producto": 1235812421,
      "variantes": {
        "54934460432568": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-alien": {
      "producto": 1235812423,
      "variantes": {
        "54934459809976": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-cassette-rojo": {
      "producto": 1235812426,
      "variantes": {
        "54934441459896": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-corazon-celeste-copia": {
      "producto": 1235812428,
      "variantes": {
        "54007202775224": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-carro-copia": {
      "producto": 1235812431,
      "variantes": {
        "54008292638904": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-arcoiris-pride-copia": {
      "producto": 1235812433,
      "variantes": {
        "55045486969016": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-gatitos-lovers": {
      "producto": 1235812435,
      "variantes": {
        "55045467406520": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-doble-coleccion-oro-forever-together": {
      "producto": 1235812438,
      "variantes": {
        "55044652826808": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-cisne": {
      "producto": 1235812440,
      "variantes": {
        "55043754098872": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-piedra-grande-azul-1": {
      "producto": 1235812442,
      "variantes": {
        "55043748921528": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-gema-corazon-lila-copia": {
      "producto": 1235812444,
      "variantes": {
        "54935350444216": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-banderas-dorado-francia-copia": {
      "producto": 1235812447,
      "variantes": {
        "54008337596600": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-banderas-dorado-inglaterra-copia": {
      "producto": 1235812450,
      "variantes": {
        "54008336908472": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-banderas-dorado-ee-uu-copia": {
      "producto": 1235812452,
      "variantes": {
        "54008336089272": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-banderas-dorado-brasil-copia": {
      "producto": 1235812454,
      "variantes": {
        "54008336023736": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-banderas-dorado-argentina-copia": {
      "producto": 1235812456,
      "variantes": {
        "54008335728824": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-barco-copia": {
      "producto": 1235812458,
      "variantes": {
        "54008335532216": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-banderas-ee-uu-copia": {
      "producto": 1235812460,
      "variantes": {
        "54008315183288": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-banderas-espana-copia": {
      "producto": 1235812463,
      "variantes": {
        "54008314921144": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-banderas-brasil-copia": {
      "producto": 1235812465,
      "variantes": {
        "54008300863672": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-banderas-argentina-copia": {
      "producto": 1235812467,
      "variantes": {
        "54008300437688": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-banderas-peru-copia": {
      "producto": 1235812469,
      "variantes": {
        "54008299946168": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-marino-copia-2": {
      "producto": 1235812472,
      "variantes": {
        "54008298930360": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-banderas-dorado-japon-copia": {
      "producto": 1235812474,
      "variantes": {
        "54008337727672": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorados-gatos-en-un-acuario-copia": {
      "producto": 1235812477,
      "variantes": {
        "54008317968568": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-luna-y-estrella-copia": {
      "producto": 1235812479,
      "variantes": {
        "54693773607096": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-luna-y-estrella": {
      "producto": 1235812481,
      "variantes": {
        "54693766791352": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-cherry": {
      "producto": 1235812483,
      "variantes": {
        "54693755748536": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-estrella": {
      "producto": 1235812485,
      "variantes": {
        "54693722357944": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-estrella-1": {
      "producto": 1235812487,
      "variantes": {
        "54693715804344": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-estrella": {
      "producto": 1235812489,
      "variantes": {
        "54692748296376": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-dorado-gema-celeste": {
      "producto": 1235812491,
      "variantes": {
        "54692573544632": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-dorado-gema-rosa-copia": {
      "producto": 1235812493,
      "variantes": {
        "54692569645240": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-gema-rosa": {
      "producto": 1235812495,
      "variantes": {
        "54692562763960": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-spider-copia-1": {
      "producto": 1235812497,
      "variantes": {
        "54692529963192": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado": {
      "producto": 1235812499,
      "variantes": {
        "54692523442360": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-cruz-religiosa-copia": {
      "producto": 1235812502,
      "variantes": {
        "54692520231096": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-cruz-religiosa": {
      "producto": 1235812503,
      "variantes": {
        "54692514922680": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-rosa-copia": {
      "producto": 1235812504,
      "variantes": {
        "54007276929208": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-signos-del-zodiaco-sagitario-copia-1": {
      "producto": 1235812505,
      "variantes": {
        "53978151092408": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-signos-del-zodiaco-sagitario-copia": {
      "producto": 1235812506,
      "variantes": {
        "53978150502584": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-signos-del-zodiaco-tauro-copia": {
      "producto": 1235812507,
      "variantes": {
        "53977522143416": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-signos-del-zodiaco-taura-copia": {
      "producto": 1235812508,
      "variantes": {
        "53977518801080": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-signos-del-zodiaco-aries-copia-1": {
      "producto": 1235812509,
      "variantes": {
        "53977510707384": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-signos-del-zodiaco-escorpio-copia": {
      "producto": 1235812510,
      "variantes": {
        "53977503137976": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-signos-del-zodiaco-geminis-copia": {
      "producto": 1235812511,
      "variantes": {
        "53977496420536": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-signos-del-zodiaco-aries-copia": {
      "producto": 1235812411,
      "variantes": {
        "53977494585528": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-signos-del-zodiaco-leo-copia": {
      "producto": 1235812413,
      "variantes": {
        "53977494192312": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-signos-del-zodiaco-camara-copia": {
      "producto": 1235812415,
      "variantes": {
        "53977493340344": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-trebol": {
      "producto": 1235812417,
      "variantes": {
        "54612383432888": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-dorado-kiss-me-copia": {
      "producto": 1235812419,
      "variantes": {
        "54008294342840": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-tortuga-copia": {
      "producto": 1235812420,
      "variantes": {
        "54008295260344": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-dorado-motocicleta": {
      "producto": 1235812422,
      "variantes": {
        "54533553946808": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-dorado-patitas": {
      "producto": 1235812424,
      "variantes": {
        "54533645828280": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-mar-copia": {
      "producto": 1235812425,
      "variantes": {
        "54008263016632": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-blanco-shut-up-and-kiss-me-copia": {
      "producto": 1235812427,
      "variantes": {
        "54106667647160": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-to-the-moon-and-back-te-amo-hasta-la-luna-copia": {
      "producto": 1235812429,
      "variantes": {
        "54106677477560": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-dorado-ojo-turco": {
      "producto": 1235812430,
      "variantes": {
        "54358384705720": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-plateado-orquidea-rosa": {
      "producto": 1235812432,
      "variantes": {
        "54533682757816": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-plateada-skateboard": {
      "producto": 1235812434,
      "variantes": {
        "54264184733880": null
      },
      "stock": null,
      "disponible": true
    },
    "edicion-san-valentin-charm-colgante-mi-otra-mitad-oro-copia-1": {
      "producto": 1235812436,
      "variantes": {
        "53789542252728": null
      },
      "stock": null,
      "disponible": true
    },
    "edicion-san-valentin-charm-colgante-mi-otra-mitad-plata-copia": {
      "producto": 1235812437,
      "variantes": {
        "53789542482104": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-estrella-copia": {
      "producto": 1235812439,
      "variantes": {
        "54007201530040": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-raqueta-de-tenis-copia": {
      "producto": 1235812441,
      "variantes": {
        "54007204774072": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-nota-musical-copia": {
      "producto": 1235812443,
      "variantes": {
        "54007190094008": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-zapatillas-de-ballet-copia": {
      "producto": 1235812445,
      "variantes": {
        "54007200612536": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-rosa-copia": {
      "producto": 1235812446,
      "variantes": {
        "54007276961976": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-perrito-de-globo-copia": {
      "producto": 1235812448,
      "variantes": {
        "54007277125816": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-huella-perruna-copia": {
      "producto": 1235812449,
      "variantes": {
        "54007277322424": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-dry-martini-copia": {
      "producto": 1235812451,
      "variantes": {
        "54007277355192": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-manifestando-viajes-copia": {
      "producto": 1235812453,
      "variantes": {
        "54007284105400": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-liston-copia": {
      "producto": 1235812455,
      "variantes": {
        "54007286038712": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-777-copia": {
      "producto": 1235812457,
      "variantes": {
        "54007411474616": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-mom-copia": {
      "producto": 1235812459,
      "variantes": {
        "54007425630392": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-dorado-llave-con-forma-de-corazon-copia": {
      "producto": 1235812461,
      "variantes": {
        "54007496212664": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-corazon-con-tulipanes-copia": {
      "producto": 1235812462,
      "variantes": {
        "54008292442296": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-abeja-copia": {
      "producto": 1235812464,
      "variantes": {
        "54008294998200": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-ferrari-copia": {
      "producto": 1235812466,
      "variantes": {
        "54008214225080": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-corazon-copia": {
      "producto": 1235812303,
      "variantes": {
        "54008292343992": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-anti-social-copia": {
      "producto": 1235812468,
      "variantes": {
        "54008296439992": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorado-cereza-copia": {
      "producto": 1235812470,
      "variantes": {
        "54008293064888": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-to-the-moon-and-back-te-amo-hasta-la-luna": {
      "producto": 1235812471,
      "variantes": {
        "54106673381560": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-meses-july-julio": {
      "producto": 1235812302,
      "variantes": {
        "54102566568120": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-mar-1": {
      "producto": 1235812473,
      "variantes": {
        "53877729820856": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorada-i-love-reading-copia": {
      "producto": 1235812475,
      "variantes": {
        "54095377924280": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorada-natacion-copia": {
      "producto": 1235812476,
      "variantes": {
        "54095377531064": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorada-you-are-worth-it-copia": {
      "producto": 1235812478,
      "variantes": {
        "54095377301688": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorada-bola-8-copia": {
      "producto": 1235812480,
      "variantes": {
        "54095377203384": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateada-raqueta-de-tenis-copia": {
      "producto": 1235812482,
      "variantes": {
        "54095377137848": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateada-sisterhood-copia": {
      "producto": 1235812484,
      "variantes": {
        "54095376384184": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateada-glam-girl-copia": {
      "producto": 1235812486,
      "variantes": {
        "54095106670776": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-colgante-plateado-corazon-copia-1": {
      "producto": 1235812488,
      "variantes": {
        "54095090811064": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-colgante-plateado-corazon-copia": {
      "producto": 1235812490,
      "variantes": {
        "54095087468728": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destello-plateado-estrella-rosada-copia-2": {
      "producto": 1235812492,
      "variantes": {
        "54094795112632": null
      },
      "stock": 0,
      "disponible": false
    },
    "charm-coleccion-destello-plateado-estrella-rosada-copia": {
      "producto": 1235812494,
      "variantes": {
        "54094745796792": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateada-gato-copia-2": {
      "producto": 1235812496,
      "variantes": {
        "54094449443000": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorada-zapatillas-de-ballet-copia": {
      "producto": 1235812498,
      "variantes": {
        "54091884036280": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateada-la-noche-estrellada-copia": {
      "producto": 1235812500,
      "variantes": {
        "54091880235192": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dorados-ruta-66-copia": {
      "producto": 1235812512,
      "variantes": {
        "54007913513144": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateados-estrellas-copia": {
      "producto": 1235812513,
      "variantes": {
        "54007881334968": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-motocicleta-copia": {
      "producto": 1235812514,
      "variantes": {
        "54007757832376": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-telarana-copia": {
      "producto": 1235812515,
      "variantes": {
        "54007727784120": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plateado-shit-happens-copia": {
      "producto": 1235812516,
      "variantes": {
        "54007669948600": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-plateado-murcielago-copia": {
      "producto": 1235812517,
      "variantes": {
        "54007633739960": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-edicion-san-valentin-soul-mate-copia": {
      "producto": 1235812295,
      "variantes": {
        "53993047949496": 124473730,
        "53993047982264": 124473731
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-oro-spider": {
      "producto": 1235812522,
      "variantes": {
        "52496926113976": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-de-playa-10": {
      "producto": 1235812524,
      "variantes": {
        "52014879834296": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-swag-pt-2": {
      "producto": 1235812526,
      "variantes": {
        "53877669363896": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-swag-pt-2-estrella-leopardo": {
      "producto": 1235812529,
      "variantes": {
        "53877674541240": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-swag-pt-2-manifest-it-baby-copia": {
      "producto": 1235812531,
      "variantes": {
        "53877673722040": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-swag-pt-2-patron-de-leopardo": {
      "producto": 1235812533,
      "variantes": {
        "53877667397816": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-mar-estrella-de-mar-turquesa-copia": {
      "producto": 1235812535,
      "variantes": {
        "53683230212280": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-mar-tortuga-verde": {
      "producto": 1235812537,
      "variantes": {
        "53683223855288": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-new-copia-1": {
      "producto": 1235812539,
      "variantes": {
        "53683203670200": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-new-copia": {
      "producto": 1235812541,
      "variantes": {
        "53683191742648": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-swag-seashell-and-pearl-copia": {
      "producto": 1235812543,
      "variantes": {
        "53683183452344": null
      },
      "stock": null,
      "disponible": true
    },
    "colgante-estrella-matching": {
      "producto": 1235812545,
      "variantes": {
        "53788902195384": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-z": {
      "producto": 1235812547,
      "variantes": {
        "53691090829496": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-y": {
      "producto": 1235812549,
      "variantes": {
        "53691068874936": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-x": {
      "producto": 1235812551,
      "variantes": {
        "53691068678328": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-w": {
      "producto": 1235812552,
      "variantes": {
        "53691051704504": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-v": {
      "producto": 1235812554,
      "variantes": {
        "53691047411896": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-t": {
      "producto": 1235812556,
      "variantes": {
        "53691029848248": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-s": {
      "producto": 1235812558,
      "variantes": {
        "53691022737592": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-r": {
      "producto": 1235812561,
      "variantes": {
        "53691015004344": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-o": {
      "producto": 1235812563,
      "variantes": {
        "53691002585272": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-m": {
      "producto": 1235812565,
      "variantes": {
        "53690979123384": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-l": {
      "producto": 1235812567,
      "variantes": {
        "53690955858104": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-k": {
      "producto": 1235812569,
      "variantes": {
        "53690952777912": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-j": {
      "producto": 1235812570,
      "variantes": {
        "53690936721592": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-i-copia": {
      "producto": 1235812573,
      "variantes": {
        "53690927612088": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-h": {
      "producto": 1235812575,
      "variantes": {
        "53690912669880": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-f": {
      "producto": 1235812577,
      "variantes": {
        "53690902380728": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-e": {
      "producto": 1235812579,
      "variantes": {
        "53690878066872": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-d": {
      "producto": 1235812581,
      "variantes": {
        "53690854932664": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-b-copia": {
      "producto": 1235812583,
      "variantes": {
        "53690842906808": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-b": {
      "producto": 1235812586,
      "variantes": {
        "53690829209784": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-iniciales-a": {
      "producto": 1235812300,
      "variantes": {
        "53690789068984": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-meses-december-diciembre": {
      "producto": 1235812588,
      "variantes": {
        "53690775797944": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-meses-november-noviembre": {
      "producto": 1235812590,
      "variantes": {
        "53690773831864": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-meses-october-octubre": {
      "producto": 1235812592,
      "variantes": {
        "53690764787896": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-meses-september-septiembre": {
      "producto": 1235812595,
      "variantes": {
        "53690722844856": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-meses-july-julio": {
      "producto": 1235812597,
      "variantes": {
        "53690690339000": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-meses-may-mayo-copia": {
      "producto": 1235812599,
      "variantes": {
        "53690644037816": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-meses-may-mayo": {
      "producto": 1235812601,
      "variantes": {
        "53690557366456": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-meses-april-abril": {
      "producto": 1235812603,
      "variantes": {
        "53690447364280": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-meses-march-marzo": {
      "producto": 1235812605,
      "variantes": {
        "53690444972216": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-meses-january-enero-copia": {
      "producto": 1235812607,
      "variantes": {
        "53690438910136": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-family-familia-copia": {
      "producto": 1235812609,
      "variantes": {
        "53683270680760": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-family-i-love-my-grandma-copia": {
      "producto": 1235812611,
      "variantes": {
        "53683269632184": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-viaje-camara-copia-1": {
      "producto": 1235812614,
      "variantes": {
        "53683267403960": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-viaje-oro-bandera-peruana-copia": {
      "producto": 1235812616,
      "variantes": {
        "53683265142968": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-viaje-plata-bandera-peruana-copia": {
      "producto": 1235812617,
      "variantes": {
        "53683263930552": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-swag-hottie-copia": {
      "producto": 1235812618,
      "variantes": {
        "53683255541944": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-viaje-camara": {
      "producto": 1235812619,
      "variantes": {
        "53683254722744": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-colgante-coleccion-mar-tortuga-marina-verde-copia-1": {
      "producto": 1235812620,
      "variantes": {
        "53683254558904": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-edicion-san-valentin-plata-i-love-my-girlfriend-copia": {
      "producto": 1235812521,
      "variantes": {
        "53683260096696": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-edicion-san-valentin-plata-i-love-my-girlfriendi-love-my-boyfriend-copia": {
      "producto": 1235812523,
      "variantes": {
        "53683259900088": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-oro-i-love-my-boyfriend": {
      "producto": 1235812525,
      "variantes": {
        "53683252330680": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-edicion-san-valentin-oroi-love-my-girlfriend": {
      "producto": 1235812527,
      "variantes": {
        "53683258327224": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-swag-plateado-i-love-my-girls-copia": {
      "producto": 1235812528,
      "variantes": {
        "53616427434168": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-swag-plateado-i-love-my-girls-copia": {
      "producto": 1235812530,
      "variantes": {
        "53616427466936": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-swag-plateado-patron-leopardo-blanco-y-negro-copia": {
      "producto": 1235812532,
      "variantes": {
        "53616427565240": null
      },
      "stock": null,
      "disponible": true
    },
    "pulsera-base-oro-clasico": {
      "producto": 1235812534,
      "variantes": {
        "53604499816632": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-base-oro-brillante-unitario": {
      "producto": 1235812536,
      "variantes": {
        "53604505223352": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-para-papa-3": {
      "producto": 1235812538,
      "variantes": {
        "53585335615672": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-para-papa-2": {
      "producto": 1235812540,
      "variantes": {
        "53585326735544": null
      },
      "stock": null,
      "disponible": true
    },
    "herramienta": {
      "producto": 1235812542,
      "variantes": {
        "53431729848504": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-especial-i-love-my-mom": {
      "producto": 1235812544,
      "variantes": {
        "52496787538104": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plata-cash": {
      "producto": 1235812546,
      "variantes": {
        "52496960946360": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-plata-ojo-turco-estrella": {
      "producto": 1235812548,
      "variantes": {
        "52496960880824": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-edicion-san-valentin-plata-mr-and-mrs": {
      "producto": 1235812550,
      "variantes": {
        "52496959275192": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-edicion-san-valentin-plata-pink-cluster": {
      "producto": 1235812553,
      "variantes": {
        "52496958783672": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-oro-good-night": {
      "producto": 1235812299,
      "variantes": {
        "52496932569272": null
      },
      "stock": 0,
      "disponible": false
    },
    "charm-coleccion-oro-black-and-white-tiles": {
      "producto": 1235812555,
      "variantes": {
        "52496927686840": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-oro-ola-de-mar": {
      "producto": 1235812557,
      "variantes": {
        "52496923132088": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-oro-stars": {
      "producto": 1235812559,
      "variantes": {
        "52496921591992": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-oro-dream": {
      "producto": 1235812560,
      "variantes": {
        "52496920510648": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-oro-huella-perruna": {
      "producto": 1235812562,
      "variantes": {
        "52496918675640": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-oro-l-o-v-e": {
      "producto": 1235812564,
      "variantes": {
        "52496907567288": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-oro-gema-azul": {
      "producto": 1235812566,
      "variantes": {
        "52496906387640": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-oro-gema-corazon-blanco": {
      "producto": 1235812568,
      "variantes": {
        "52496906125496": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-oro-mercedes": {
      "producto": 1235812571,
      "variantes": {
        "52496905666744": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-oro-bmw": {
      "producto": 1235812572,
      "variantes": {
        "52496905240760": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-oro-ladybug": {
      "producto": 1235812574,
      "variantes": {
        "52496905207992": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-oro-mariposa-azul": {
      "producto": 1235812576,
      "variantes": {
        "52496904519864": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-oro-bolsa-de-dinero": {
      "producto": 1235812578,
      "variantes": {
        "52496903438520": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-destello-coleccion-oro-patita": {
      "producto": 1235812580,
      "variantes": {
        "52496899899576": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-base-plata-unitario": {
      "producto": 1235812582,
      "variantes": {
        "52496779378872": null
      },
      "stock": null,
      "disponible": true
    },
    "pulsera-plata": {
      "producto": 1235812301,
      "variantes": {
        "52494399668408": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dark-cruz-copia": {
      "producto": 1235812584,
      "variantes": {
        "52286916526264": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-flor-flores-rojas": {
      "producto": 1235812585,
      "variantes": {
        "52286916919480": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-flor-flores-verdes": {
      "producto": 1235812587,
      "variantes": {
        "52286916985016": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-flor-flores-rosa-palo": {
      "producto": 1235812589,
      "variantes": {
        "52286917050552": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-corazon-rosado": {
      "producto": 1235812591,
      "variantes": {
        "52286728077496": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-corazon-ambar": {
      "producto": 1235812593,
      "variantes": {
        "52286841192632": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-piedra-grande-azul": {
      "producto": 1235812594,
      "variantes": {
        "52286856593592": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-piedra-grande-roasdo": {
      "producto": 1235812596,
      "variantes": {
        "52286867046584": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-corazon-ambar-1": {
      "producto": 1235812598,
      "variantes": {
        "52286875467960": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-orquidea-rosa": {
      "producto": 1235812600,
      "variantes": {
        "52286887821496": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-orquidea-rosa-1": {
      "producto": 1235812602,
      "variantes": {
        "52286896242872": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-be-kind": {
      "producto": 1235812604,
      "variantes": {
        "52286901682360": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-patitas": {
      "producto": 1235812606,
      "variantes": {
        "52286903222456": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-playa": {
      "producto": 1235812608,
      "variantes": {
        "52286912200888": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-arcoiris-1": {
      "producto": 1235812610,
      "variantes": {
        "52286916165816": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-arcoiris-3": {
      "producto": 1235812612,
      "variantes": {
        "52286916427960": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-dark-cruz": {
      "producto": 1235812613,
      "variantes": {
        "52286916493496": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-trebol-azul-version-plata": {
      "producto": 1235812615,
      "variantes": {
        "52286723817656": null
      },
      "stock": null,
      "disponible": true
    },
    "conector-para-apple-watch": {
      "producto": 1235812296,
      "variantes": {
        "52224415563960": 124473732,
        "52224415596728": 124473733
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-piedra-blanca-copia": {
      "producto": 1235812621,
      "variantes": {
        "52205576224952": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-piedra-blanca-con-oro-copia": {
      "producto": 1235812622,
      "variantes": {
        "52205575930040": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-corazon-blanco-copia": {
      "producto": 1235812623,
      "variantes": {
        "52205574619320": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-tren-copia": {
      "producto": 1235812624,
      "variantes": {
        "52205572325560": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-corazon-copia": {
      "producto": 1235812625,
      "variantes": {
        "52205572063416": null
      },
      "stock": null,
      "disponible": true
    },
    "charm-coleccion-destellos-estrella-copia-2": {
      "producto": 1235812626,
      "variantes": {
        "52205571932344": null
      },
      "stock": null,
      "disponible": true
    }
  }
};
