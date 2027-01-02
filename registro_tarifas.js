/* ============================================================
   REGISTRO DE TARIFAS INTERACTIVAS
   Aquí se apuntan los proveedores y sus modelos.
   - Para AÑADIR un modelo: se añade una línea en "modelos" del proveedor
     (y se suben a GitHub su fichero catalogo_*.js y su carpeta de imágenes).
   - precioPunto / dtoMax son solo valores POR DEFECTO: la página los
     sustituye por los de Proveedores (proveedores.html) cuando los lee.
   ============================================================ */
/* PROVEEDORES DE MUEBLES: los que se ven en la primera casilla de la cabecera.
   Todos los demás proveedores salen en "Proveedor: Tapicería y Descanso".
   Para pasar un proveedor a Muebles, añade su número a esta lista. */
const GRUPO_MUEBLES = ["655", "883", "8158", "3085", "508", "330", "419", "678", "684", "689", "779", "818", "827", "907", "985", "1010", "1299", "2108", "8194", "9076"];
const GRUPO_DESCANSO = ["254", "772", "918", "5014", "8119", "8122", "8175", "985D", "1032", "3069", "1299C"];

const REGISTRO_TARIFAS = {
  "8194": {
    nombre: "8194-Famunorte",
    precioPunto: 3.34, dtoMax: 20,
    modelos: [
      {cod:"NATI", nombre:"NATI", script:"catalogo_nati.js", variable:"CATALOGO_NATI", carpeta:"img8194", color:"#1a6b2a", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/8194/NATI%202.0%20%28DEFINITIVO%29%20%281%29.pdf"},
      {cod:"ALBA", nombre:"ALBA", script:"catalogo_alba.js", variable:"CATALOGO_ALBA", carpeta:"imgALBA", color:"#003580", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/8194/MOD-ALBA_FAMUNORTE_ligero.pdf"}
    ]
  },
  "7022": {
    nombre: "7022 · Tapizados Mayor",
    precioPunto: 2.90, dtoMax: 25,
    desplegable: true,
    modelos: [
      {cod:"AKUA", nombre:"7022-AKUA", script:"tarifas_7022/catalogo_7022_akua.js", variable:"CATALOGO_7022_AKUA", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"BUTACA-450", nombre:"7022-BUTACA-450", script:"tarifas_7022/catalogo_7022_butaca_450.js", variable:"CATALOGO_7022_BUTACA_450", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"BUTACA-500", nombre:"7022-BUTACA-500", script:"tarifas_7022/catalogo_7022_butaca_500.js", variable:"CATALOGO_7022_BUTACA_500", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"CITY", nombre:"7022-CITY", script:"tarifas_7022/catalogo_7022_city.js", variable:"CATALOGO_7022_CITY", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"COJINES", nombre:"7022-COJINES", script:"tarifas_7022/catalogo_7022_cojines.js", variable:"CATALOGO_7022_COJINES", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"ELI", nombre:"7022-ELI", script:"tarifas_7022/catalogo_7022_eli.js", variable:"CATALOGO_7022_ELI", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"ESTELA", nombre:"7022-ESTELA", script:"tarifas_7022/catalogo_7022_estela.js", variable:"CATALOGO_7022_ESTELA", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"FENDY", nombre:"7022-FENDY", script:"tarifas_7022/catalogo_7022_fendy.js", variable:"CATALOGO_7022_FENDY", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"GEO", nombre:"7022-GEO", script:"tarifas_7022/catalogo_7022_geo.js", variable:"CATALOGO_7022_GEO", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"GIO", nombre:"7022-GIO", script:"tarifas_7022/catalogo_7022_gio.js", variable:"CATALOGO_7022_GIO", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"KENZO", nombre:"7022-KENZO", script:"tarifas_7022/catalogo_7022_kenzo.js", variable:"CATALOGO_7022_KENZO", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"KUORE", nombre:"7022-KUORE", script:"tarifas_7022/catalogo_7022_kuore.js", variable:"CATALOGO_7022_KUORE", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"LOTUS", nombre:"7022-LOTUS", script:"tarifas_7022/catalogo_7022_lotus.js", variable:"CATALOGO_7022_LOTUS", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"MAGNUM", nombre:"7022-MAGNUM", script:"tarifas_7022/catalogo_7022_magnum.js", variable:"CATALOGO_7022_MAGNUM", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"MARTINA", nombre:"7022-MARTINA", script:"tarifas_7022/catalogo_7022_martina.js", variable:"CATALOGO_7022_MARTINA", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"NINA", nombre:"7022-NINA", script:"tarifas_7022/catalogo_7022_nina.js", variable:"CATALOGO_7022_NINA", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"NOA", nombre:"7022-NOA", script:"tarifas_7022/catalogo_7022_noa.js", variable:"CATALOGO_7022_NOA", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"PETIT", nombre:"7022-PETIT", script:"tarifas_7022/catalogo_7022_petit.js", variable:"CATALOGO_7022_PETIT", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"POLO", nombre:"7022-POLO", script:"tarifas_7022/catalogo_7022_polo.js", variable:"CATALOGO_7022_POLO", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"PREMIUM", nombre:"7022-PREMIUM", script:"tarifas_7022/catalogo_7022_premium.js", variable:"CATALOGO_7022_PREMIUM", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"SENSE", nombre:"7022-SENSE", script:"tarifas_7022/catalogo_7022_sense.js", variable:"CATALOGO_7022_SENSE", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"TICO", nombre:"7022-TICO", script:"tarifas_7022/catalogo_7022_tico.js", variable:"CATALOGO_7022_TICO", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"TOMMY", nombre:"7022-TOMMY", script:"tarifas_7022/catalogo_7022_tommy.js", variable:"CATALOGO_7022_TOMMY", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"TOPO", nombre:"7022-TOPO", script:"tarifas_7022/catalogo_7022_topo.js", variable:"CATALOGO_7022_TOPO", carpeta:"tarifas_7022/img", color:"#455a64"},
      {cod:"TRIANA", nombre:"7022-TRIANA", script:"tarifas_7022/catalogo_7022_triana.js", variable:"CATALOGO_7022_TRIANA", carpeta:"tarifas_7022/img", color:"#455a64"}
    ]
  },
  "7022_CAMAS": {
    nombre: "7022-Camas Mayor",
    precioPunto: 2.91, dtoMax: 20,
    desplegable: true,
    modelos: [
      {cod:"AMORE", nombre:"CAMAS-AMORE", script:"tarifas_camas7022/catalogo_camas7022_amore.js", variable:"CATALOGO_CAMAS7022_AMORE", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"CHANNEL", nombre:"CAMAS-CHANNEL", script:"tarifas_camas7022/catalogo_camas7022_channel.js", variable:"CATALOGO_CAMAS7022_CHANNEL", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"FENDY", nombre:"CAMAS-FENDY", script:"tarifas_camas7022/catalogo_camas7022_fendy.js", variable:"CATALOGO_CAMAS7022_FENDY", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"GEO", nombre:"CAMAS-GEO", script:"tarifas_camas7022/catalogo_camas7022_geo.js", variable:"CATALOGO_CAMAS7022_GEO", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"GIO", nombre:"CAMAS-GIO", script:"tarifas_camas7022/catalogo_camas7022_gio.js", variable:"CATALOGO_CAMAS7022_GIO", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"KIMI", nombre:"CAMAS-KIMI", script:"tarifas_camas7022/catalogo_camas7022_kimi.js", variable:"CATALOGO_CAMAS7022_KIMI", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"LOTUS-5-MAX", nombre:"CAMAS-LOTUS-5-MAX", script:"tarifas_camas7022/catalogo_camas7022_lotus_5_max.js", variable:"CATALOGO_CAMAS7022_LOTUS_5_MAX", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"LYRA", nombre:"CAMAS-LYRA", script:"tarifas_camas7022/catalogo_camas7022_lyra.js", variable:"CATALOGO_CAMAS7022_LYRA", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"MAGNUM", nombre:"CAMAS-MAGNUM", script:"tarifas_camas7022/catalogo_camas7022_magnum.js", variable:"CATALOGO_CAMAS7022_MAGNUM", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"MARTINA", nombre:"CAMAS-MARTINA", script:"tarifas_camas7022/catalogo_camas7022_martina.js", variable:"CATALOGO_CAMAS7022_MARTINA", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"PARIS", nombre:"CAMAS-PARIS", script:"tarifas_camas7022/catalogo_camas7022_paris.js", variable:"CATALOGO_CAMAS7022_PARIS", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"PETIT", nombre:"CAMAS-PETIT", script:"tarifas_camas7022/catalogo_camas7022_petit.js", variable:"CATALOGO_CAMAS7022_PETIT", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"TOPO", nombre:"CAMAS-TOPO", script:"tarifas_camas7022/catalogo_camas7022_topo.js", variable:"CATALOGO_CAMAS7022_TOPO", carpeta:"tarifas_camas7022/img", color:"#6d4c41"},
      {cod:"TRIANA", nombre:"CAMAS-TRIANA", script:"tarifas_camas7022/catalogo_camas7022_triana.js", variable:"CATALOGO_CAMAS7022_TRIANA", carpeta:"tarifas_camas7022/img", color:"#6d4c41"}
    ]
  },
  "7042": {
    nombre: "7042-Ibercam",
    precioPunto: 4.90, dtoMax: 25,
    desplegable: true,
    modelos: [
      {cod:"CASTELLON", nombre:"IBERCAM-CASTELLON", script:"tarifas_ibercam7042/catalogo_ibercam7042_castellon.js", variable:"CATALOGO_IBERCAM7042_CASTELLON", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"CLOE", nombre:"IBERCAM-CLOE", script:"tarifas_ibercam7042/catalogo_ibercam7042_cloe.js", variable:"CATALOGO_IBERCAM7042_CLOE", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"DANTE", nombre:"IBERCAM-DANTE", script:"tarifas_ibercam7042/catalogo_ibercam7042_dante.js", variable:"CATALOGO_IBERCAM7042_DANTE", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"EVA", nombre:"IBERCAM-EVA", script:"tarifas_ibercam7042/catalogo_ibercam7042_eva.js", variable:"CATALOGO_IBERCAM7042_EVA", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"EVA-H2", nombre:"IBERCAM-EVA-H2", script:"tarifas_ibercam7042/catalogo_ibercam7042_eva_h2.js", variable:"CATALOGO_IBERCAM7042_EVA_H2", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"FRIDA", nombre:"IBERCAM-FRIDA", script:"tarifas_ibercam7042/catalogo_ibercam7042_frida.js", variable:"CATALOGO_IBERCAM7042_FRIDA", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"INDIANA", nombre:"IBERCAM-INDIANA", script:"tarifas_ibercam7042/catalogo_ibercam7042_indiana.js", variable:"CATALOGO_IBERCAM7042_INDIANA", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"KALA", nombre:"IBERCAM-KALA", script:"tarifas_ibercam7042/catalogo_ibercam7042_kala.js", variable:"CATALOGO_IBERCAM7042_KALA", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"LELA", nombre:"IBERCAM-LELA", script:"tarifas_ibercam7042/catalogo_ibercam7042_lela.js", variable:"CATALOGO_IBERCAM7042_LELA", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"MAE", nombre:"IBERCAM-MAE", script:"tarifas_ibercam7042/catalogo_ibercam7042_mae.js", variable:"CATALOGO_IBERCAM7042_MAE", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"MAGGIE", nombre:"IBERCAM-MAGGIE", script:"tarifas_ibercam7042/catalogo_ibercam7042_maggie.js", variable:"CATALOGO_IBERCAM7042_MAGGIE", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"NAOMI", nombre:"IBERCAM-NAOMI", script:"tarifas_ibercam7042/catalogo_ibercam7042_naomi.js", variable:"CATALOGO_IBERCAM7042_NAOMI", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"OLIVIA", nombre:"IBERCAM-OLIVIA", script:"tarifas_ibercam7042/catalogo_ibercam7042_olivia.js", variable:"CATALOGO_IBERCAM7042_OLIVIA", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"SCARLETT", nombre:"IBERCAM-SCARLETT", script:"tarifas_ibercam7042/catalogo_ibercam7042_scarlett.js", variable:"CATALOGO_IBERCAM7042_SCARLETT", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"SIMONE", nombre:"IBERCAM-SIMONE", script:"tarifas_ibercam7042/catalogo_ibercam7042_simone.js", variable:"CATALOGO_IBERCAM7042_SIMONE", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"SYLVIA", nombre:"IBERCAM-SYLVIA", script:"tarifas_ibercam7042/catalogo_ibercam7042_sylvia.js", variable:"CATALOGO_IBERCAM7042_SYLVIA", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"VALENCIA", nombre:"IBERCAM-VALENCIA", script:"tarifas_ibercam7042/catalogo_ibercam7042_valencia.js", variable:"CATALOGO_IBERCAM7042_VALENCIA", carpeta:"tarifas_ibercam7042/img", color:"#00796b"},
      {cod:"VALENTINA", nombre:"IBERCAM-VALENTINA", script:"tarifas_ibercam7042/catalogo_ibercam7042_valentina.js", variable:"CATALOGO_IBERCAM7042_VALENTINA", carpeta:"tarifas_ibercam7042/img", color:"#00796b"}
    ]
  },
  "425": {
    nombre: "425-Pedro Ortiz",
    precioPunto: 4.44, dtoMax: 25,
    desplegable: true,
    modelos: [
      {cod:"ALICE", nombre:"ORTIZ-ALICE", script:"tarifas_ortiz425/catalogo_ortiz425_alice.js", variable:"CATALOGO_ORTIZ425_ALICE", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"ALOHA", nombre:"ORTIZ-ALOHA", script:"tarifas_ortiz425/catalogo_ortiz425_aloha.js", variable:"CATALOGO_ORTIZ425_ALOHA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"AMY", nombre:"ORTIZ-AMY", script:"tarifas_ortiz425/catalogo_ortiz425_amy.js", variable:"CATALOGO_ORTIZ425_AMY", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"ANABEL", nombre:"ORTIZ-ANABEL", script:"tarifas_ortiz425/catalogo_ortiz425_anabel.js", variable:"CATALOGO_ORTIZ425_ANABEL", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"ANGELA", nombre:"ORTIZ-ANGELA", script:"tarifas_ortiz425/catalogo_ortiz425_angela.js", variable:"CATALOGO_ORTIZ425_ANGELA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"ARENAS", nombre:"ORTIZ-ARENAS", script:"tarifas_ortiz425/catalogo_ortiz425_arenas.js", variable:"CATALOGO_ORTIZ425_ARENAS", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"ARIEL", nombre:"ORTIZ-ARIEL", script:"tarifas_ortiz425/catalogo_ortiz425_ariel.js", variable:"CATALOGO_ORTIZ425_ARIEL", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"ARIZONA", nombre:"ORTIZ-ARIZONA", script:"tarifas_ortiz425/catalogo_ortiz425_arizona.js", variable:"CATALOGO_ORTIZ425_ARIZONA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"AVANTI", nombre:"ORTIZ-AVANTI", script:"tarifas_ortiz425/catalogo_ortiz425_avanti.js", variable:"CATALOGO_ORTIZ425_AVANTI", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"BALTICO", nombre:"ORTIZ-BALTICO", script:"tarifas_ortiz425/catalogo_ortiz425_baltico.js", variable:"CATALOGO_ORTIZ425_BALTICO", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"BAREIN", nombre:"ORTIZ-BAREIN", script:"tarifas_ortiz425/catalogo_ortiz425_barein.js", variable:"CATALOGO_ORTIZ425_BAREIN", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"BETA", nombre:"ORTIZ-BETA", script:"tarifas_ortiz425/catalogo_ortiz425_beta.js", variable:"CATALOGO_ORTIZ425_BETA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"BJORN", nombre:"ORTIZ-BJORN", script:"tarifas_ortiz425/catalogo_ortiz425_bjorn.js", variable:"CATALOGO_ORTIZ425_BJORN", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"BRIGITTE", nombre:"ORTIZ-BRIGITTE", script:"tarifas_ortiz425/catalogo_ortiz425_brigitte.js", variable:"CATALOGO_ORTIZ425_BRIGITTE", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"CESAR", nombre:"ORTIZ-CESAR", script:"tarifas_ortiz425/catalogo_ortiz425_cesar.js", variable:"CATALOGO_ORTIZ425_CESAR", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"CINTHIA", nombre:"ORTIZ-CINTHIA", script:"tarifas_ortiz425/catalogo_ortiz425_cinthia.js", variable:"CATALOGO_ORTIZ425_CINTHIA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"COJINES", nombre:"ORTIZ-COJINES", script:"tarifas_ortiz425/catalogo_ortiz425_cojines.js", variable:"CATALOGO_ORTIZ425_COJINES", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"DALLAS", nombre:"ORTIZ-DALLAS", script:"tarifas_ortiz425/catalogo_ortiz425_dallas.js", variable:"CATALOGO_ORTIZ425_DALLAS", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"DALMATA", nombre:"ORTIZ-DALMATA", script:"tarifas_ortiz425/catalogo_ortiz425_dalmata.js", variable:"CATALOGO_ORTIZ425_DALMATA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"DINO", nombre:"ORTIZ-DINO", script:"tarifas_ortiz425/catalogo_ortiz425_dino.js", variable:"CATALOGO_ORTIZ425_DINO", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"ELVAS", nombre:"ORTIZ-ELVAS", script:"tarifas_ortiz425/catalogo_ortiz425_elvas.js", variable:"CATALOGO_ORTIZ425_ELVAS", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"EROS", nombre:"ORTIZ-EROS", script:"tarifas_ortiz425/catalogo_ortiz425_eros.js", variable:"CATALOGO_ORTIZ425_EROS", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"ETHEL", nombre:"ORTIZ-ETHEL", script:"tarifas_ortiz425/catalogo_ortiz425_ethel.js", variable:"CATALOGO_ORTIZ425_ETHEL", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"EVELIN", nombre:"ORTIZ-EVELIN", script:"tarifas_ortiz425/catalogo_ortiz425_evelin.js", variable:"CATALOGO_ORTIZ425_EVELIN", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"GAMMA", nombre:"ORTIZ-GAMMA", script:"tarifas_ortiz425/catalogo_ortiz425_gamma.js", variable:"CATALOGO_ORTIZ425_GAMMA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"IFNI", nombre:"ORTIZ-IFNI", script:"tarifas_ortiz425/catalogo_ortiz425_ifni.js", variable:"CATALOGO_ORTIZ425_IFNI", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"INDI", nombre:"ORTIZ-INDI", script:"tarifas_ortiz425/catalogo_ortiz425_indi.js", variable:"CATALOGO_ORTIZ425_INDI", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"INGRID", nombre:"ORTIZ-INGRID", script:"tarifas_ortiz425/catalogo_ortiz425_ingrid.js", variable:"CATALOGO_ORTIZ425_INGRID", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"ISABEL", nombre:"ORTIZ-ISABEL", script:"tarifas_ortiz425/catalogo_ortiz425_isabel.js", variable:"CATALOGO_ORTIZ425_ISABEL", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"ISI", nombre:"ORTIZ-ISI", script:"tarifas_ortiz425/catalogo_ortiz425_isi.js", variable:"CATALOGO_ORTIZ425_ISI", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"KENT", nombre:"ORTIZ-KENT", script:"tarifas_ortiz425/catalogo_ortiz425_kent.js", variable:"CATALOGO_ORTIZ425_KENT", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"KIRA", nombre:"ORTIZ-KIRA", script:"tarifas_ortiz425/catalogo_ortiz425_kira.js", variable:"CATALOGO_ORTIZ425_KIRA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"LITTLE", nombre:"ORTIZ-LITTLE", script:"tarifas_ortiz425/catalogo_ortiz425_little.js", variable:"CATALOGO_ORTIZ425_LITTLE", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"MAYA-RECTO", nombre:"ORTIZ-MAYA-RECTO", script:"tarifas_ortiz425/catalogo_ortiz425_maya_brazo_recto.js", variable:"CATALOGO_ORTIZ425_MAYA_BRAZO_RECTO", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"MAYA-SIESTA", nombre:"ORTIZ-MAYA-SIESTA", script:"tarifas_ortiz425/catalogo_ortiz425_maya_brazo_siesta.js", variable:"CATALOGO_ORTIZ425_MAYA_BRAZO_SIESTA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"MELANI", nombre:"ORTIZ-MELANI", script:"tarifas_ortiz425/catalogo_ortiz425_melani.js", variable:"CATALOGO_ORTIZ425_MELANI", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"MICHIGAN", nombre:"ORTIZ-MICHIGAN", script:"tarifas_ortiz425/catalogo_ortiz425_michigan.js", variable:"CATALOGO_ORTIZ425_MICHIGAN", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"MINI", nombre:"ORTIZ-MINI", script:"tarifas_ortiz425/catalogo_ortiz425_mini.js", variable:"CATALOGO_ORTIZ425_MINI", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"MIRELLA", nombre:"ORTIZ-MIRELLA", script:"tarifas_ortiz425/catalogo_ortiz425_mirella.js", variable:"CATALOGO_ORTIZ425_MIRELLA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"NANA", nombre:"ORTIZ-NANA", script:"tarifas_ortiz425/catalogo_ortiz425_nana.js", variable:"CATALOGO_ORTIZ425_NANA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"NERO", nombre:"ORTIZ-NERO", script:"tarifas_ortiz425/catalogo_ortiz425_nero.js", variable:"CATALOGO_ORTIZ425_NERO", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"NOA", nombre:"ORTIZ-NOA", script:"tarifas_ortiz425/catalogo_ortiz425_noa.js", variable:"CATALOGO_ORTIZ425_NOA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"OLGA", nombre:"ORTIZ-OLGA", script:"tarifas_ortiz425/catalogo_ortiz425_olga.js", variable:"CATALOGO_ORTIZ425_OLGA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"ONDA", nombre:"ORTIZ-ONDA", script:"tarifas_ortiz425/catalogo_ortiz425_onda.js", variable:"CATALOGO_ORTIZ425_ONDA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"PADUA", nombre:"ORTIZ-PADUA", script:"tarifas_ortiz425/catalogo_ortiz425_padua.js", variable:"CATALOGO_ORTIZ425_PADUA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"PALMA", nombre:"ORTIZ-PALMA", script:"tarifas_ortiz425/catalogo_ortiz425_palma.js", variable:"CATALOGO_ORTIZ425_PALMA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"PAU", nombre:"ORTIZ-PAU", script:"tarifas_ortiz425/catalogo_ortiz425_pau.js", variable:"CATALOGO_ORTIZ425_PAU", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"PIXEL", nombre:"ORTIZ-PIXEL", script:"tarifas_ortiz425/catalogo_ortiz425_pixel.js", variable:"CATALOGO_ORTIZ425_PIXEL", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"POUFFS", nombre:"ORTIZ-POUFFS", script:"tarifas_ortiz425/catalogo_ortiz425_pouffs.js", variable:"CATALOGO_ORTIZ425_POUFFS", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"RENE", nombre:"ORTIZ-RENE", script:"tarifas_ortiz425/catalogo_ortiz425_rene.js", variable:"CATALOGO_ORTIZ425_RENE", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"SINES", nombre:"ORTIZ-SINES", script:"tarifas_ortiz425/catalogo_ortiz425_sines.js", variable:"CATALOGO_ORTIZ425_SINES", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"SIRA", nombre:"ORTIZ-SIRA", script:"tarifas_ortiz425/catalogo_ortiz425_sira.js", variable:"CATALOGO_ORTIZ425_SIRA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"TERUEL", nombre:"ORTIZ-TERUEL", script:"tarifas_ortiz425/catalogo_ortiz425_teruel.js", variable:"CATALOGO_ORTIZ425_TERUEL", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"TESSA", nombre:"ORTIZ-TESSA", script:"tarifas_ortiz425/catalogo_ortiz425_tessa.js", variable:"CATALOGO_ORTIZ425_TESSA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"TREVI", nombre:"ORTIZ-TREVI", script:"tarifas_ortiz425/catalogo_ortiz425_trevi.js", variable:"CATALOGO_ORTIZ425_TREVI", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"VEGA", nombre:"ORTIZ-VEGA", script:"tarifas_ortiz425/catalogo_ortiz425_vega.js", variable:"CATALOGO_ORTIZ425_VEGA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"VIANA", nombre:"ORTIZ-VIANA", script:"tarifas_ortiz425/catalogo_ortiz425_viana.js", variable:"CATALOGO_ORTIZ425_VIANA", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"VISEU", nombre:"ORTIZ-VISEU", script:"tarifas_ortiz425/catalogo_ortiz425_viseu.js", variable:"CATALOGO_ORTIZ425_VISEU", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"VIVIAN", nombre:"ORTIZ-VIVIAN", script:"tarifas_ortiz425/catalogo_ortiz425_vivian.js", variable:"CATALOGO_ORTIZ425_VIVIAN", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"WEST", nombre:"ORTIZ-WEST", script:"tarifas_ortiz425/catalogo_ortiz425_west.js", variable:"CATALOGO_ORTIZ425_WEST", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"},
      {cod:"ZEUS", nombre:"ORTIZ-ZEUS", script:"tarifas_ortiz425/catalogo_ortiz425_zeus.js", variable:"CATALOGO_ORTIZ425_ZEUS", carpeta:"tarifas_ortiz425/img", color:"#8d5a2b"}
    ]
  },
  "1014": {
    nombre: "1014-Soriano Martinez",
    precioPunto: 2.91, dtoMax: 25,
    desplegable: true,
    modelos: [
      {cod:"924", nombre:"MOD. 924", script:"tarifas_1014/catalogo_1014_924.js", variable:"CATALOGO_1014_924", carpeta:"tarifas_1014/img", color:"#5d4037"},
      {cod:"LEO", nombre:"LEO", script:"tarifas_1014/catalogo_1014_leo.js", variable:"CATALOGO_1014_LEO", carpeta:"tarifas_1014/img", color:"#5d4037"},
      {cod:"MONACO", nombre:"MÓNACO", script:"tarifas_1014/catalogo_1014_monaco.js", variable:"CATALOGO_1014_MONACO", carpeta:"tarifas_1014/img", color:"#5d4037"}
    ]
  },
  "4028": {
    nombre: "4028-Referenzza",
    precioPunto: 3.02, dtoMax: 25,
    desplegable: true,
    modelos: [
      {cod:"ARKO", nombre:"REFERENZZA-ARKO", script:"tarifas_4028/catalogo_4028_arko.js", variable:"CATALOGO_4028_ARKO", carpeta:"tarifas_4028/img", color:"#c2185b"},
      {cod:"DIAMOND", nombre:"REFERENZZA-DIAMOND", script:"tarifas_4028/catalogo_4028_diamond.js", variable:"CATALOGO_4028_DIAMOND", carpeta:"tarifas_4028/img", color:"#c2185b"},
      {cod:"EVEREST", nombre:"REFERENZZA-EVEREST", script:"tarifas_4028/catalogo_4028_everest.js", variable:"CATALOGO_4028_EVEREST", carpeta:"tarifas_4028/img", color:"#c2185b"},
      {cod:"HAWAII", nombre:"REFERENZZA-HAWAII", script:"tarifas_4028/catalogo_4028_hawaii.js", variable:"CATALOGO_4028_HAWAII", carpeta:"tarifas_4028/img", color:"#c2185b"},
      {cod:"HIMALAYA", nombre:"REFERENZZA-HIMALAYA", script:"tarifas_4028/catalogo_4028_himalaya.js", variable:"CATALOGO_4028_HIMALAYA", carpeta:"tarifas_4028/img", color:"#c2185b"},
      {cod:"LYRA", nombre:"REFERENZZA-LYRA", script:"tarifas_4028/catalogo_4028_lyra.js", variable:"CATALOGO_4028_LYRA", carpeta:"tarifas_4028/img", color:"#c2185b"},
      {cod:"MYKONOS", nombre:"REFERENZZA-MYKONOS", script:"tarifas_4028/catalogo_4028_mykonos.js", variable:"CATALOGO_4028_MYKONOS", carpeta:"tarifas_4028/img", color:"#c2185b"},
      {cod:"SAHARA", nombre:"REFERENZZA-SAHARA", script:"tarifas_4028/catalogo_4028_sahara.js", variable:"CATALOGO_4028_SAHARA", carpeta:"tarifas_4028/img", color:"#c2185b"},
      {cod:"VENTO", nombre:"REFERENZZA-VENTO", script:"tarifas_4028/catalogo_4028_vento.js", variable:"CATALOGO_4028_VENTO", carpeta:"tarifas_4028/img", color:"#c2185b"}
    ]
  },
  "419": {
    nombre: "419-Ramis",
    precioPunto: 0, dtoMax: 0,
    desplegable: true,
    modelos: [
      {cod:"DUNA", nombre:"DUNA (salones y dormitorios)", script:"tarifas_419/catalogo_419_duna.js", variable:"CATALOGO_419_DUNA", carpeta:"tarifas_419/img", color:"#6d4c41", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/419/Salones%20y%20Dormitorios%20DUNA-2026.pdf"},
      {cod:"KRONOS-SALONES", nombre:"KRONOS 5 · SALONES", script:"tarifas_419/catalogo_419_kronos_salones.js", variable:"CATALOGO_419_KRONOS_SALONES", carpeta:"tarifas_419/img", color:"#6d4c41", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/419/Salones%20KRONOS.5%202026.pdf"},
      {cod:"KRONOS-DORMITORIOS", nombre:"KRONOS 5 · DORMITORIOS", script:"tarifas_419/catalogo_419_kronos_dormitorios.js", variable:"CATALOGO_419_KRONOS_DORMITORIOS", carpeta:"tarifas_419/img", color:"#6d4c41", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/419/Dormitorios%20KRONOS.5%202026.pdf"},
      {cod:"MESAS", nombre:"MESAS.2 (comedor y centro)", script:"tarifas_419/catalogo_419_mesas.js", variable:"CATALOGO_419_MESAS", carpeta:"tarifas_419/img", color:"#6d4c41", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/419/MESAS.2%202026.pdf"},
      {cod:"RECIBIDORES", nombre:"RECIBIDORES", script:"tarifas_419/catalogo_419_recibidores.js", variable:"CATALOGO_419_RECIBIDORES", carpeta:"tarifas_419/img", color:"#6d4c41", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/419/Cat%C3%A1logo%20RECIBIDORES%202024.pdf"},
      {cod:"OTTO-SALONES", nombre:"OTTO · SALONES", script:"tarifas_419/catalogo_419_otto.js", variable:"CATALOGO_419_OTTO", carpeta:"tarifas_419/img", color:"#6d4c41", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/419/Salones%20OTTO%202024.pdf"},
      {cod:"BLOCK-SALONES", nombre:"BLOCK.2 · SALONES", script:"tarifas_419/catalogo_419_block.js", variable:"CATALOGO_419_BLOCK", carpeta:"tarifas_419/img", color:"#6d4c41", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/419/Salones%20BLOCK.2%202024.pdf"},
      {cod:"NEO4-SALONES", nombre:"NEO.4 · SALONES", script:"tarifas_419/catalogo_419_neo4.js", variable:"CATALOGO_419_NEO4", carpeta:"tarifas_419/img", color:"#6d4c41", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/419/Cat%C3%A1logo%20Salones%20Neo.4.pdf"}
    ]
  },
  "678": {
    nombre: "678-Fabri-Kit",
    precioPunto: 0.81, dtoMax: 20,
    desplegable: true,
    guia: [{"t": "Creta Top · Características generales y colores", "img": "tarifas_678/img/ct6_006.jpg"}, {"t": "Creta Top · Colores y simbología · Tapizados velvet", "img": "tarifas_678/img/ct6_007.jpg"}, {"t": "Creta Top · Tiradores", "img": "tarifas_678/img/ct6_008.jpg"}, {"t": "Creta Top · Puertas batientes: modelos", "img": "tarifas_678/img/ct6_009.jpg"}, {"t": "Creta Top · Puertas correderas: modelos", "img": "tarifas_678/img/ct6_010.jpg"}, {"t": "Creta Top · Laterales y niveladores de armario", "img": "tarifas_678/img/ct6_011.jpg"}, {"t": "Creta Top · Medidas especiales y tableros a medida", "img": "tarifas_678/img/ct6_012.jpg"}, {"t": "Creta Top · Cómo hacer un pedido", "img": "tarifas_678/img/ct6_013.jpg"}, {"t": "Creta Top · Cómo hacer un pedido de armario", "img": "tarifas_678/img/ct6_014.jpg"}, {"t": "Creta Top · Esquema modelo de puertas", "img": "tarifas_678/img/ct6_074.jpg"}, {"t": "Creta Top · Puertas y laterales de armario", "img": "tarifas_678/img/ct6_075.jpg"}, {"t": "Creta Top · Posición tirador puerta RAW", "img": "tarifas_678/img/ct6_076.jpg"}, {"t": "Creta Top · Posición tirador puerta TED", "img": "tarifas_678/img/ct6_077.jpg"}, {"t": "Creta Top · Puerta luna exterior y lateral", "img": "tarifas_678/img/ct6_078.jpg"}],
    opciones: {"guiaTab": 0, "sets": {"LB": ["BLANCO MATE", "ALBO", "CALIFORNIA", "NATURALE", "NOCE SABI"], "LCC": [{"grupo": "Colores base", "items": ["BLANCO MATE", "ALBO", "CALIFORNIA", "NATURALE", "NOCE SABI"]}, {"grupo": "Colores combinación", "items": ["VAIVÉN", "RAYADO", "MOON", "BOCAMINA", "IRIS", "LAVA"]}], "LP": [{"grupo": "Colores base", "items": ["BLANCO MATE", "ALBO", "CALIFORNIA", "NATURALE", "NOCE SABI"]}, {"grupo": "Colores combinación", "items": ["VAIVÉN", "RAYADO", "MOON", "BOCAMINA", "IRIS", "LAVA"]}, {"grupo": "Tapizado velvet", "items": ["PETRA", "ÁGATA", "JADE", "ÓNIX"]}], "LTIR": ["DOT", "LESS", "PLUS", "RAW", "TED", "ÚÑERO", "RAW L"], "LCT": ["Blanco", "Plateado", "Grafito"]}},
    modelos: [
      {cod:"CRETATOPIDX", nombre:"CRETA TOP V6 · Índice (pulsa para ir a la página)", script:"tarifas_678/catalogo_678_cretatopidx.js", variable:"CATALOGO_678_CRETATOPIDX", carpeta:"tarifas_678/img", color:"#8d3b00", dto:25, guiaTab:0, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/678/CR_TOP_V6_Dormitorios_ligero.pdf"},
      {cod:"CRETATOPGUIA", nombre:"CRETA TOP V6 · Guía: colores, tiradores, puertas", script:"tarifas_678/catalogo_678_cretatopguia.js", variable:"CATALOGO_678_CRETATOPGUIA", carpeta:"tarifas_678/img", color:"#8d3b00", dto:25, guiaTab:0, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/678/CR_TOP_V6_Dormitorios_ligero.pdf"},
      {cod:"CRETATOP", nombre:"CRETA TOP V6", script:"tarifas_678/catalogo_678_cretatop.js", variable:"CATALOGO_678_CRETATOP", carpeta:"tarifas_678/img", color:"#8d3b00", precioPunto:0.81, dto:25, guiaTab:0, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/678/CR_TOP_V6_Dormitorios_ligero.pdf"},
      {cod:"JUNIOR", nombre:"JUNIOR", script:"tarifas_678/catalogo_678_junior.js", variable:"CATALOGO_678_JUNIOR", carpeta:"tarifas_678/img", color:"#e65100", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/678/Cat%C3%A1logo%20ampliaci%C3%B3n%20Junior%20v%206.1%20reducido.pdf"},
      {cod:"COMPOSICIONES", nombre:"COMPOSICIONES", script:"tarifas_678/catalogo_678_composiciones.js", variable:"CATALOGO_678_COMPOSICIONES", carpeta:"tarifas_678/img", color:"#e65100", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/678/Cat%C3%A1logo%20ampliaci%C3%B3n%20Junior%20v%206.1%20reducido.pdf"},
      {cod:"GENESIS", nombre:"GÉNESIS LINE", script:"tarifas_678/catalogo_678_genesis.js", variable:"CATALOGO_678_GENESIS", carpeta:"tarifas_678/img", color:"#e65100", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/678/Cat%C3%A1logo%20Gnesis%20Line%20v.7-reducido.pdf"},
      {cod:"CRETA", nombre:"CRETA BASIC V7", script:"tarifas_678/catalogo_678_creta.js", variable:"CATALOGO_678_CRETA", carpeta:"tarifas_678/img", color:"#e65100", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/678/Cat%C3%A1logo%20Creta%20Basic%20v.7-reducido.pdf"},
      {cod:"CUBIKA", nombre:"CUBIKA BOLD V.7", script:"tarifas_678/catalogo_678_cubika.js", variable:"CATALOGO_678_CUBIKA", carpeta:"tarifas_678/img", color:"#e65100", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/678/Salon_678_Top.pdf"},
      {cod:"NODUS", nombre:"NODUS (mesas)", script:"tarifas_678/catalogo_678_nodus.js", variable:"CATALOGO_678_NODUS", carpeta:"tarifas_678/img", color:"#e65100", catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/678/Cat%C3%A1logo%20NODUS_BAJA.pdf"}
    ]
  },
  "827": {
    nombre: "827-Salcedo",
    precioPunto: 2.40, dtoMax: 25,
    desplegable: true,
    guia: [{"t": "Eco2 · Características generales y acabado", "img": "tarifas_827/img/eco2_04.jpg"}, {"t": "Eco2 · Puertas y cristales", "img": "tarifas_827/img/eco2_05.jpg"}, {"t": "Eco2 · Condiciones de uso y seguridad", "img": "tarifas_827/img/eco2_06.jpg"}, {"t": "Eco2 · Cortes especiales y tableros a medida", "img": "tarifas_827/img/eco2_07.jpg"}, {"t": "Aire · Acabados y telas", "img": "tarifas_827/img/aire_02.jpg"}, {"t": "Aire · Características generales", "img": "tarifas_827/img/aire_03.jpg"}, {"t": "Aire · Iluminación, zócalos y patas", "img": "tarifas_827/img/aire_04.jpg"}, {"t": "Aire · Zócalos, patas y seguridad", "img": "tarifas_827/img/aire_05.jpg"}, {"t": "Aire · Cortes especiales y tableros a medida", "img": "tarifas_827/img/aire_06.jpg"}, {"t": "Aire · Condiciones generales", "img": "tarifas_827/img/aire_75.jpg"}, {"t": "Eden · Colores, acabados y tiradores", "img": "tarifas_827/img/eden_05.jpg"}, {"t": "Eden · Puertas y cristales", "img": "tarifas_827/img/eden_06.jpg"}, {"t": "Eden · Sillas, iluminación y seguridad", "img": "tarifas_827/img/eden_07.jpg"}, {"t": "Eden · Cortes especiales y tableros a medida", "img": "tarifas_827/img/eden_08.jpg"}, {"t": "Eden · Información para hacer un pedido", "img": "tarifas_827/img/eden_12.jpg"}, {"t": "Eden · Condiciones generales", "img": "tarifas_827/img/eden_49.jpg"}, {"t": "Parma · Tiradores y colores (fotos)", "img": "tarifas_827/img/parma_tiradores.jpg"}, {"t": "Parma · Telas Macan 01 · 17 · 91 (fotos)", "img": "tarifas_827/img/parma_telas.jpg"}, {"t": "Parma · Características generales y tiradores", "img": "tarifas_827/img/parma_02.jpg"}, {"t": "Parma · Guía rápida de presupuestos", "img": "tarifas_827/img/parma_04.jpg"}, {"t": "Parma · Cortes especiales y tableros a medida", "img": "tarifas_827/img/parma_03.jpg"}, {"t": "Parma · Acabados (Nogal, Blanco y telas)", "img": "tarifas_827/img/parma_46.jpg"}, {"t": "Parma · Condiciones generales", "img": "tarifas_827/img/parma_47.jpg"}],
    opciones: {"guiaTab": 0, "sets": {"PA_COL": ["Nogal", "Blanco"], "PA_TIP": ["Tirador 1 (por defecto)", "Tirador 2"], "PA_TMT": ["Dorado", "Plata", "Antracita"], "PA_TEL": ["Macan 01", "Macan 17", "Macan 91"], "PA_DET": ["Oro", "Plata"], "PA_PAT": ["Dorado", "Plata", "Antracita"], "PA_BA": ["Blanco", "Antracita"], "PA_P_624210": ["180 cm (ref. 624210)", "190 cm (ref. 624211)"], "PA_P_624212": ["180 cm (ref. 624212)", "190 cm (ref. 624213)"], "PA_P_624214": ["180 cm (ref. 624214)", "190 cm (ref. 624215)"], "PA_P_624216": ["180 cm (ref. 624216)", "190 cm (ref. 624217)"], "PA_P_624234": ["180 cm (ref. 624234)", "190 cm (ref. 624235)"], "PA_P_624236": ["180 cm (ref. 624236)", "190 cm (ref. 624237)"], "PA_P_624220": ["180 cm (ref. 624220)", "190 cm (ref. 624221)"], "PA_P_624222": ["180 cm (ref. 624222)", "190 cm (ref. 624223)"], "PA_P_624224": ["180 cm (ref. 624224)", "190 cm (ref. 624225)"], "PA_P_624226": ["180 cm (ref. 624226)", "190 cm (ref. 624227)"], "PA_P_624228": ["180 cm (ref. 624228)", "190 cm (ref. 624229)"], "PA_P_624238": ["180 cm (ref. 624238)", "190 cm (ref. 624239)"], "PA_P_624218": ["180 cm (ref. 624218)", "190 cm (ref. 624219)"], "PA_P_624244": ["180 cm (ref. 624244)", "190 cm (ref. 624245)"], "PA_P_624246": ["180 cm (ref. 624246)", "190 cm (ref. 624247)"], "PA_P_36254065": ["Blanco (ref. 36254065)", "Negro (ref. 36254070)"], "PA_P_36254061": ["Blanco (ref. 36254061)", "Negro (ref. 36254069)"], "PA_P_624300": ["Derecha (ref. 624300)", "Izquierda (ref. 624301)"], "PA_P_624302": ["Derecha (ref. 624302)", "Izquierda (ref. 624303)"], "CR": ["Transparente (por defecto)", "Mate"], "EDEN_TIR": ["Perla (por defecto)", "Negro", "Madera (Nature)"], "EDEN_ENC": ["Perla (por defecto)", "Nature"], "EDEN_EST": ["Perla (por defecto)", "Nature"], "EDEN_CRI0": ["Transparente (por defecto)", "Dunas"], "EDEN_PN": ["Perla (por defecto)", "Negro"], "EDEN_PNN": ["Perla (por defecto)", "Nature", "Negro"], "EDEN_ALU_50_3": ["Ninguna", "1 puerta de aluminio (+50 pts)", "2 puertas de aluminio (+100 pts)", "3 puertas de aluminio (+150 pts)"], "EDEN_ALU_50_4": ["Ninguna", "1 puerta de aluminio (+50 pts)", "2 puertas de aluminio (+100 pts)", "3 puertas de aluminio (+150 pts)", "4 puertas de aluminio (+200 pts)"], "EDEN_ALU_50_2": ["Ninguna", "1 puerta de aluminio (+50 pts)", "2 puertas de aluminio (+100 pts)"], "EDEN_ALU_55_3": ["Ninguna", "1 puerta de aluminio (+55 pts)", "2 puertas de aluminio (+110 pts)", "3 puertas de aluminio (+165 pts)"], "EDEN_ALU_55_4": ["Ninguna", "1 puerta de aluminio (+55 pts)", "2 puertas de aluminio (+110 pts)", "3 puertas de aluminio (+165 pts)", "4 puertas de aluminio (+220 pts)"], "EDEN_ALU_55_2": ["Ninguna", "1 puerta de aluminio (+55 pts)", "2 puertas de aluminio (+110 pts)"], "EDEN_ALU_75_2": ["Ninguna", "1 puerta de aluminio (+75 pts)", "2 puertas de aluminio (+150 pts)"], "EDEN_ALU_75_3": ["Ninguna", "1 puerta de aluminio (+75 pts)", "2 puertas de aluminio (+150 pts)", "3 puertas de aluminio (+225 pts)"], "EDEN_ALU_75_4": ["Ninguna", "1 puerta de aluminio (+75 pts)", "2 puertas de aluminio (+150 pts)", "3 puertas de aluminio (+225 pts)", "4 puertas de aluminio (+300 pts)"], "EDEN_VIT_1_12_67_79": ["Transparente (por defecto)", "Dunas (+12 pts)", "Marco aluminio en 1 puerta, cristal transparente (+67 pts)", "Marco aluminio en 1 puerta, cristal dunas (+91 pts)"], "EDEN_VIT_1_11_64_71": ["Transparente (por defecto)", "Dunas (+11 pts)", "Marco aluminio en 1 puerta, cristal transparente (+64 pts)", "Marco aluminio en 1 puerta, cristal dunas (+82 pts)"], "EDEN_VIT_2_20_66_73": ["Transparente (por defecto)", "Dunas (+20 pts)", "Marco aluminio en 1 puerta, cristal transparente (+66 pts)", "Marco aluminio en 1 puerta, cristal dunas (+93 pts)", "Marco aluminio en 2 puertas, cristal transparente (+132 pts)", "Marco aluminio en 2 puertas, cristal dunas (+166 pts)"], "EDEN_VIT0_13": ["Transparente (por defecto)", "Dunas (+13 pts)"], "EDEN_VIT_2_24_67_79": ["Transparente (por defecto)", "Dunas (+24 pts)", "Marco aluminio en 1 puerta, cristal transparente (+67 pts)", "Marco aluminio en 1 puerta, cristal dunas (+103 pts)", "Marco aluminio en 2 puertas, cristal transparente (+134 pts)", "Marco aluminio en 2 puertas, cristal dunas (+182 pts)"], "EDEN_VIT_2_22_64_71": ["Transparente (por defecto)", "Dunas (+22 pts)", "Marco aluminio en 1 puerta, cristal transparente (+64 pts)", "Marco aluminio en 1 puerta, cristal dunas (+93 pts)", "Marco aluminio en 2 puertas, cristal transparente (+128 pts)", "Marco aluminio en 2 puertas, cristal dunas (+164 pts)"], "EDEN_VIT_1_13_81_102": ["Transparente (por defecto)", "Dunas (+13 pts)", "Marco aluminio en 1 puerta, cristal transparente (+81 pts)", "Marco aluminio en 1 puerta, cristal dunas (+115 pts)"], "EDEN_VIT0_16": ["Transparente (por defecto)", "Dunas (+16 pts)"], "EDEN_VIT_1_16_74_87": ["Transparente (por defecto)", "Dunas (+16 pts)", "Marco aluminio en 1 puerta, cristal transparente (+74 pts)", "Marco aluminio en 1 puerta, cristal dunas (+103 pts)"], "EDEN_VIT_2_31_85_94": ["Transparente (por defecto)", "Dunas (+31 pts)", "Marco aluminio en 1 puerta, cristal transparente (+85 pts)", "Marco aluminio en 1 puerta, cristal dunas (+125 pts)", "Marco aluminio en 2 puertas, cristal transparente (+170 pts)", "Marco aluminio en 2 puertas, cristal dunas (+219 pts)"], "EDEN_VIT0_30": ["Transparente (por defecto)", "Dunas (+30 pts)"], "EDEN_VIT_2_20_67_77": ["Transparente (por defecto)", "Dunas (+20 pts)", "Marco aluminio en 1 puerta, cristal transparente (+67 pts)", "Marco aluminio en 1 puerta, cristal dunas (+97 pts)", "Marco aluminio en 2 puertas, cristal transparente (+134 pts)", "Marco aluminio en 2 puertas, cristal dunas (+174 pts)"], "EDEN_VIT_2_26_81_102": ["Transparente (por defecto)", "Dunas (+26 pts)", "Marco aluminio en 1 puerta, cristal transparente (+81 pts)", "Marco aluminio en 1 puerta, cristal dunas (+128 pts)", "Marco aluminio en 2 puertas, cristal transparente (+162 pts)", "Marco aluminio en 2 puertas, cristal dunas (+230 pts)"], "EDEN_VIT0_32": ["Transparente (por defecto)", "Dunas (+32 pts)"], "AIRE_COL": ["Blanco", "Oslo", "Siena"], "AIRE_EST": ["Blanco", "Negro"], "AIRE_TELA": ["Wester 1", "Wester 2", "Wester 3", "Wester 4", "Wester 5", "Wester 6", "Wester 7", "Wester 8", "Wester 9", "Wester 10", "Wester 11", "Wester 12", "Wester 13", "Wester 14", "Wester 15", "Wester 16", "Wester 17", "Wester 18"], "AIRE_CRI_0": ["Humo (por defecto)", "Dunas"], "AIRE_CRI_6": ["Humo (por defecto)", "Dunas", "Dunas Nero (+6 pts)"], "AIRE_CRI_10": ["Humo (por defecto)", "Dunas", "Dunas Nero (+10 pts)"], "AIRE_CRI_12": ["Humo (por defecto)", "Dunas", "Dunas Nero (+12 pts)"], "AIRE_CRI_15": ["Humo (por defecto)", "Dunas", "Dunas Nero (+15 pts)"], "AIRE_CRI_17": ["Humo (por defecto)", "Dunas", "Dunas Nero (+17 pts)"], "AIRE_CRI_20": ["Humo (por defecto)", "Dunas", "Dunas Nero (+20 pts)"], "AIRE_CRI_22": ["Humo (por defecto)", "Dunas", "Dunas Nero (+22 pts)"], "AIRE_CRI_28": ["Humo (por defecto)", "Dunas", "Dunas Nero (+28 pts)"], "AIRE_CRI_30": ["Humo (por defecto)", "Dunas", "Dunas Nero (+30 pts)"], "TAP": ["Preparada para tapizar (sin tela)", "Indigo 01", "Indigo 02", "Indigo 03", "Indigo 04", "Indigo 05", "Indigo 06", "Indigo 07", "Indigo 08", "Indigo 09", "Indigo 10", "Indigo 11", "Indigo 12", "Indigo 13", "Indigo 14", "Indigo 15", "Indigo 16", "Indigo 17", "Indigo 18", "Indigo 19", "Indigo 20", "Indigo 21", "Indigo 22", "Indigo 23"]}},
    modelos: [
      {cod:"ECO2IDX", nombre:"ECO2 SALONES · Índice (pulsa para ir a la página)", script:"tarifas_827/catalogo_827_eco2idx.js", variable:"CATALOGO_827_ECO2IDX", carpeta:"tarifas_827/img", color:"#5b3a29", dto:25, guiaTab:0, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/827/Eco_Catalogo_2027.pdf"},
      {cod:"ECO2GUIA", nombre:"ECO2 SALONES · Guía y condiciones", script:"tarifas_827/catalogo_827_eco2guia.js", variable:"CATALOGO_827_ECO2GUIA", carpeta:"tarifas_827/img", color:"#5b3a29", dto:25, guiaTab:0, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/827/Eco_Catalogo_2027.pdf"},
      {cod:"ECO2", nombre:"ECO2 SALONES", script:"tarifas_827/catalogo_827_eco2.js", variable:"CATALOGO_827_ECO2", carpeta:"tarifas_827/img", color:"#5b3a29", precioPunto:2.40, dto:25, guiaTab:0, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/827/Eco_Catalogo_2027.pdf"},
      {cod:"AIREIDX", nombre:"AIRE · Índice (pulsa para ir a la página)", script:"tarifas_827/catalogo_827_aireidx.js", variable:"CATALOGO_827_AIREIDX", carpeta:"tarifas_827/img", color:"#3d6b6b", dto:25, guiaTab:4, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/827/Cat%C3%A1logo%20Aire%20BAJA.pdf"},
      {cod:"AIREGUIA", nombre:"AIRE · Guía, cortes y condiciones", script:"tarifas_827/catalogo_827_aireguia.js", variable:"CATALOGO_827_AIREGUIA", carpeta:"tarifas_827/img", color:"#3d6b6b", dto:25, guiaTab:4, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/827/Cat%C3%A1logo%20Aire%20BAJA.pdf"},
      {cod:"AIRE", nombre:"AIRE", script:"tarifas_827/catalogo_827_aire.js", variable:"CATALOGO_827_AIRE", carpeta:"tarifas_827/img", color:"#3d6b6b", precioPunto:2.40, dto:25, guiaTab:4, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/827/Cat%C3%A1logo%20Aire%20BAJA.pdf"},
      {cod:"EDENIDX", nombre:"EDEN SALÓN · Índice (pulsa para ir a la página)", script:"tarifas_827/catalogo_827_edenidx.js", variable:"CATALOGO_827_EDENIDX", carpeta:"tarifas_827/img", color:"#7a7466", dto:25, guiaTab:10, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/827/ED%C3%89N.%20Cat%C3%A1logo.pdf"},
      {cod:"EDENGUIA", nombre:"EDEN SALÓN · Guía, cortes y condiciones", script:"tarifas_827/catalogo_827_edenguia.js", variable:"CATALOGO_827_EDENGUIA", carpeta:"tarifas_827/img", color:"#7a7466", dto:25, guiaTab:10, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/827/ED%C3%89N.%20Cat%C3%A1logo.pdf"},
      {cod:"EDEN", nombre:"EDEN SALÓN", script:"tarifas_827/catalogo_827_eden.js", variable:"CATALOGO_827_EDEN", carpeta:"tarifas_827/img", color:"#7a7466", precioPunto:2.40, dto:25, guiaTab:10, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/827/ED%C3%89N.%20Cat%C3%A1logo.pdf"},
      {cod:"PARMA", nombre:"PARMA DORMITORIOS", script:"tarifas_827/catalogo_827_parma.js", variable:"CATALOGO_827_PARMA", carpeta:"tarifas_827/img", color:"#8b6f47", precioPunto:2.40, dto:25, guiaTab:16, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/827/PARMA%20Cat%C3%A1logo.pdf"}
    ]
  },
  "1010": {
    nombre: "1010-Glicerio Chaves",
    precioPunto: 1.67, dtoMax: 20,
    gruposModelo: [{"cod": "formas", "titulo": "1010-Formas-Juvenil"}, {"cod": "basic", "titulo": "1010-Basic-Matrimonial-Dormitorios"}],
    /* Opciones por línea del pedido (tirador, color tirador, color base, color combinación, tapizado). Las lee tarifa8194.html */
    guia: [{"t": "Formas · Tiradores (1)", "img": "tarifas_1010/img/f1010_008.jpg"}, {"t": "Formas · Tiradores (2)", "img": "tarifas_1010/img/f1010_009.jpg"}, {"t": "Formas · Colores base y combinación", "img": "tarifas_1010/img/f1010_010.jpg"}, {"t": "Formas · Colores unicolores", "img": "tarifas_1010/img/f1010_011.jpg"}, {"t": "Formas · Tapizados", "img": "tarifas_1010/img/f1010_012.jpg"}, {"t": "Basic · Colores y acabados", "img": "tarifas_1010b/img/em_guia_colores.jpg"}, {"t": "Basic · Tiradores", "img": "tarifas_1010b/img/em_guia_tiradores.jpg"}, {"t": "Basic · Especiales (reducciones y cajeados)", "img": "tarifas_1010b/img/em_guia_especiales.jpg"}],
    opciones: {"tiradores": [{"n": "Vizor", "adi": 10}, {"n": "Most", "adi": 10}, {"n": "Punt", "adi": 10}, {"n": "Mega-Clip", "sup": 12, "adi": 22}, {"n": "Nova"}, {"n": "Circus", "adi": 10}, {"n": "Clip", "adi": 10}, {"n": "Look", "look": true}, {"n": "Seta", "adi": 10}, {"n": "Seta P", "adi": 10}, {"n": "Seta Madera", "sup": 7, "adi": 15}, {"n": "Seta P Madera", "sup": 7, "adi": 15}, {"n": "Round"}], "colTirador": [{"grupo": "Unicolores", "items": ["Blanco", "Gris", "Pizarra", "Seda", "Piedra", "Cacao", "Ocean", "Ciprés", "Alpino", "Lean", "Avio", "Arcilla", "Caramelo", "Iseo", "Camel", "Pink", "Lavanda", "Rosado", "Lila"]}, "Aluminio", "Natural (madera)"], "base": [{"grupo": "Colores base", "items": ["Blanco", "Tiza", "Quarzo", "Ámbar", "Nomad", "Habana", "Terra"]}, {"grupo": "Colores listados", "items": ["Ámbar listado", "Terra listado"]}], "comb": [{"grupo": "Colores combinación", "items": ["Brisa", "Essence", "Onyx"]}, {"grupo": "Combinación unicolores", "items": ["Blanco", "Gris", "Pizarra", "Seda", "Piedra", "Cacao", "Ocean", "Ciprés", "Alpino", "Lean", "Avio", "Arcilla", "Caramelo", "Iseo", "Camel", "Pink", "Lavanda", "Rosado", "Lila"]}, {"grupo": "Colores base", "items": ["Blanco", "Tiza", "Quarzo", "Ámbar", "Nomad", "Habana", "Terra"]}, {"grupo": "Colores listados", "items": ["Ámbar listado", "Terra listado"]}], "tapizados": ["Babel Sand", "Atlas 27", "Babel Light Grey", "Atlas 5", "Atlas 2", "Ascott Taupé", "Atlas 22", "Ascott Pearl"]},
    modelos: [
      {grupo:"formas", cod:"INDICE", nombre:"Índice (pulsa para ir a la página)", script:"tarifas_1010/catalogo_1010_indice.js", variable:"CATALOGO_1010_INDICE", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"GUIA", nombre:"Guía rápida: tiradores, colores y tapizados", script:"tarifas_1010/catalogo_1010_guia.js", variable:"CATALOGO_1010_GUIA", carpeta:"tarifas_1010/img", color:"#8a5a2b"},
      {grupo:"formas", cod:"ARM220", nombre:"Armarios y módulos 220 alto", script:"tarifas_1010/catalogo_1010_arm220.js", variable:"CATALOGO_1010_ARM220", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"ARM240", nombre:"Armarios y módulos 240 alto", script:"tarifas_1010/catalogo_1010_arm240.js", variable:"CATALOGO_1010_ARM240", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"ARM248", nombre:"Armarios y módulos 248 alto", script:"tarifas_1010/catalogo_1010_arm248.js", variable:"CATALOGO_1010_ARM248", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"COMPARM", nombre:"Complementos de armario, lunas y altillos", script:"tarifas_1010/catalogo_1010_comparm.js", variable:"CATALOGO_1010_COMPARM", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"CORRED", nombre:"Armarios puertas correderas", script:"tarifas_1010/catalogo_1010_corred.js", variable:"CATALOGO_1010_CORRED", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"PUENTES", nombre:"Puentes y complementos", script:"tarifas_1010/catalogo_1010_puentes.js", variable:"CATALOGO_1010_PUENTES", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"ESTUDIO", nombre:"Arcones y zona estudio", script:"tarifas_1010/catalogo_1010_estudio.js", variable:"CATALOGO_1010_ESTUDIO", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"MESITAS", nombre:"Mesitas, comodines y módulos auxiliares", script:"tarifas_1010/catalogo_1010_mesitas.js", variable:"CATALOGO_1010_MESITAS", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"DIAFANOS", nombre:"Diáfanos, librerías y estanterías", script:"tarifas_1010/catalogo_1010_diafanos.js", variable:"CATALOGO_1010_DIAFANOS", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"COMPB20", nombre:"Compactos base 20", script:"tarifas_1010/catalogo_1010_compb20.js", variable:"CATALOGO_1010_COMPB20", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"COMPB30", nombre:"Compactos base 30 y Modular", script:"tarifas_1010/catalogo_1010_compb30.js", variable:"CATALOGO_1010_COMPB30", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"NIDOS", nombre:"Nidos", script:"tarifas_1010/catalogo_1010_nidos.js", variable:"CATALOGO_1010_NIDOS", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"CABEZ", nombre:"Cabezales, bañeras y cunas", script:"tarifas_1010/catalogo_1010_cabez.js", variable:"CATALOGO_1010_CABEZ", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"LITERAS", nombre:"Literas y camas block", script:"tarifas_1010/catalogo_1010_literas.js", variable:"CATALOGO_1010_LITERAS", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"ABATIB", nombre:"Camas abatibles", script:"tarifas_1010/catalogo_1010_abatib.js", variable:"CATALOGO_1010_ABATIB", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"TEXTIL", nombre:"Textiles (fundas, bajeras, cojines)", script:"tarifas_1010/catalogo_1010_textil.js", variable:"CATALOGO_1010_TEXTIL", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"COMPOS", nombre:"Composiciones", script:"tarifas_1010/catalogo_1010_compos.js", variable:"CATALOGO_1010_COMPOS", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"formas", cod:"TABLEROS", nombre:"Tableros a medida y regletas", script:"tarifas_1010/catalogo_1010_tableros.js", variable:"CATALOGO_1010_TABLEROS", carpeta:"tarifas_1010/img", color:"#5d7a3a"},
      {grupo:"basic", cod:"BASICDORM", nombre:"Basic-Matrimonial-Dormitorios", script:"tarifas_1010b/catalogo_1010b_basic.js", variable:"CATALOGO_1010B_BASIC", carpeta:"tarifas_1010b/img", color:"#a8472a", precioPunto:1.67, dto:20, guiaTab:5, opciones:{"sets": {"EM_BASE": [{"grupo": "Colores base", "items": ["Tiza", "Ámbar", "Habana", "Terra"]}], "EM_BASEPSB": [{"grupo": "Colores base", "items": ["Tiza", "Ámbar", "Habana", "Terra"]}, {"grupo": "Piedra, Seda, Blanco", "items": ["Piedra", "Seda", "Blanco"]}], "EM_BASECOMB": [{"grupo": "Colores base", "items": ["Tiza", "Ámbar", "Habana", "Terra"]}, {"grupo": "Combinación", "items": ["Blanco", "Seda", "Piedra", "Pizarra"]}], "EM_BLC": [{"grupo": "Colores base", "items": ["Tiza", "Ámbar", "Habana", "Terra"]}, {"grupo": "Combinación", "items": ["Blanco", "Seda", "Piedra", "Pizarra"]}, {"grupo": "Listados", "items": ["Ámbar listado", "Terra listado"]}], "EM_BASESEDA": [{"grupo": "Colores base", "items": ["Tiza", "Ámbar", "Habana", "Terra"]}, {"grupo": "Seda", "items": ["Seda"]}], "EM_TAP": ["Babel Sand", "Babel Light Grey", "Ascott Taupé", "Ascott Pearl"], "EM_TIRGF": ["Graf", "Fiza"], "EM_TIRARM": ["Graf", "Ter 18", "Ter 60"], "EM_PERFIL": ["Aluminio", "Blanco", "Pizarra"], "EM_PATA": ["Blanco", "Seda", "Piedra", "Pizarra"]}}, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/1010/Basic%20Matrimonio%20Emotion.pdf"}
    ]
  },
  "1299": {
    nombre: "1299-Azor",
    precioPunto: 2.25, dtoMax: 25,
    desplegable: true,
    /* Opciones por línea: cada artículo trae en el catálogo (campo oc) los desplegables que le tocan. Las lee tarifa8194.html.
       Los modelos con "precioPunto" propio (EVO-Dormitorios) usan ese valor de punto en vez del del proveedor. */
    guia: [{"t": "Moon · Acabados", "img": "tarifas_1299/img/m1299_004.jpg"}, {"t": "Moon · Patas", "img": "tarifas_1299/img/m1299_005.jpg"}, {"t": "Moon · Plataformas", "img": "tarifas_1299/img/m1299_006.jpg"}, {"t": "Moon · Tiradores", "img": "tarifas_1299/img/m1299_007.jpg"}, {"t": "EVO · Acabados y tapizados", "img": "tarifas_1299/img/e1299_006.jpg"}, {"t": "EVO · Patas", "img": "tarifas_1299/img/e1299_007.jpg"}, {"t": "EVO · Plataformas", "img": "tarifas_1299/img/e1299_008.jpg"}, {"t": "EVO · Tiradores", "img": "tarifas_1299/img/e1299_009.jpg"}, {"t": "NOAH · Patas, plataformas y zócalos", "img": "tarifas_1299/img/n1299_008.jpg"}, {"t": "NOAH · Marcos, cristales y tiradores uñero", "img": "tarifas_1299/img/n1299_009.jpg"}, {"t": "NOAH · Acabados y cubos", "img": "tarifas_1299/img/n1299_010.jpg"}, {"t": "Nuovo-Teranga · Acabados", "img": "tarifas_1299/img/v1299_021a.jpg"}, {"t": "Nuovo-Nexus · Acabados", "img": "tarifas_1299/img/v1299_041a.jpg"}, {"t": "Lider · Acabados y colores", "img": "tarifas_1299/img/g1299_004.jpg"}, {"t": "Lider · Tiradores y patas", "img": "tarifas_1299/img/g1299_005.jpg"}],
    opciones: {"guiaTab": 0, "sets": {"B": ["Roble", "Artic", "Alpin", "Java", "Perla", "Soul blanco"], "BG": [{"grupo": "Colores base", "items": ["Roble", "Artic", "Alpin", "Java", "Perla", "Soul blanco"]}, {"grupo": "Grafito", "items": ["Grafito"]}], "BGL": [{"grupo": "Colores base", "items": ["Roble", "Artic", "Alpin", "Java", "Perla", "Soul blanco"]}, {"grupo": "Grafito", "items": ["Grafito"]}, {"grupo": "Lined", "items": ["Lined roble", "Lined artic", "Lined alpin", "Lined java", "Lined perla", "Lined blanco"]}], "TIR": ["Asa", "L", "Mini", "Noa"], "M": ["Perla", "Aluminio", "Blanco", "Negro"], "P": [{"grupo": "Colores base", "items": ["Roble", "Artic", "Alpin", "Java", "Perla", "Soul blanco"]}, {"grupo": "Otros", "items": ["Aluminio", "Blanco", "Negro"]}], "TAPC": ["Polipiel blanca", "Polipiel gris", "Textil humo", "Textil tierra"], "TAPB": ["Blanco", "Gris"], "NB": ["Olmo", "Blanco extra", "Java", "Roble natural"], "NC": [{"grupo": "Colores base", "items": ["Olmo", "Blanco extra", "Java", "Roble natural"]}, {"grupo": "Solo combinables", "items": ["Perla", "Taupe", "Grafito"]}], "PLAT": ["Blanco", "Negro", "Marfíl"], "PNOA": ["Blanco", "Negro", "Marfíl"], "PABS": ["Olmo", "Blanco", "Java", "Roble natural", "Negro", "Marfíl"], "CUBO": [{"grupo": "Colores base", "items": ["Olmo", "Blanco extra", "Java", "Roble natural"]}, {"grupo": "Combinables", "items": ["Perla", "Taupe", "Grafito"]}, {"grupo": "Solo para cubos", "items": ["Terracota", "Azulón", "Mentha", "Zinc", "Mostaza"]}], "T_S43780": ["JJ · java - java", "JV · java - verde muted", "JH · java - hueso", "RR · roble alba - roble alba", "RV · roble alba - verde muted", "RH · roble alba - hueso"], "T_S85237": ["JJ · java - java", "JV · java - verde muted", "JH · java - hueso", "RR · roble alba - roble", "RV · roble alba - verde muted", "RH · roble alba - hueso"], "T_S14323": ["J · java", "R · roble alba"], "T_S65178": ["J · java", "R · roble alba", "V · verde muted", "H · hueso"], "T_S30743": ["M · marfil", "T · taupe", "N · negro"], "T_S18543": ["R · roble alba", "J · java"], "T_S54652": ["M · marfil", "T · taupe", "N · negro", "R · roble alba", "J · java"], "X_S1239": ["RT · roble alba - taupe", "RH · roble alba - hueso"], "X_S95057": ["R · roble alba", "T · taupe", "H · hueso"], "X_S30743": ["M · marfil", "T · taupe", "N · negro"], "X_S18543": ["R · roble alba", "J · java"], "X_S54652": ["M · marfil", "T · taupe", "N · negro", "R · roble alba", "J · java"], "PABS2": [{"grupo": "Patas piramidales (CA0016)", "items": ["Piramidal · Olmo", "Piramidal · Blanco", "Piramidal · Java", "Piramidal · Roble natural", "Piramidal · Negro", "Piramidal · Marfíl"]}, {"grupo": "Patas ovaladas (CA0020)", "items": ["Ovalada · Olmo", "Ovalada · Blanco", "Ovalada · Java", "Ovalada · Roble natural", "Ovalada · Negro", "Ovalada · Marfíl"]}], "LB": ["Bambú", "Hibernian", "Blanco", "Perla", "Zinc"], "LC": [{"grupo": "Colores base", "items": ["Bambú", "Hibernian", "Blanco", "Perla", "Zinc"]}, {"grupo": "Combinables", "items": ["Rose", "Mostaza", "Mentha", "Terracota", "Malva", "Grafito", "Azulón", "Lila"]}], "LTIR": [{"grupo": "ABS", "items": ["Insertado (ABS)", "Ovalado (ABS)", "Asa (ABS)"]}, {"grupo": "Metal", "items": ["Line (metal)", "Piramidal (metal)"]}, {"grupo": "Aluminio L", "items": ["Aluminio L corto 240 mm", "Aluminio L largo 1244 mm (+20 pts)"]}], "LCT": [{"grupo": "Base", "items": ["Perla", "Zinc", "Blanco", "Aluminio", "Negro"]}, {"grupo": "Combinables", "items": ["Rose", "Mostaza", "Mentha", "Terracota", "Malva", "Grafito", "Azulón", "Lila"]}], "LTAP": ["Blanco", "Gris"]}},
    modelos: [
      {cod:"BOGAL", nombre:"Auxiliares-Bogal", script:"tarifas_1299/catalogo_1299_bogal.js", variable:"CATALOGO_1299_BOGAL", carpeta:"tarifas_1299/img", color:"#8a6a4a", precioPunto:2.55, dto:25},
      {cod:"MOONSAL", nombre:"Moon-Salones", script:"tarifas_1299/catalogo_1299_moonsal.js", variable:"CATALOGO_1299_MOONSAL", carpeta:"tarifas_1299/img", color:"#7a6a58", guiaTab:0, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/1299/Cat%C3%A1logo_MOONevo.pdf"},
      {cod:"EVOIDX", nombre:"EVO-Dormitorios · Índice (pulsa para ir a la página)", script:"tarifas_1299/catalogo_1299_evoidx.js", variable:"CATALOGO_1299_EVOIDX", carpeta:"tarifas_1299/img", color:"#5e7f8a", guiaTab:4, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/1299/Cat%C3%A1logo%20JORDANevo.pdf"},
      {cod:"EVODORM", nombre:"EVO-Dormitorios", script:"tarifas_1299/catalogo_1299_evodorm.js", variable:"CATALOGO_1299_EVODORM", carpeta:"tarifas_1299/img", color:"#5e7f8a", precioPunto:2.27, guiaTab:4, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/1299/Cat%C3%A1logo%20JORDANevo.pdf"},
      {cod:"NOAHIDX", nombre:"NOAH.25-Salones · Índice (pulsa para ir a la página)", script:"tarifas_1299/catalogo_1299_noahidx.js", variable:"CATALOGO_1299_NOAHIDX", carpeta:"tarifas_1299/img", color:"#6b7d5a", guiaTab:8, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/1299/Cat%C3%A1logo%20NOAH.pdf"},
      {cod:"NOAH", nombre:"NOAH.25-Salones", script:"tarifas_1299/catalogo_1299_noah.js", variable:"CATALOGO_1299_NOAH", carpeta:"tarifas_1299/img", color:"#6b7d5a", guiaTab:8, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/1299/Cat%C3%A1logo%20NOAH.pdf"},
      {cod:"NUVOTER", nombre:"Nuovo-Teranga", script:"tarifas_1299/catalogo_1299_nuvoter.js", variable:"CATALOGO_1299_NUVOTER", carpeta:"tarifas_1299/img", color:"#8a7a5a", guiaTab:11},
      {cod:"NUVONEX", nombre:"Nuovo-Nexus", script:"tarifas_1299/catalogo_1299_nuvonex.js", variable:"CATALOGO_1299_NUVONEX", carpeta:"tarifas_1299/img", color:"#a0705a", guiaTab:12},
      {cod:"LIDERIDX", nombre:"Lider.Go.Juvenil · Índice (pulsa para ir a la página)", script:"tarifas_1299/catalogo_1299_lideridx.js", variable:"CATALOGO_1299_LIDERIDX", carpeta:"tarifas_1299/img", color:"#c0605a", precioPunto:2.57, dto:30, guiaTab:13},
      {cod:"LIDER", nombre:"Lider.Go.Juvenil", script:"tarifas_1299/catalogo_1299_lider.js", variable:"CATALOGO_1299_LIDER", carpeta:"tarifas_1299/img", color:"#c0605a", precioPunto:2.57, dto:30, guiaTab:13},
      {cod:"GUIA", nombre:"Guía rápida: acabados, patas y tiradores", script:"tarifas_1299/catalogo_1299_guia.js", variable:"CATALOGO_1299_GUIA", carpeta:"tarifas_1299/img", color:"#8a5a2b"}
    ]
  },
  "5010": {
    nombre: "5010-Divani Star",
    precioPunto: 0, dtoMax: 0,
    desplegable: true,
    modelos: [
      {cod:"CHOCOLATE", nombre:"Chocolate", script:"tarifas_5010/catalogo_5010_chocolate.js", variable:"CATALOGO_5010_CHOCOLATE", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"CAYETANA", nombre:"Cayetana", script:"tarifas_5010/catalogo_5010_cayetana.js", variable:"CATALOGO_5010_CAYETANA", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"CHARLOT", nombre:"Charlot", script:"tarifas_5010/catalogo_5010_charlot.js", variable:"CATALOGO_5010_CHARLOT", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"BIMBA", nombre:"Bimba", script:"tarifas_5010/catalogo_5010_bimba.js", variable:"CATALOGO_5010_BIMBA", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"TOUS", nombre:"Tous", script:"tarifas_5010/catalogo_5010_tous.js", variable:"CATALOGO_5010_TOUS", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"FENDY", nombre:"Fendy", script:"tarifas_5010/catalogo_5010_fendy.js", variable:"CATALOGO_5010_FENDY", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"NORA", nombre:"Nora", script:"tarifas_5010/catalogo_5010_nora.js", variable:"CATALOGO_5010_NORA", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"DIOR", nombre:"Dior", script:"tarifas_5010/catalogo_5010_dior.js", variable:"CATALOGO_5010_DIOR", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"BED", nombre:"Bed", script:"tarifas_5010/catalogo_5010_bed.js", variable:"CATALOGO_5010_BED", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"CRETA", nombre:"Creta", script:"tarifas_5010/catalogo_5010_creta.js", variable:"CATALOGO_5010_CRETA", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"ANDREA", nombre:"Andrea", script:"tarifas_5010/catalogo_5010_andrea.js", variable:"CATALOGO_5010_ANDREA", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"SANDY", nombre:"Sandy", script:"tarifas_5010/catalogo_5010_sandy.js", variable:"CATALOGO_5010_SANDY", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"CALIFORNIA", nombre:"California", script:"tarifas_5010/catalogo_5010_california.js", variable:"CATALOGO_5010_CALIFORNIA", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"PRIMACY", nombre:"Primacy", script:"tarifas_5010/catalogo_5010_primacy.js", variable:"CATALOGO_5010_PRIMACY", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"BIG-CONFORT", nombre:"Big Confort", script:"tarifas_5010/catalogo_5010_big_confort.js", variable:"CATALOGO_5010_BIG_CONFORT", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"DAYTONA", nombre:"Daytona", script:"tarifas_5010/catalogo_5010_daytona.js", variable:"CATALOGO_5010_DAYTONA", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"DENVER", nombre:"Denver", script:"tarifas_5010/catalogo_5010_denver.js", variable:"CATALOGO_5010_DENVER", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"ROOM", nombre:"Room", script:"tarifas_5010/catalogo_5010_room.js", variable:"CATALOGO_5010_ROOM", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"EDEN", nombre:"Eden", script:"tarifas_5010/catalogo_5010_eden.js", variable:"CATALOGO_5010_EDEN", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"VECCHIO", nombre:"Vecchio", script:"tarifas_5010/catalogo_5010_vecchio.js", variable:"CATALOGO_5010_VECCHIO", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"PRADA", nombre:"Prada", script:"tarifas_5010/catalogo_5010_prada.js", variable:"CATALOGO_5010_PRADA", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"BON", nombre:"Bon", script:"tarifas_5010/catalogo_5010_bon.js", variable:"CATALOGO_5010_BON", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"SILVER", nombre:"Silver", script:"tarifas_5010/catalogo_5010_silver.js", variable:"CATALOGO_5010_SILVER", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"DS", nombre:"Ds", script:"tarifas_5010/catalogo_5010_ds.js", variable:"CATALOGO_5010_DS", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"EIFFEL", nombre:"Eiffel", script:"tarifas_5010/catalogo_5010_eiffel.js", variable:"CATALOGO_5010_EIFFEL", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"MAXIM", nombre:"Maxim", script:"tarifas_5010/catalogo_5010_maxim.js", variable:"CATALOGO_5010_MAXIM", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"ENARA", nombre:"Enara", script:"tarifas_5010/catalogo_5010_enara.js", variable:"CATALOGO_5010_ENARA", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"AMERICA", nombre:"América", script:"tarifas_5010/catalogo_5010_america.js", variable:"CATALOGO_5010_AMERICA", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"PRADA-BUTACA", nombre:"Prada butaca", script:"tarifas_5010/catalogo_5010_prada_butaca.js", variable:"CATALOGO_5010_PRADA_BUTACA", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"LAREN", nombre:"Laren", script:"tarifas_5010/catalogo_5010_laren.js", variable:"CATALOGO_5010_LAREN", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"LUIGI", nombre:"Luigi", script:"tarifas_5010/catalogo_5010_luigi.js", variable:"CATALOGO_5010_LUIGI", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"TAYCAN", nombre:"Taycan", script:"tarifas_5010/catalogo_5010_taycan.js", variable:"CATALOGO_5010_TAYCAN", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"ROSALIA", nombre:"Rosalía", script:"tarifas_5010/catalogo_5010_rosalia.js", variable:"CATALOGO_5010_ROSALIA", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"LEONOR", nombre:"Leonor", script:"tarifas_5010/catalogo_5010_leonor.js", variable:"CATALOGO_5010_LEONOR", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"NUBE", nombre:"Nube", script:"tarifas_5010/catalogo_5010_nube.js", variable:"CATALOGO_5010_NUBE", carpeta:"tarifas_5010/img", color:"#7b1fa2"},
      {cod:"COMPLEMENTOS", nombre:"Complementos (pouffs, patas y suplementos)", script:"tarifas_5010/catalogo_5010_complementos.js", variable:"CATALOGO_5010_COMPLEMENTOS", carpeta:"tarifas_5010/img", color:"#7b1fa2"}
    ]
  },
  "5029": {
    nombre: "5029-Tapigrama",
    precioPunto: 3.25, dtoMax: 20,
    desplegable: true,
    modelos: [
      {cod:"ABRIL", nombre:"ABRIL", script:"tarifas_5029/catalogo_5029_abril.js", variable:"CATALOGO_5029_ABRIL", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"ARENA", nombre:"ARENA", script:"tarifas_5029/catalogo_5029_arena.js", variable:"CATALOGO_5029_ARENA", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"SUSANA", nombre:"SUSANA", script:"tarifas_5029/catalogo_5029_susana.js", variable:"CATALOGO_5029_SUSANA", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"ARIES", nombre:"ARIES", script:"tarifas_5029/catalogo_5029_aries.js", variable:"CATALOGO_5029_ARIES", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"PILAR", nombre:"PILAR", script:"tarifas_5029/catalogo_5029_pilar.js", variable:"CATALOGO_5029_PILAR", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"PISCIS", nombre:"PISCIS", script:"tarifas_5029/catalogo_5029_piscis.js", variable:"CATALOGO_5029_PISCIS", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"TAURO", nombre:"TAURO", script:"tarifas_5029/catalogo_5029_tauro.js", variable:"CATALOGO_5029_TAURO", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"BOOM-MANTAS", nombre:"BOOM-MANTAS", script:"tarifas_5029/catalogo_5029_boom_mantas.js", variable:"CATALOGO_5029_BOOM_MANTAS", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"BOOM", nombre:"BOOM", script:"tarifas_5029/catalogo_5029_boom.js", variable:"CATALOGO_5029_BOOM", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"SONIA", nombre:"SONIA", script:"tarifas_5029/catalogo_5029_sonia.js", variable:"CATALOGO_5029_SONIA", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"CELIA", nombre:"CELIA", script:"tarifas_5029/catalogo_5029_celia.js", variable:"CATALOGO_5029_CELIA", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"GOLD", nombre:"GOLD", script:"tarifas_5029/catalogo_5029_gold.js", variable:"CATALOGO_5029_GOLD", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"JAZZ", nombre:"JAZZ", script:"tarifas_5029/catalogo_5029_jazz.js", variable:"CATALOGO_5029_JAZZ", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"LEO", nombre:"LEO", script:"tarifas_5029/catalogo_5029_leo.js", variable:"CATALOGO_5029_LEO", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"LUZ", nombre:"LUZ", script:"tarifas_5029/catalogo_5029_luz.js", variable:"CATALOGO_5029_LUZ", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"MAGIC", nombre:"MAGIC", script:"tarifas_5029/catalogo_5029_magic.js", variable:"CATALOGO_5029_MAGIC", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"PLAS", nombre:"PLAS", script:"tarifas_5029/catalogo_5029_plas.js", variable:"CATALOGO_5029_PLAS", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"MARTA", nombre:"MARTA", script:"tarifas_5029/catalogo_5029_marta.js", variable:"CATALOGO_5029_MARTA", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"OSLO", nombre:"OSLO", script:"tarifas_5029/catalogo_5029_oslo.js", variable:"CATALOGO_5029_OSLO", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"MAX", nombre:"MAX", script:"tarifas_5029/catalogo_5029_max.js", variable:"CATALOGO_5029_MAX", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"MINI", nombre:"MINI", script:"tarifas_5029/catalogo_5029_mini.js", variable:"CATALOGO_5029_MINI", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"MOON", nombre:"MOON", script:"tarifas_5029/catalogo_5029_moon.js", variable:"CATALOGO_5029_MOON", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"SERGIO", nombre:"SERGIO", script:"tarifas_5029/catalogo_5029_sergio.js", variable:"CATALOGO_5029_SERGIO", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"SKY", nombre:"SKY", script:"tarifas_5029/catalogo_5029_sky.js", variable:"CATALOGO_5029_SKY", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"ZEN", nombre:"ZEN", script:"tarifas_5029/catalogo_5029_zen.js", variable:"CATALOGO_5029_ZEN", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"TOPACIO-MINI", nombre:"TOPACIO-MINI", script:"tarifas_5029/catalogo_5029_topacio_mini.js", variable:"CATALOGO_5029_TOPACIO_MINI", carpeta:"tarifas_5029/img", color:"#00796b"},
      {cod:"VARIOS", nombre:"VARIOS", script:"tarifas_5029/catalogo_5029_varios.js", variable:"CATALOGO_5029_VARIOS", carpeta:"tarifas_5029/img", color:"#00796b"}
    ]
  },
  "6028": {
    nombre: "6028 · Quality",
    precioPunto: 3.02, dtoMax: 25,
    desplegable: true,   // muchos modelos: se elige en una lista desplegable
    modelos: [
      {cod:"AFRODITA-PLUS", nombre:"6028-AFRODITA-PLUS", script:"tarifas_6028/catalogo_6028_afrodita_plus.js", variable:"CATALOGO_6028_AFRODITA_PLUS", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"APOLO-PLUS", nombre:"6028-APOLO-PLUS", script:"tarifas_6028/catalogo_6028_apolo_plus.js", variable:"CATALOGO_6028_APOLO_PLUS", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"ATENEA-PLUS", nombre:"6028-ATENEA-PLUS", script:"tarifas_6028/catalogo_6028_atenea_plus.js", variable:"CATALOGO_6028_ATENEA_PLUS", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"BETH", nombre:"6028-BETH", script:"tarifas_6028/catalogo_6028_beth.js", variable:"CATALOGO_6028_BETH", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"CRONOS-PLUS", nombre:"6028-CRONOS-PLUS", script:"tarifas_6028/catalogo_6028_cronos_plus.js", variable:"CATALOGO_6028_CRONOS_PLUS", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"ELITE", nombre:"6028-ELITE (provisional)", script:"tarifas_6028/catalogo_6028_elite.js", variable:"CATALOGO_6028_ELITE", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"EOS-PLUS", nombre:"6028-EOS-PLUS", script:"tarifas_6028/catalogo_6028_eos_plus.js", variable:"CATALOGO_6028_EOS_PLUS", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"FRESTH", nombre:"6028-FRESTH", script:"tarifas_6028/catalogo_6028_fresth.js", variable:"CATALOGO_6028_FRESTH", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"GEORGINA", nombre:"6028-GEORGINA", script:"tarifas_6028/catalogo_6028_georgina.js", variable:"CATALOGO_6028_GEORGINA", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"IBIZA", nombre:"6028-IBIZA", script:"tarifas_6028/catalogo_6028_ibiza.js", variable:"CATALOGO_6028_IBIZA", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"INFINITY-PLUS", nombre:"6028-INFINITY-PLUS", script:"tarifas_6028/catalogo_6028_infinity_plus.js", variable:"CATALOGO_6028_INFINITY_PLUS", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"JAGUAR-PLUS", nombre:"6028-JAGUAR-PLUS", script:"tarifas_6028/catalogo_6028_jaguar_plus.js", variable:"CATALOGO_6028_JAGUAR_PLUS", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"JAZZ", nombre:"6028-JAZZ", script:"tarifas_6028/catalogo_6028_jazz.js", variable:"CATALOGO_6028_JAZZ", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"KEYRA", nombre:"6028-KEYRA", script:"tarifas_6028/catalogo_6028_keyra.js", variable:"CATALOGO_6028_KEYRA", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"LANZAROTE", nombre:"6028-LANZAROTE", script:"tarifas_6028/catalogo_6028_lanzarote.js", variable:"CATALOGO_6028_LANZAROTE", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"MALLORCA", nombre:"6028-MALLORCA", script:"tarifas_6028/catalogo_6028_mallorca.js", variable:"CATALOGO_6028_MALLORCA", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"MARINA", nombre:"6028-MARINA", script:"tarifas_6028/catalogo_6028_marina.js", variable:"CATALOGO_6028_MARINA", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"MENORCA", nombre:"6028-MENORCA", script:"tarifas_6028/catalogo_6028_menorca.js", variable:"CATALOGO_6028_MENORCA", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"MORFEO-PLUS", nombre:"6028-MORFEO-PLUS", script:"tarifas_6028/catalogo_6028_morfeo_plus.js", variable:"CATALOGO_6028_MORFEO_PLUS", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"NAOMI", nombre:"6028-NAOMI", script:"tarifas_6028/catalogo_6028_naomi.js", variable:"CATALOGO_6028_NAOMI", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"NEW-DANCE", nombre:"6028-NEW-DANCE", script:"tarifas_6028/catalogo_6028_new_dance.js", variable:"CATALOGO_6028_NEW_DANCE", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"NOE", nombre:"6028-NOE", script:"tarifas_6028/catalogo_6028_noe.js", variable:"CATALOGO_6028_NOE", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"ODISEO", nombre:"6028-ODISEO", script:"tarifas_6028/catalogo_6028_odiseo.js", variable:"CATALOGO_6028_ODISEO", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"PAGANI", nombre:"6028-PAGANI", script:"tarifas_6028/catalogo_6028_pagani.js", variable:"CATALOGO_6028_PAGANI", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"PORTO", nombre:"6028-PORTO", script:"tarifas_6028/catalogo_6028_porto.js", variable:"CATALOGO_6028_PORTO", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"RIHANNA", nombre:"6028-RIHANNA", script:"tarifas_6028/catalogo_6028_rihanna.js", variable:"CATALOGO_6028_RIHANNA", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"SABBA", nombre:"6028-SABBA", script:"tarifas_6028/catalogo_6028_sabba.js", variable:"CATALOGO_6028_SABBA", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"SELENE", nombre:"6028-SELENE", script:"tarifas_6028/catalogo_6028_selene.js", variable:"CATALOGO_6028_SELENE", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"SHORT", nombre:"6028-SHORT", script:"tarifas_6028/catalogo_6028_short.js", variable:"CATALOGO_6028_SHORT", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"SOUL", nombre:"6028-SOUL", script:"tarifas_6028/catalogo_6028_soul.js", variable:"CATALOGO_6028_SOUL", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"SPACE", nombre:"6028-SPACE", script:"tarifas_6028/catalogo_6028_space.js", variable:"CATALOGO_6028_SPACE", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"SWING", nombre:"6028-SWING", script:"tarifas_6028/catalogo_6028_swing.js", variable:"CATALOGO_6028_SWING", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"TENERIFE", nombre:"6028-TENERIFE", script:"tarifas_6028/catalogo_6028_tenerife.js", variable:"CATALOGO_6028_TENERIFE", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"TESLA-PLUS", nombre:"6028-TESLA-PLUS", script:"tarifas_6028/catalogo_6028_tesla_plus.js", variable:"CATALOGO_6028_TESLA_PLUS", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"VANIA", nombre:"6028-VANIA", script:"tarifas_6028/catalogo_6028_vania.js", variable:"CATALOGO_6028_VANIA", carpeta:"tarifas_6028/img", color:"#c2185b"},
      {cod:"ZEUS-PLUS", nombre:"6028-ZEUS-PLUS", script:"tarifas_6028/catalogo_6028_zeus_plus.js", variable:"CATALOGO_6028_ZEUS_PLUS", carpeta:"tarifas_6028/img", color:"#c2185b"}
    ]
  },
  "8157": {
    nombre: "8157-Modelo Mini",
    precioPunto: 4.03, dtoMax: 25,
    modelos: [
      {cod:"MINI", nombre:"MINI", script:"tarifas_8157/catalogo_8157_mini.js", variable:"CATALOGO_8157_MINI", carpeta:"tarifas_8157/img", color:"#2e7d6b"}
    ]
  },
  "8183": {
    nombre: "8183 · Liberto",
    precioPunto: 2.80, dtoMax: 25,
    modelos: [
      {cod:"LIBERTO-CLASICO", nombre:"8183-LIBERTO-CLASICO", script:"tarifas_8183/catalogo_8183_clasica.js", variable:"CATALOGO_8183_CLASICA", carpeta:"tarifas_8183/img/clasica", color:"#5b3a29"},
      {cod:"LIBERTO-SPAZIO", nombre:"8183-LIBERTO-SPAZIO", script:"tarifas_8183/catalogo_8183_spazio.js", variable:"CATALOGO_8183_SPAZIO", carpeta:"tarifas_8183/img/spazio", color:"#2e5e6e"}
    ]
  },
  "3090": {
    nombre: "3090 · Confourt (sofás)",
    precioPunto: 1.97, dtoMax: 30,
    modelos: [
      {cod:"BAZA", nombre:"Baza", script:"tarifas_3090/catalogo_3090_baza.js", variable:"CATALOGO_3090_BAZA", carpeta:"tarifas_3090/img/baza", color:"#8b4513"},
      {cod:"SANTORINI", nombre:"Santorini", script:"tarifas_3090/catalogo_3090_santorini.js", variable:"CATALOGO_3090_SANTORINI", carpeta:"tarifas_3090/img/santorini", color:"#c0392b"},
      {cod:"GRANADA", nombre:"Granada", script:"tarifas_3090/catalogo_3090_granada.js", variable:"CATALOGO_3090_GRANADA", carpeta:"tarifas_3090/img/granada", color:"#b9770e"},
      {cod:"SOFIA", nombre:"Sofía", script:"tarifas_3090/catalogo_3090_sofia.js", variable:"CATALOGO_3090_SOFIA", carpeta:"tarifas_3090/img/sofia", color:"#d35400"},
      {cod:"NAPOLES", nombre:"Nápoles", script:"tarifas_3090/catalogo_3090_napoles.js", variable:"CATALOGO_3090_NAPOLES", carpeta:"tarifas_3090/img/napoles", color:"#2c3e50"},
      {cod:"SICILIA", nombre:"Sicilia", script:"tarifas_3090/catalogo_3090_sicilia.js", variable:"CATALOGO_3090_SICILIA", carpeta:"tarifas_3090/img/sicilia", color:"#34495e"},
      {cod:"MALAGA", nombre:"Málaga", script:"tarifas_3090/catalogo_3090_malaga.js", variable:"CATALOGO_3090_MALAGA", carpeta:"tarifas_3090/img/malaga", color:"#1f6f8b"},
      {cod:"JAEN", nombre:"Jaén", script:"tarifas_3090/catalogo_3090_jaen.js", variable:"CATALOGO_3090_JAEN", carpeta:"tarifas_3090/img/jaen", color:"#117a65"},
      {cod:"CORDOBA", nombre:"Córdoba", script:"tarifas_3090/catalogo_3090_cordoba.js", variable:"CATALOGO_3090_CORDOBA", carpeta:"tarifas_3090/img/cordoba", color:"#6c3483"},
      {cod:"CAPRI", nombre:"Capri", script:"tarifas_3090/catalogo_3090_capri.js", variable:"CATALOGO_3090_CAPRI", carpeta:"tarifas_3090/img/capri", color:"#7a3b8f"},
      {cod:"ENZO", nombre:"Enzo", script:"tarifas_3090/catalogo_3090_enzo.js", variable:"CATALOGO_3090_ENZO", carpeta:"tarifas_3090/img/enzo", color:"#c2185b"},
      {cod:"FLAVIO", nombre:"Flavio", script:"tarifas_3090/catalogo_3090_flavio.js", variable:"CATALOGO_3090_FLAVIO", carpeta:"tarifas_3090/img/flavio", color:"#e67e22"},
      {cod:"CRETA", nombre:"Creta", script:"tarifas_3090/catalogo_3090_creta.js", variable:"CATALOGO_3090_CRETA", carpeta:"tarifas_3090/img/creta", color:"#a04000"},
      {cod:"TOKIO", nombre:"Tokio", script:"tarifas_3090/catalogo_3090_tokio.js", variable:"CATALOGO_3090_TOKIO", carpeta:"tarifas_3090/img/tokio", color:"#b03a2e"},
      {cod:"DUBAI", nombre:"Dubai", script:"tarifas_3090/catalogo_3090_dubai.js", variable:"CATALOGO_3090_DUBAI", carpeta:"tarifas_3090/img/dubai", color:"#1a5276"},
      {cod:"NIZA", nombre:"Niza", script:"tarifas_3090/catalogo_3090_niza.js", variable:"CATALOGO_3090_NIZA", carpeta:"tarifas_3090/img/niza", color:"#148f77"},
      {cod:"BOMBAY", nombre:"Bombay", script:"tarifas_3090/catalogo_3090_bombay.js", variable:"CATALOGO_3090_BOMBAY", carpeta:"tarifas_3090/img/bombay", color:"#7d6608"},
      {cod:"BERLIN", nombre:"Berlín", script:"tarifas_3090/catalogo_3090_berlin.js", variable:"CATALOGO_3090_BERLIN", carpeta:"tarifas_3090/img/berlin", color:"#273746"},
      {cod:"LONDRES", nombre:"Londres", script:"tarifas_3090/catalogo_3090_londres.js", variable:"CATALOGO_3090_LONDRES", carpeta:"tarifas_3090/img/londres", color:"#566573"},
      {cod:"VALETTA", nombre:"Valetta", script:"tarifas_3090/catalogo_3090_valetta.js", variable:"CATALOGO_3090_VALETTA", carpeta:"tarifas_3090/img/valetta", color:"#884ea0"},
      {cod:"CUBA", nombre:"Cuba", script:"tarifas_3090/catalogo_3090_cuba.js", variable:"CATALOGO_3090_CUBA", carpeta:"tarifas_3090/img/cuba", color:"#239b56"},
      {cod:"ARIZONA", nombre:"Arizona", script:"tarifas_3090/catalogo_3090_arizona.js", variable:"CATALOGO_3090_ARIZONA", carpeta:"tarifas_3090/img/arizona", color:"#ca6f1e"},
      {cod:"HAWAI", nombre:"Hawai", script:"tarifas_3090/catalogo_3090_hawai.js", variable:"CATALOGO_3090_HAWAI", carpeta:"tarifas_3090/img/hawai", color:"#2e86c1"},
      {cod:"ROSA", nombre:"Rosa", script:"tarifas_3090/catalogo_3090_rosa.js", variable:"CATALOGO_3090_ROSA", carpeta:"tarifas_3090/img/rosa", color:"#d81b60"},
      {cod:"IBIZA", nombre:"Ibiza", script:"tarifas_3090/catalogo_3090_ibiza.js", variable:"CATALOGO_3090_IBIZA", carpeta:"tarifas_3090/img/ibiza", color:"#17a589"},
      {cod:"BAKU", nombre:"Baku", script:"tarifas_3090/catalogo_3090_baku.js", variable:"CATALOGO_3090_BAKU", carpeta:"tarifas_3090/img/baku", color:"#5d6d7e"},
      {cod:"PEKIN", nombre:"Pekín", script:"tarifas_3090/catalogo_3090_pekin.js", variable:"CATALOGO_3090_PEKIN", carpeta:"tarifas_3090/img/pekin", color:"#922b21"},
      {cod:"BOSTON", nombre:"Boston motor", script:"tarifas_3090/catalogo_3090_boston.js", variable:"CATALOGO_3090_BOSTON", carpeta:"tarifas_3090/img/boston", color:"#4a4a4a"}
    ]
  },
  "907": {
    nombre: "907-Montes",
    precioPunto: 2.70, dtoMax: 15,
    guia: [{"t": "Night · Armarios: características, tiradores y opciones", "img": "tarifas_907/img/ns_01.jpg"}, {"t": "Night · Mesitas, cómodas y sinfonieres: características", "img": "tarifas_907/img/ns_29.jpg"}],
    opciones: {"guiaTab": 0, "sets": {"NS_COLB": ["2023 Porce", "Arce", "Cedro", "Grafito", "Gris Ártico", "Liso Tei", "Loto", "Nature Caliza", "Ratón", "Soft Blanco", "Vivaldi", "Álamo", "Otro (indicar en observaciones)"], "NS_COLC": ["2023 Porce", "Bambú Natural", "Bambú Tostado", "Cedro", "Entablillado 3 D", "Fiordo", "Forja Fiordo", "Forja Negro", "Forja Ratón", "Grafito", "Gris Ártico", "Lido 05", "Liso Ari", "Liso Tei", "Loto", "Nature Caliza", "Nature Cuarzo", "Ratón", "Soft Blanco", "Tapizado Lido 01", "Tapizado Lido 02", "Tapizado Lido 04", "Tapizado Lido 10", "Trazos Vivaldi", "Trazos Álamo", "Álamo", "Otro (indicar en observaciones)"], "NS_TIR": ["Círculo Peke Blanco", "Flow Blanco", "Flow Grafito", "Flow Teide", "Gola Blanco", "Gola Teide", "Lineal Arce", "Lineal Cedro", "Lineal Fiordo", "Lineal Grafito", "Lineal Gris Ártico", "Lineal Loto", "Lineal Ratón", "Lineal Vivaldi", "Lineal Álamo", "Push", "Semigola Blanco", "Semigola Grafito", "Semigola Ratón", "Semigola Teide", "Soul Blanco", "Soul Grafito", "Soul Gris Ártico", "Soul Ratón", "Soul Teide", "Uñero Maxi Blanco", "Uñero Maxi Grafito", "Uñero Maxi Ratón", "Uñero Maxi Teide", "Uñero Maxi Ártico", "Uñero Peke Blanco", "Uñero Peke Grafito", "Uñero Peke Ratón", "Uñero Peke Teide", "Uñero Peke Ártico", "Otro (indicar en observaciones)"], "NS_C01_col": ["Álamo"], "NS_C01_cmb": ["Liso Ari"], "NS_C01_tir": ["Push"], "NS_C02_col": ["Soft Blanco"], "NS_C02_cmb": ["Gris Ártico"], "NS_C02_tir": ["Push"], "NS_C03_col": ["Vivaldi"], "NS_C03_cmb": ["Liso Tei"], "NS_C03_tir": ["Flow Teide", "Push"], "NS_C04_col": ["2023 Porce"], "NS_C04_cmb": ["Álamo"], "NS_C04_tir": ["Flow Blanco", "Push"], "NS_C05_col": ["Arce"], "NS_C05_cmb": ["Nature Caliza", "Liso Tei"], "NS_C05_tir": ["Push"], "NS_C06_col": ["Cedro"], "NS_C06_cmb": ["Soft Blanco"], "NS_C06_tir": ["Push"], "NS_C07_col": ["Cedro"], "NS_C07_cmb": ["Bambú Natural", "Soft Blanco"], "NS_C07_tir": ["Uñero Peke Blanco"], "NS_C08_col": ["Soft Blanco"], "NS_C08_cmb": ["Nature Cuarzo", "Nature Caliza"], "NS_C08_tir": ["Uñero Peke Blanco"], "NS_C09_col": ["Soft Blanco"], "NS_C09_cmb": ["Gris Ártico"], "NS_C09_tir": ["Círculo Peke Blanco", "Push"], "NS_C10_col": ["Gris Ártico"], "NS_C10_cmb": ["Loto"], "NS_C10_tir": ["Uñero Maxi Ártico", "Push"], "NS_C11_col": ["Arce"], "NS_C11_cmb": ["Nature Caliza", "Tapizado Lido 02"], "NS_C11_tir": ["Push"], "NS_C12_col": ["Loto"], "NS_C12_cmb": ["Gris Ártico"], "NS_C12_tir": ["Soul Gris Ártico"], "NS_C13_col": ["Álamo"], "NS_C13_cmb": ["Liso Tei"], "NS_C13_tir": ["Uñero Peke Teide"], "NS_C14_col": ["Cedro"], "NS_C14_cmb": ["Liso Tei"], "NS_C14_tir": ["Uñero Peke Teide"], "NS_C15_col": ["Ratón"], "NS_C15_cmb": ["Liso Ari"], "NS_C15_tir": ["Soul Ratón"], "NS_C16_col": ["Ratón"], "NS_C16_cmb": ["Loto", "Grafito"], "NS_C16_tir": ["Flow Grafito"], "NS_C17_col": ["Soft Blanco"], "NS_C17_cmb": ["Nature Cuarzo", "Liso Tei"], "NS_C17_tir": ["Push"], "NS_C18_col": ["Cedro"], "NS_C18_cmb": ["Ratón", "Bambú Natural"], "NS_C18_tir": ["Push"], "NS_C19_col": ["Nature Caliza"], "NS_C19_cmb": ["Soft Blanco"], "NS_C19_tir": ["Push", "Flow Blanco", "Flow Grafito"], "NS_C20_col": ["Loto"], "NS_C20_cmb": ["Soft Blanco", "Nature Caliza", "Tapizado Lido 01"], "NS_C20_tir": ["Lineal Loto"], "NS_C21_col": ["Cedro"], "NS_C21_cmb": ["Ratón", "Tapizado Lido 01"], "NS_C21_tir": ["Push", "Uñero Peke Ratón"], "NS_C22_col": ["Ratón"], "NS_C22_cmb": ["Álamo"], "NS_C22_tir": ["Push"], "NS_C23_col": ["Gris Ártico"], "NS_C23_cmb": ["Loto"], "NS_C23_tir": ["Lineal Gris Ártico"], "NS_C24_col": ["Arce"], "NS_C24_cmb": ["2023 Porce", "Tapizado Lido 04"], "NS_C24_tir": ["Lineal Arce"], "NS_C25_col": ["Soft Blanco"], "NS_C25_cmb": ["Álamo", "Bambú Tostado"], "NS_C25_tir": ["Push"], "NS_C26_col": ["Álamo"], "NS_C26_cmb": ["Gris Ártico"], "NS_C26_tir": ["Push", "Uñero Peke Ártico"], "NS_C27_col": ["Álamo"], "NS_C27_cmb": ["Ratón"], "NS_C27_tir": ["Uñero Maxi Ratón"], "NS_C28_col": ["Liso Tei"], "NS_C28_cmb": ["2023 Porce"], "NS_C28_tir": ["Uñero Maxi Blanco"], "NS_C29_col": ["Soft Blanco"], "NS_C29_cmb": ["Fiordo", "Nature Caliza"], "NS_C29_tir": ["Push"], "NS_C30_col": ["Ratón"], "NS_C30_cmb": ["Grafito", "Tapizado Lido 01"], "NS_C30_tir": ["Push"], "NS_C31_col": ["Álamo"], "NS_C31_cmb": ["Trazos Álamo", "Gris Ártico", "Tapizado Lido 02"], "NS_C31_tir": ["Push"], "NS_C32_col": ["Soft Blanco"], "NS_C32_cmb": ["Entablillado 3 D", "Cedro"], "NS_C32_tir": ["Push"], "NS_C33_col": ["Álamo"], "NS_C33_cmb": ["Grafito"], "NS_C33_tir": ["Push"], "NS_C34_col": ["Soft Blanco"], "NS_C34_cmb": ["Loto", "Entablillado 3 D"], "NS_C34_tir": ["Soul Blanco", "Push"], "NS_C35_col": ["2023 Porce"], "NS_C35_cmb": ["Nature Caliza"], "NS_C35_tir": ["Uñero Maxi Grafito", "Uñero Peke Grafito"], "NS_C36_col": ["Álamo"], "NS_C36_cmb": ["Gris Ártico", "Trazos Álamo"], "NS_C36_tir": ["Lineal Álamo"], "NS_C37_col": ["Vivaldi"], "NS_C37_cmb": ["Grafito", "Trazos Vivaldi"], "NS_C37_tir": ["Lineal Vivaldi"], "NS_C38_col": ["Álamo"], "NS_C38_cmb": ["Gris Ártico", "Grafito"], "NS_C38_tir": ["Lineal Gris Ártico"], "NS_C39_col": ["2023 Porce"], "NS_C39_cmb": ["Cedro"], "NS_C39_tir": ["Lineal Cedro"], "NS_C40_col": ["Álamo"], "NS_C40_cmb": ["Gris Ártico"], "NS_C40_tir": ["Uñero Peke Ártico"], "NS_C41_col": ["Soft Blanco"], "NS_C41_cmb": ["Loto"], "NS_C41_tir": ["Lineal Loto"], "NS_C42_col": ["Álamo"], "NS_C42_cmb": ["Ratón"], "NS_C42_tir": ["Push"], "NS_C43_col": ["Loto"], "NS_C43_cmb": ["Liso Tei"], "NS_C43_tir": ["Push"], "NS_C44_col": ["Ratón"], "NS_C44_cmb": ["Álamo", "Forja Ratón"], "NS_C44_tir": ["Push"], "NS_C45_col": ["Grafito"], "NS_C45_cmb": ["Loto", "Forja Negro"], "NS_C45_tir": ["Lineal Grafito", "Push"], "NS_C46_col": ["Cedro"], "NS_C46_cmb": ["Ratón", "Forja Ratón"], "NS_C46_tir": ["Lineal Ratón", "Push"], "NS_C47_col": ["Ratón"], "NS_C47_cmb": ["Lido 05"], "NS_C47_tir": ["Lineal Ratón"], "NS_C48_col": ["Loto"], "NS_C48_cmb": ["Fiordo", "Forja Fiordo"], "NS_C48_tir": ["Lineal Fiordo", "Push"], "NS_C49_col": ["Loto"], "NS_C49_cmb": ["Grafito"], "NS_C49_tir": ["Semigola Grafito", "Soul Grafito"], "NS_C49_pcr": ["Marco Negro", "Cristal Parsol"], "NS_C50_col": ["Álamo"], "NS_C50_cmb": ["Gris Ártico"], "NS_C50_tir": ["Lineal Gris Ártico"], "NS_C51_col": ["Soft Blanco"], "NS_C51_cmb": ["Álamo"], "NS_C51_tir": ["Semigola Blanco"], "NS_C52_col": ["Ratón"], "NS_C52_tir": ["Semigola Ratón"], "NS_C53_col": ["Soft Blanco"], "NS_C53_cmb": ["Liso Tei", "Tapizado Lido 10"], "NS_C54_col": ["Arce"], "NS_C54_cmb": ["Nature Caliza"], "NS_C54_tir": ["Semigola Teide", "Push"], "NS_C55_col": ["Arce"], "NS_C55_cmb": ["Fiordo"], "NS_C55_tir": ["Soul Teide"], "NS_C55_pcr": ["Marco Teide", "Cristal Parsol"], "NS_C56_col": ["2023 Porce"], "NS_C56_cmb": ["Nature Caliza"], "NS_C56_tir": ["Semigola Grafito", "Uñero Maxi Grafito"], "NS_C57_col": ["Loto"], "NS_C57_cmb": ["Gris Ártico"], "NS_C57_tir": ["Semigola Grafito"], "NS_C58_col": ["Soft Blanco"], "NS_C58_cmb": ["Nature Caliza"], "NS_C58_tir": ["Gola Blanco", "Push"], "NS_C59_col": ["Álamo"], "NS_C59_cmb": ["Ratón"], "NS_C59_tir": ["Gola Teide", "Uñero Maxi Teide"], "NS_C60_col": ["Gris Ártico"], "NS_C60_cmb": ["Loto"], "NS_C60_tir": ["Uñero Maxi Ártico"], "NS_C61_col": ["Ratón"], "NS_C61_cmb": ["Grafito"], "NS_C61_tir": ["Semigola Ratón"], "NS_C62_col": ["2023 Porce"], "NS_C62_cmb": ["Cedro"], "NS_C62_tir": ["Lineal Cedro", "Soul Blanco"], "NS_C63_col": ["Soft Blanco"], "NS_C63_cmb": ["Loto"], "NS_C63_pcr": ["Marco Blanco", "Cristal Parsol"], "NS_C64_col": ["Soft Blanco"], "NS_C64_cmb": ["Cedro", "Liso Ari"], "NS_C64_prf": ["Blanco"], "NS_C65_col": ["Ratón"], "NS_C65_cmb": ["Loto"], "NS_C65_prf": ["Ratón"], "NS_C66_col": ["Cedro"], "NS_C66_prf": ["Ratón"], "NS_C67_col": ["2023 Porce"], "NS_C67_cmb": ["Álamo"], "NS_C67_prf": ["Blanco"], "NS_C68_col": ["Soft Blanco"], "NS_C68_cmb": ["Nature Caliza"], "NS_C68_tir": ["Push"], "NS_C69_col": ["Álamo"], "NS_C69_cmb": ["Liso Ari"], "NS_C69_tir": ["Push"]}},
    modelos: [
      {cod:"NIGHT", nombre:"STYLE NIGHT", script:"tarifas_907/catalogo_907_night.js", variable:"CATALOGO_907_NIGHT", carpeta:"tarifas_907/img", color:"#2f4a3a", precioPunto:2.70, dto:15, guiaTab:0}
    ]
  },
  "818": {
    nombre: "818-Gómez López",
    precioPunto: 2.18, dtoMax: 25,
    guia: [{"t": "Astral · Características técnicas y colores", "img": "tarifas_818/img/as_02.jpg"}, {"t": "Astral · Combinación de colores", "img": "tarifas_818/img/as_05.jpg"}, {"t": "Boreal · Características técnicas y colores", "img": "tarifas_818/img/bo_02.jpg"}, {"t": "Boreal · Combinación de colores", "img": "tarifas_818/img/bo_05.jpg"}, {"t": "Boreal · Tiradores 1 y 2", "img": "tarifas_818/img/bo_12.jpg"}],
    opciones: {"guiaTab": 0, "sets": {"GL_AS_COL": ["Apolo", "Zeus", "Piscis", "Elegan", "Grafito"], "GL_BO_COL": ["Apolo", "Zeus", "Piscis", "Elegan", "Grafito", "Blanco"], "GL_BO_TIR": ["Tirador 1", "Tirador 2"], "GL_BO_ALTO": ["Alto 220 cm", "Alto 240 cm"]}},
    modelos: [
      {cod:"ASTRAL", nombre:"ASTRAL", script:"tarifas_818/catalogo_818_astral.js", variable:"CATALOGO_818_ASTRAL", carpeta:"tarifas_818/img", color:"#7a6a5c", precioPunto:2.18, dto:25, guiaTab:0, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/Dormitorios/ASTRAL%20GOMEZ%20LOPEZ.pdf"},
      {cod:"BOREAL", nombre:"BOREAL", script:"tarifas_818/catalogo_818_boreal.js", variable:"CATALOGO_818_BOREAL", carpeta:"tarifas_818/img", color:"#4f6b4a", precioPunto:2.18, dto:25, guiaTab:2, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/Dormitorios/BOREAL%20GOMEZ%20LOPEZ.pdf"}
    ]
  },
  "918": {
    nombre: "918-Relax",
    precioPunto: 1.00, dtoMax: 0,
    opciones: {"sets": {"PK_ACAB": ["Blanco", "Cerezo", "Natural"]}},
    modelos: [
      {cod:"TG26", nombre:"TARIFA GENERAL 2026 (PVP fábrica)", script:"tarifas_918/catalogo_918_tg26.js", variable:"CATALOGO_918_TG26", carpeta:"tarifas_918/img", color:"#1b4f8a", precioPunto:1.00, dto:45, dtoTope:55},
      {cod:"VERSALLES", nombre:"VERSALLES V2", script:"tarifas_918/catalogo_918_versalles.js", variable:"CATALOGO_918_VERSALLES", carpeta:"tarifas_918/img", color:"#2f6fb0", precioPunto:1.00, dto:0},
      {cod:"NIZA", nombre:"NIZA V2", script:"tarifas_918/catalogo_918_niza.js", variable:"CATALOGO_918_NIZA", carpeta:"tarifas_918/img", color:"#2f6fb0", precioPunto:1.00, dto:0},
      {cod:"MONACO", nombre:"MÓNACO", script:"tarifas_918/catalogo_918_monaco.js", variable:"CATALOGO_918_MONACO", carpeta:"tarifas_918/img", color:"#2f6fb0", precioPunto:1.00, dto:0},
      {cod:"MANILA", nombre:"MANILA", script:"tarifas_918/catalogo_918_manila.js", variable:"CATALOGO_918_MANILA", carpeta:"tarifas_918/img", color:"#2f6fb0", precioPunto:1.00, dto:0},
      {cod:"MANILA18", nombre:"MANILA-18", script:"tarifas_918/catalogo_918_manila18.js", variable:"CATALOGO_918_MANILA18", carpeta:"tarifas_918/img", color:"#2f6fb0", precioPunto:1.00, dto:0},
      {cod:"PACKGM", nombre:"Pack Oferta Gaviota+Musa", script:"tarifas_918/catalogo_918_pack.js", variable:"CATALOGO_918_PACK", carpeta:"tarifas_918/img", color:"#c0392b", precioPunto:1.00, dto:0}
    ]
  },
  "772": {
    nombre: "772-Hilding",
    precioPunto: 1.00, dtoMax: 0,
    modelos: [
      {cod:"COLCHONES", nombre:"Colchones (PVP -35%)", script:"tarifas_772/catalogo_772_colchones.js", variable:"CATALOGO_772_COLCHONES", carpeta:"tarifas_772/img", color:"#6a4c93", precioPunto:1.00, dto:35},
      {cod:"CNP", nombre:"Canapés y complementos (neto)", script:"tarifas_772/catalogo_772_cnp.js", variable:"CATALOGO_772_CNP", carpeta:"tarifas_772/img", color:"#2f6fb0", precioPunto:1.00, dto:0},
      {cod:"SOMIER", nombre:"Somieres y almohadas (neto)", script:"tarifas_772/catalogo_772_somier.js", variable:"CATALOGO_772_SOMIER", carpeta:"tarifas_772/img", color:"#2e7d32", precioPunto:1.00, dto:0}
    ]
  },
  "5014": {
    nombre: "5014-Flexan",
    precioPunto: 1.00, dtoMax: 10,
    guia: [{"t": "Muestrario de colores de canapés", "img": "tarifas_5014/img/fx_colores_canapes.jpg"}],
    opciones: {"sets": {"FX_L_IMPERIAL-80": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+42 pts)"], "FX_L_IMPERIAL-90": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+42 pts)"], "FX_L_IMPERIAL-105": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+45 pts)"], "FX_L_IMPERIAL-120": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+50 pts)"], "FX_L_IMPERIAL-135": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+50 pts)"], "FX_L_IMPERIAL-150": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+56 pts)"], "FX_L_IMPERIAL-160": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+61 pts)"], "FX_L_IMPERIAL-180": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+67 pts)"], "FX_L_JUNIOR-80": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+24 pts)"], "FX_L_JUNIOR-90": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+24 pts)"], "FX_L_JUNIOR-105": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+27 pts)"], "FX_L_PALACE-80": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+35 pts)"], "FX_L_PALACE-90": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+35 pts)"], "FX_L_PALACE-105": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+38 pts)"], "FX_L_PALACE-120": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+44 pts)"], "FX_L_PALACE-135": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+44 pts)"], "FX_L_PALACE-150": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+49 pts)"], "FX_L_PALACE-160": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+53 pts)"], "FX_L_PALACE-180": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+57 pts)"], "FX_L_JUNIOR-80-2": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+24 pts)"], "FX_L_JUNIOR-90-2": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+24 pts)"], "FX_L_JUNIOR-105-2": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+27 pts)"], "FX_L_THOR-80": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+24 pts)"], "FX_L_THOR-90": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+24 pts)"], "FX_L_THOR-105": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+27 pts)"], "FX_L_THOR-120": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+33 pts)"], "FX_L_THOR-135": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+33 pts)"], "FX_L_THOR-150": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+37 pts)"], "FX_L_THOR-160": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+41 pts)"], "FX_L_SIDNEY-90": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+44 pts)"], "FX_L_SIDNEY-105": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+49 pts)"], "FX_L_SIDNEY-135": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+57 pts)"], "FX_L_SIDNEY-150": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+65 pts)"], "FX_L_SIDNEY-160": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+79 pts)"], "FX_L_SIDNEY-180": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+92 pts)"], "FX_L_TIVOLI-80": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+34 pts)"], "FX_L_TIVOLI-90": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+34 pts)"], "FX_L_TIVOLI-105": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+40 pts)"], "FX_L_TIVOLI-120": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+43 pts)"], "FX_L_TIVOLI-135": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+43 pts)"], "FX_L_TIVOLI-150": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+51 pts)"], "FX_L_TIVOLI-160": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+58 pts)"], "FX_L_TIVOLI-180": ["Largo 190 (estándar)", "Largo 2 metros: +10% (+67 pts)"]}},
    modelos: [
      {cod:"ENSACADOS", nombre:"Colchones muelles ensacados", script:"tarifas_5014/catalogo_5014_ensacados.js", variable:"CATALOGO_5014_ENSACADOS", carpeta:"tarifas_5014/img", color:"#6a4c93", precioPunto:1.00, dto:10},
      {cod:"BOX", nombre:"Colchones sistema box-muelles", script:"tarifas_5014/catalogo_5014_box.js", variable:"CATALOGO_5014_BOX", carpeta:"tarifas_5014/img", color:"#2f6fb0", precioPunto:1.00, dto:10},
      {cod:"NUCLEO", nombre:"Colchones núcleo", script:"tarifas_5014/catalogo_5014_nucleo.js", variable:"CATALOGO_5014_NUCLEO", carpeta:"tarifas_5014/img", color:"#2e7d32", precioPunto:1.00, dto:10},
      {cod:"CANAPES", nombre:"Canapés y base tapizada", script:"tarifas_5014/catalogo_5014_canapes.js", variable:"CATALOGO_5014_CANAPES", carpeta:"tarifas_5014/img", color:"#b5651d", precioPunto:1.00, dto:10, guiaTab:0},
      {cod:"SOMIERES", nombre:"Somieres, geriatría y patas", script:"tarifas_5014/catalogo_5014_somieres.js", variable:"CATALOGO_5014_SOMIERES", carpeta:"tarifas_5014/img", color:"#8b5e3c", precioPunto:1.00, dto:10},
      {cod:"ALMOHADAS", nombre:"Almohadas, fundas y protectores", script:"tarifas_5014/catalogo_5014_almohadas.js", variable:"CATALOGO_5014_ALMOHADAS", carpeta:"tarifas_5014/img", color:"#c2185b", precioPunto:1.00, dto:10},
      {cod:"OFERTAS", nombre:"Colchones OFERTAS ESPECIALES (dto. -20%)", script:"tarifas_5014/catalogo_5014_ofertas.js", variable:"CATALOGO_5014_OFERTAS", carpeta:"tarifas_5014/img", color:"#d32f2f", precioPunto:1.00, dto:20, dtoTope:30}
    ]
  },
  "1034": {
    nombre: "1034-Frances Bañon",
    precioPunto: 7.12, dtoMax: 25,
    opciones: {"sets": {"FB_COLCH3": ["12 cm (de serie)", "12 cm con Visco (+10 pts)", "15 cm (+10 pts)", "15 cm con Visco (+15 pts)"], "FB_COLCH15": ["15 cm (de serie)", "15 cm con Visco (+10 pts)"], "FB_RUEDAS": ["Sin ruedas", "Con sistema de desplazamiento con ruedas (+25 pts)"], "FB_MEC": ["Color de serie", "Color del mecanismo (+10 pts)"], "FB_COLCH": ["12 cm (de serie)", "12 cm con Visco (+10 pts)", "15 cm (+10 pts)", "15 cm con Visco (+15 pts)", "18 cm (+25 pts)", "18 cm con Visco (+35 pts)"]}},
    modelos: [
      {cod:"FASTER", nombre:"MODELO FASTER", script:"tarifas_1034/catalogo_1034_faster.js", variable:"CATALOGO_1034_FASTER", carpeta:"tarifas_1034/img", color:"#7b4f7b", precioPunto:7.12, dto:25},
      {cod:"NUEVOS", nombre:"MODELOS NUEVOS", script:"tarifas_1034/catalogo_1034_nuevos.js", variable:"CATALOGO_1034_NUEVOS", carpeta:"tarifas_1034/img", color:"#9a9a1e", precioPunto:7.12, dto:25}
    ]
  },
  "304": {
    nombre: "304-Chitra",
    precioPunto: 2.80, dtoMax: 20,
    modelos: [
      {cod:"SILLONES", nombre:"SILLONES", script:"tarifas_304/catalogo_304_sillones.js", variable:"CATALOGO_304_SILLONES", carpeta:"tarifas_304/img", color:"#a0522d", precioPunto:2.80, dto:20},
      {cod:"SOFAS", nombre:"SOFÁS", script:"tarifas_304/catalogo_304_sofas.js", variable:"CATALOGO_304_SOFAS", carpeta:"tarifas_304/img", color:"#2e6f6f", precioPunto:2.80, dto:20}
    ]
  },
  "1299B": {
    nombre: "1299-BOGAL",
    precioPunto: 2.55, dtoMax: 25,
    modelos: [
      {cod:"BUTAC", nombre:"Butacas y sofás relax", script:"tarifas_1299b/catalogo_1299b_butac.js", variable:"CATALOGO_1299B_BUTAC", carpeta:"tarifas_1299b/img", color:"#7a6a58", precioPunto:2.55, dto:25},
      {cod:"CABEZ", nombre:"Cabezales tapizados", script:"tarifas_1299b/catalogo_1299b_cabez.js", variable:"CATALOGO_1299B_CABEZ", carpeta:"tarifas_1299b/img", color:"#c0603a", precioPunto:2.55, dto:25}
    ]
  },
  "1299C": {
    nombre: "1299-Bogal-Cabeceros",
    precioPunto: 2.55, dtoMax: 25,
    modelos: [
      {cod:"CABEZ", nombre:"Cabezales tapizados", script:"tarifas_1299b/catalogo_1299b_cabez.js", variable:"CATALOGO_1299B_CABEZ", carpeta:"tarifas_1299b/img", color:"#c0603a", precioPunto:2.55, dto:25},
      {cod:"BUTAC", nombre:"Butacas y sofás relax", script:"tarifas_1299b/catalogo_1299b_butac.js", variable:"CATALOGO_1299B_BUTAC", carpeta:"tarifas_1299b/img", color:"#7a6a58", precioPunto:2.55, dto:25}
    ]
  },
  "684": {
    nombre: "684-Pinald",
    precioPunto: 1.45, dtoMax: 25,
    desplegable: true,
    visorFotos: "684_PINALD",
    catalogoDirecto: "https://factoriajose-source.github.io/catalogos-factoria/684_PINALD/Catalogo%20Nov.%2023%20PINALD.pdf",
    /* Acabados y telas: botón "Ver acabados y telas" (guia) + desplegables por línea (opciones.sets). Puntos extra en el texto "(+N pts)" o "(-N pts)". */
    guia: [{"t": "Melaminas (1)", "img": "tarifas_684/img/g684_01.jpg"}, {"t": "Melaminas (2)", "img": "tarifas_684/img/g684_02.jpg"}, {"t": "Melaminas (3)", "img": "tarifas_684/img/g684_03.jpg"}, {"t": "Lacados y barnices", "img": "tarifas_684/img/g684_04.jpg"}, {"t": "Laminado fenólico", "img": "tarifas_684/img/g684_05.jpg"}, {"t": "Metales", "img": "tarifas_684/img/g684_06.jpg"}, {"t": "Telas (1)", "img": "tarifas_684/img/g684_07.jpg"}, {"t": "Telas (2)", "img": "tarifas_684/img/g684_08.jpg"}, {"t": "Equivalencias colores (1)", "img": "tarifas_684/img/g684_09.jpg"}, {"t": "Equivalencias colores (2)", "img": "tarifas_684/img/g684_10.jpg"}],
    opciones: {"guiaTab": 0, "sets": {"MEL": ["S-13", "S-14", "S-15", "S-16", "S-17", "S-18", "S-19", "S-22", "S-23", "S-24", "S-28", "S-29", "S-33", "S-34", "S-37", "S-40", "S-42", "S-43", "S-44", "S-46", "S-47", "S-48", "S-60", "S-74"], "MET": ["Talco", "Moka", "Cava", "Ferro", "Óleo", "Sable"], "MAD": [{"grupo": "Lacados", "items": ["Blanco", "Crepe", "Seda", "Antracita"]}, {"grupo": "Barnices", "items": ["Hielo", "Frida", "Natural", "Amazona", "Sabi", "Valentina", "Iron", "Wabi", "Carbón"]}, {"grupo": "Metales", "items": ["Talco", "Moka", "Cava", "Ferro", "Óleo", "Sable"]}], "TELA_A": [{"grupo": "Alexander (Serie A)", "items": ["X-CRUDO", "X-ROSA", "X-CHOCO", "X-MOSTAZA", "X-ARENA", "X-PIEDRA", "X-PLATA", "X-GRIS"]}, {"grupo": "Madone (Serie A)", "items": ["M-BLANCO ROTO", "M-ROSA", "M-PLATA", "M-MOSTAZA", "M-AGUA MARINA", "M-GRIS", "M-PIEDRA", "M-NEGRO"]}], "TELA_B": [{"grupo": "Ares (Serie B)", "items": ["A-BLANCO", "A-PIEDRA", "A-PLATA", "A-ANTRACITA", "A-GRIS", "A-NEGRO", "A-CHOCO", "A-MOSTAZA"]}], "TELA_R": ["Rustika", "Visual", "Froca"]}},
    modelos: [
      {cod:"AUX", nombre:"Pinald · Mesas, taburetes y sillas", script:"tarifas_684/catalogo_684_pinald.js", variable:"CATALOGO_684_PINALD", carpeta:"tarifas_684/img", color:"#3f6b4a"}
    ]
  },
  "1120": {
    nombre: "1120-Mopal Tapizados",
    /* Familia Tapicería · tarifa por PUNTOS: valor punto 2.05 · dto. máx. vendedores 25 %. Columnas = series A, B, C, D, Cliente, Promo y Premium. */
    precioPunto: 2.05, dtoMax: 25,
    desplegable: true,
    /* Dos desplegables de modelo: sofás cama por un lado y el resto por otro (cada modelo lleva grupo cama o resto) */
    gruposModelo: [{cod:"cama", titulo:"Sofás cama"}, {cod:"resto", titulo:"Resto de modelos (relax, sillones, butacas…)"}],
    modelos: [
      {cod:"GRACE", nombre:"Grace (sofá cama y sillón)", script:"tarifas_1120/catalogo_1120_grace.js", variable:"CATALOGO_1120_GRACE", carpeta:"tarifas_1120/img", color:"#7a4f9a", grupo:"cama"},
      {cod:"NADIR", nombre:"Nadir (sofá cama)", script:"tarifas_1120/catalogo_1120_nadir.js", variable:"CATALOGO_1120_NADIR", carpeta:"tarifas_1120/img", color:"#b0603a", grupo:"cama"},
      {cod:"DUNIA", nombre:"Dunia (sofá cama)", script:"tarifas_1120/catalogo_1120_dunia.js", variable:"CATALOGO_1120_DUNIA", carpeta:"tarifas_1120/img", color:"#3a7a5a", grupo:"cama"},
      {cod:"ADELA", nombre:"Adela (sofá cama)", script:"tarifas_1120/catalogo_1120_adela.js", variable:"CATALOGO_1120_ADELA", carpeta:"tarifas_1120/img", color:"#a0522d", grupo:"cama"},
      {cod:"MOKA", nombre:"Moka (sofá cama)", script:"tarifas_1120/catalogo_1120_moka.js", variable:"CATALOGO_1120_MOKA", carpeta:"tarifas_1120/img", color:"#2e6f8f", grupo:"cama"},
      {cod:"GOLD", nombre:"Gold (sofá cama)", script:"tarifas_1120/catalogo_1120_gold.js", variable:"CATALOGO_1120_GOLD", carpeta:"tarifas_1120/img", color:"#8a6a2a", grupo:"cama"},
      {cod:"TESLA", nombre:"Tesla (sofá cama)", script:"tarifas_1120/catalogo_1120_tesla.js", variable:"CATALOGO_1120_TESLA", carpeta:"tarifas_1120/img", color:"#9a3a5a", grupo:"cama"},
      {cod:"VIGO", nombre:"Vigo (sofá cama)", script:"tarifas_1120/catalogo_1120_vigo.js", variable:"CATALOGO_1120_VIGO", carpeta:"tarifas_1120/img", color:"#4a6a9a", grupo:"cama"},
      {cod:"ZAIRA", nombre:"Zaira (sofá cama)", script:"tarifas_1120/catalogo_1120_zaira.js", variable:"CATALOGO_1120_ZAIRA", carpeta:"tarifas_1120/img", color:"#6a8a3a", grupo:"cama"},
      {cod:"TRIANA", nombre:"Triana (sofá cama)", script:"tarifas_1120/catalogo_1120_triana.js", variable:"CATALOGO_1120_TRIANA", carpeta:"tarifas_1120/img", color:"#7a7a7a", grupo:"cama"},
      {cod:"OLIVIA", nombre:"Olivia (sofá cama)", script:"tarifas_1120/catalogo_1120_olivia.js", variable:"CATALOGO_1120_OLIVIA", carpeta:"tarifas_1120/img", color:"#c04a4a", grupo:"cama"},
      {cod:"CHANEL", nombre:"Chanel (sofá cama)", script:"tarifas_1120/catalogo_1120_chanel.js", variable:"CATALOGO_1120_CHANEL", carpeta:"tarifas_1120/img", color:"#3a8a8a", grupo:"cama"},
      {cod:"TANIA", nombre:"Tania (sofá cama)", script:"tarifas_1120/catalogo_1120_tania.js", variable:"CATALOGO_1120_TANIA", carpeta:"tarifas_1120/img", color:"#8a4a8a", grupo:"cama"},
      {cod:"HUGO", nombre:"Hugo (sofá cama)", script:"tarifas_1120/catalogo_1120_hugo.js", variable:"CATALOGO_1120_HUGO", carpeta:"tarifas_1120/img", color:"#5a7a2a", grupo:"cama"},
      {cod:"UNAI", nombre:"Unai (sofá cama)", script:"tarifas_1120/catalogo_1120_unai.js", variable:"CATALOGO_1120_UNAI", carpeta:"tarifas_1120/img", color:"#2a5a7a", grupo:"cama"},
      {cod:"BARI", nombre:"Bari (sofá cama)", script:"tarifas_1120/catalogo_1120_bari.js", variable:"CATALOGO_1120_BARI", carpeta:"tarifas_1120/img", color:"#aa7a3a", grupo:"cama"},
      {cod:"NEREA", nombre:"Nerea (sofá cama)", script:"tarifas_1120/catalogo_1120_nerea.js", variable:"CATALOGO_1120_NEREA", carpeta:"tarifas_1120/img", color:"#6a4a3a", grupo:"cama"},
      {cod:"KARINA", nombre:"Karina (sofá cama)", script:"tarifas_1120/catalogo_1120_karina.js", variable:"CATALOGO_1120_KARINA", carpeta:"tarifas_1120/img", color:"#4a8a6a", grupo:"cama"},
      {cod:"ANDREA", nombre:"Andrea (sofá cama)", script:"tarifas_1120/catalogo_1120_andrea.js", variable:"CATALOGO_1120_ANDREA", carpeta:"tarifas_1120/img", color:"#9a5a2a", grupo:"cama"},
      {cod:"RHIN", nombre:"Rhin (sofá cama)", script:"tarifas_1120/catalogo_1120_rhin.js", variable:"CATALOGO_1120_RHIN", carpeta:"tarifas_1120/img", color:"#7a4f9a", grupo:"cama"},
      {cod:"TEMPO", nombre:"Tempo (sofá cama)", script:"tarifas_1120/catalogo_1120_tempo.js", variable:"CATALOGO_1120_TEMPO", carpeta:"tarifas_1120/img", color:"#b0603a", grupo:"cama"},
      {cod:"CRONO", nombre:"Crono (sofá cama)", script:"tarifas_1120/catalogo_1120_crono.js", variable:"CATALOGO_1120_CRONO", carpeta:"tarifas_1120/img", color:"#3a7a5a", grupo:"cama"},
      {cod:"KATA", nombre:"Kata (sofá cama)", script:"tarifas_1120/catalogo_1120_kata.js", variable:"CATALOGO_1120_KATA", carpeta:"tarifas_1120/img", color:"#a0522d", grupo:"cama"},
      {cod:"AROA", nombre:"Aroa (sofá cama)", script:"tarifas_1120/catalogo_1120_aroa.js", variable:"CATALOGO_1120_AROA", carpeta:"tarifas_1120/img", color:"#2e6f8f", grupo:"cama"},
      {cod:"ITALO", nombre:"Ítalo (sofá cama)", script:"tarifas_1120/catalogo_1120_italo.js", variable:"CATALOGO_1120_ITALO", carpeta:"tarifas_1120/img", color:"#8a6a2a", grupo:"cama"},
      {cod:"GRECIA", nombre:"Grecia (sofá cama)", script:"tarifas_1120/catalogo_1120_grecia.js", variable:"CATALOGO_1120_GRECIA", carpeta:"tarifas_1120/img", color:"#9a3a5a", grupo:"cama"},
      {cod:"THAIS", nombre:"Thais (sofá cama)", script:"tarifas_1120/catalogo_1120_thais.js", variable:"CATALOGO_1120_THAIS", carpeta:"tarifas_1120/img", color:"#4a6a9a", grupo:"cama"},
      {cod:"DANTE", nombre:"Dante (sofá cama)", script:"tarifas_1120/catalogo_1120_dante.js", variable:"CATALOGO_1120_DANTE", carpeta:"tarifas_1120/img", color:"#6a8a3a", grupo:"cama"},
      {cod:"GOYA", nombre:"Goya (sofá cama)", script:"tarifas_1120/catalogo_1120_goya.js", variable:"CATALOGO_1120_GOYA", carpeta:"tarifas_1120/img", color:"#7a7a7a", grupo:"cama"},
      {cod:"MINI", nombre:"Mini (sofá cama)", script:"tarifas_1120/catalogo_1120_mini.js", variable:"CATALOGO_1120_MINI", carpeta:"tarifas_1120/img", color:"#c04a4a", grupo:"cama"},
      {cod:"FEDRA", nombre:"Fedra (sofá cama)", script:"tarifas_1120/catalogo_1120_fedra.js", variable:"CATALOGO_1120_FEDRA", carpeta:"tarifas_1120/img", color:"#3a8a8a", grupo:"cama"},
      {cod:"SUSAN", nombre:"Susan (sofá cama)", script:"tarifas_1120/catalogo_1120_susan.js", variable:"CATALOGO_1120_SUSAN", carpeta:"tarifas_1120/img", color:"#8a4a8a", grupo:"cama"},
      {cod:"DANA", nombre:"Dana (sofá cama)", script:"tarifas_1120/catalogo_1120_dana.js", variable:"CATALOGO_1120_DANA", carpeta:"tarifas_1120/img", color:"#5a7a2a", grupo:"cama"},
      {cod:"BETY", nombre:"Bety (sofá cama)", script:"tarifas_1120/catalogo_1120_bety.js", variable:"CATALOGO_1120_BETY", carpeta:"tarifas_1120/img", color:"#2a5a7a", grupo:"cama"},
      {cod:"MEGA", nombre:"Mega (sofá relax)", script:"tarifas_1120/catalogo_1120_mega.js", variable:"CATALOGO_1120_MEGA", carpeta:"tarifas_1120/img", color:"#aa7a3a", grupo:"resto"},
      {cod:"BETA", nombre:"Beta (sofá relax)", script:"tarifas_1120/catalogo_1120_beta.js", variable:"CATALOGO_1120_BETA", carpeta:"tarifas_1120/img", color:"#6a4a3a", grupo:"resto"},
      {cod:"BOREAL", nombre:"Boreal (sofá relax deslizante)", script:"tarifas_1120/catalogo_1120_boreal.js", variable:"CATALOGO_1120_BOREAL", carpeta:"tarifas_1120/img", color:"#4a8a6a", grupo:"resto"},
      {cod:"IBIZA", nombre:"Ibiza (sofá deslizante)", script:"tarifas_1120/catalogo_1120_ibiza.js", variable:"CATALOGO_1120_IBIZA", carpeta:"tarifas_1120/img", color:"#9a5a2a", grupo:"resto"},
      {cod:"MILAN", nombre:"Milán (sofá relax o fijo)", script:"tarifas_1120/catalogo_1120_milan.js", variable:"CATALOGO_1120_MILAN", carpeta:"tarifas_1120/img", color:"#7a4f9a", grupo:"resto"},
      {cod:"BLACK", nombre:"Black (sillón giratorio)", script:"tarifas_1120/catalogo_1120_black.js", variable:"CATALOGO_1120_BLACK", carpeta:"tarifas_1120/img", color:"#b0603a", grupo:"resto"},
      {cod:"GALA", nombre:"Gala (sillón giratorio)", script:"tarifas_1120/catalogo_1120_gala.js", variable:"CATALOGO_1120_GALA", carpeta:"tarifas_1120/img", color:"#3a7a5a", grupo:"resto"},
      {cod:"IKER", nombre:"Iker (sillón relax manual)", script:"tarifas_1120/catalogo_1120_iker.js", variable:"CATALOGO_1120_IKER", carpeta:"tarifas_1120/img", color:"#a0522d", grupo:"resto"},
      {cod:"OLGA", nombre:"Olga (sillón relax manual o elevador)", script:"tarifas_1120/catalogo_1120_olga.js", variable:"CATALOGO_1120_OLGA", carpeta:"tarifas_1120/img", color:"#2e6f8f", grupo:"resto"},
      {cod:"ALMA", nombre:"Alma (sillón relax manual o elevador)", script:"tarifas_1120/catalogo_1120_alma.js", variable:"CATALOGO_1120_ALMA", carpeta:"tarifas_1120/img", color:"#8a6a2a", grupo:"resto"},
      {cod:"RIVER", nombre:"River (sillón relax elevador)", script:"tarifas_1120/catalogo_1120_river.js", variable:"CATALOGO_1120_RIVER", carpeta:"tarifas_1120/img", color:"#9a3a5a", grupo:"resto"},
      {cod:"ROMA", nombre:"Roma (sillón relax manual o elevador)", script:"tarifas_1120/catalogo_1120_roma.js", variable:"CATALOGO_1120_ROMA", carpeta:"tarifas_1120/img", color:"#4a6a9a", grupo:"resto"},
      {cod:"ALEXA", nombre:"Alexa (sillón relax manual o elevador)", script:"tarifas_1120/catalogo_1120_alexa.js", variable:"CATALOGO_1120_ALEXA", carpeta:"tarifas_1120/img", color:"#6a8a3a", grupo:"resto"},
      {cod:"ALBA", nombre:"Alba (sillón relax manual o elevador)", script:"tarifas_1120/catalogo_1120_alba.js", variable:"CATALOGO_1120_ALBA", carpeta:"tarifas_1120/img", color:"#7a7a7a", grupo:"resto"},
      {cod:"POL", nombre:"Pol (sillón relax manual)", script:"tarifas_1120/catalogo_1120_pol.js", variable:"CATALOGO_1120_POL", carpeta:"tarifas_1120/img", color:"#c04a4a", grupo:"resto"},
      {cod:"KIRA", nombre:"Kira (sillón manual)", script:"tarifas_1120/catalogo_1120_kira.js", variable:"CATALOGO_1120_KIRA", carpeta:"tarifas_1120/img", color:"#3a8a8a", grupo:"resto"},
      {cod:"LARA", nombre:"Lara (sillón relax manual)", script:"tarifas_1120/catalogo_1120_lara.js", variable:"CATALOGO_1120_LARA", carpeta:"tarifas_1120/img", color:"#8a4a8a", grupo:"resto"},
      {cod:"TELMA", nombre:"Telma (sillón relax motorizado)", script:"tarifas_1120/catalogo_1120_telma.js", variable:"CATALOGO_1120_TELMA", carpeta:"tarifas_1120/img", color:"#5a7a2a", grupo:"resto"},
      {cod:"STAR", nombre:"Star (sillón relax motorizado)", script:"tarifas_1120/catalogo_1120_star.js", variable:"CATALOGO_1120_STAR", carpeta:"tarifas_1120/img", color:"#2a5a7a", grupo:"resto"},
      {cod:"HELEN", nombre:"Helen (sillón relax motorizado)", script:"tarifas_1120/catalogo_1120_helen.js", variable:"CATALOGO_1120_HELEN", carpeta:"tarifas_1120/img", color:"#aa7a3a", grupo:"resto"},
      {cod:"SAUL", nombre:"Saul (sillón relax motorizado)", script:"tarifas_1120/catalogo_1120_saul.js", variable:"CATALOGO_1120_SAUL", carpeta:"tarifas_1120/img", color:"#6a4a3a", grupo:"resto"},
      {cod:"TEDY", nombre:"Tedy (sillón relax motorizado)", script:"tarifas_1120/catalogo_1120_tedy.js", variable:"CATALOGO_1120_TEDY", carpeta:"tarifas_1120/img", color:"#4a8a6a", grupo:"resto"},
      {cod:"CORAL", nombre:"Coral (sillón relax palanca, motorizado o elevador)", script:"tarifas_1120/catalogo_1120_coral.js", variable:"CATALOGO_1120_CORAL", carpeta:"tarifas_1120/img", color:"#9a5a2a", grupo:"resto"},
      {cod:"BIANCA", nombre:"Bianca (sillón relax palanca, motorizado y elevador)", script:"tarifas_1120/catalogo_1120_bianca.js", variable:"CATALOGO_1120_BIANCA", carpeta:"tarifas_1120/img", color:"#7a4f9a", grupo:"resto"},
      {cod:"LAURA", nombre:"Laura (sillón relax palanca, motorizado y elevador)", script:"tarifas_1120/catalogo_1120_laura.js", variable:"CATALOGO_1120_LAURA", carpeta:"tarifas_1120/img", color:"#b0603a", grupo:"resto"},
      {cod:"MILAN_S", nombre:"Milán (sillón relax)", script:"tarifas_1120/catalogo_1120_milan_s.js", variable:"CATALOGO_1120_MILAN_S", carpeta:"tarifas_1120/img", color:"#3a7a5a", grupo:"resto"},
      {cod:"ALICIA", nombre:"Alicia (sillón relax palanca, motorizado, elevador o giratorio)", script:"tarifas_1120/catalogo_1120_alicia.js", variable:"CATALOGO_1120_ALICIA", carpeta:"tarifas_1120/img", color:"#a0522d", grupo:"resto"},
      {cod:"LIA", nombre:"Lía (butaca fija)", script:"tarifas_1120/catalogo_1120_lia.js", variable:"CATALOGO_1120_LIA", carpeta:"tarifas_1120/img", color:"#2e6f8f", grupo:"resto"},
      {cod:"ASIA", nombre:"Asia (butaca fija y pouf)", script:"tarifas_1120/catalogo_1120_asia.js", variable:"CATALOGO_1120_ASIA", carpeta:"tarifas_1120/img", color:"#8a6a2a", grupo:"resto"},
      {cod:"CAPRI", nombre:"Capri (butaca fija)", script:"tarifas_1120/catalogo_1120_capri.js", variable:"CATALOGO_1120_CAPRI", carpeta:"tarifas_1120/img", color:"#9a3a5a", grupo:"resto"},
      {cod:"IZAN", nombre:"Izan (butaca fija)", script:"tarifas_1120/catalogo_1120_izan.js", variable:"CATALOGO_1120_IZAN", carpeta:"tarifas_1120/img", color:"#4a6a9a", grupo:"resto"},
      {cod:"BEA", nombre:"Bea (butaca)", script:"tarifas_1120/catalogo_1120_bea.js", variable:"CATALOGO_1120_BEA", carpeta:"tarifas_1120/img", color:"#6a8a3a", grupo:"resto"},
      {cod:"DIANA", nombre:"Diana (butaca y sofá fijo)", script:"tarifas_1120/catalogo_1120_diana.js", variable:"CATALOGO_1120_DIANA", carpeta:"tarifas_1120/img", color:"#7a7a7a", grupo:"resto"},
      {cod:"LOIRA", nombre:"Loira (butaca y pouf)", script:"tarifas_1120/catalogo_1120_loira.js", variable:"CATALOGO_1120_LOIRA", carpeta:"tarifas_1120/img", color:"#c04a4a", grupo:"resto"},
      {cod:"ENZO", nombre:"Enzo (butaca y sofá fijo)", script:"tarifas_1120/catalogo_1120_enzo.js", variable:"CATALOGO_1120_ENZO", carpeta:"tarifas_1120/img", color:"#3a8a8a", grupo:"resto"},
      {cod:"SHEILA", nombre:"Sheila (butaca y sofá fijo)", script:"tarifas_1120/catalogo_1120_sheila.js", variable:"CATALOGO_1120_SHEILA", carpeta:"tarifas_1120/img", color:"#8a4a8a", grupo:"resto"},
      {cod:"SONIA", nombre:"Sonia (butaca fija o balancín)", script:"tarifas_1120/catalogo_1120_sonia.js", variable:"CATALOGO_1120_SONIA", carpeta:"tarifas_1120/img", color:"#5a7a2a", grupo:"resto"},
      {cod:"POUFFS", nombre:"Pouffs y cojines", script:"tarifas_1120/catalogo_1120_pouffs.js", variable:"CATALOGO_1120_POUFFS", carpeta:"tarifas_1120/img", color:"#2a5a7a", grupo:"resto"},
      {cod:"COLCH", nombre:"Colchones, telas y accesorios", script:"tarifas_1120/catalogo_1120_colch.js", variable:"CATALOGO_1120_COLCH", carpeta:"tarifas_1120/img", color:"#aa7a3a", grupo:"resto"}
    ]
  },
  "7015": {
    nombre: "7015-Alma Sofas",
    /* Familia Tapicería · tarifa por PUNTOS: valor punto 2.00 · dto. máx. vendedores 20 %. Columnas = S. Oferta, Serie 1, Serie 2, Serie 3 y T. Cliente (tela del cliente). */
    precioPunto: 2.00, dtoMax: 20,
    desplegable: true,
    modelos: [
      {cod:"DUERO", nombre:"Duero (sofá y butaca)", script:"tarifas_7015/catalogo_7015_duero.js", variable:"CATALOGO_7015_DUERO", carpeta:"tarifas_7015/img", color:"#7a4f9a"},
      {cod:"TAJO", nombre:"Tajo", script:"tarifas_7015/catalogo_7015_tajo.js", variable:"CATALOGO_7015_TAJO", carpeta:"tarifas_7015/img", color:"#b0603a"},
      {cod:"LAGOS", nombre:"Lagos", script:"tarifas_7015/catalogo_7015_lagos.js", variable:"CATALOGO_7015_LAGOS", carpeta:"tarifas_7015/img", color:"#3a7a5a"},
      {cod:"EBRO", nombre:"Ebro", script:"tarifas_7015/catalogo_7015_ebro.js", variable:"CATALOGO_7015_EBRO", carpeta:"tarifas_7015/img", color:"#a0522d"},
      {cod:"VICTORIA", nombre:"Victoria", script:"tarifas_7015/catalogo_7015_victoria.js", variable:"CATALOGO_7015_VICTORIA", carpeta:"tarifas_7015/img", color:"#2e6f8f"},
      {cod:"ALCANTARA", nombre:"Alcántara", script:"tarifas_7015/catalogo_7015_alcantara.js", variable:"CATALOGO_7015_ALCANTARA", carpeta:"tarifas_7015/img", color:"#8a6a2a"},
      {cod:"ORELLANA", nombre:"Orellana", script:"tarifas_7015/catalogo_7015_orellana.js", variable:"CATALOGO_7015_ORELLANA", carpeta:"tarifas_7015/img", color:"#9a3a5a"},
      {cod:"CIJARA", nombre:"Cijara", script:"tarifas_7015/catalogo_7015_cijara.js", variable:"CATALOGO_7015_CIJARA", carpeta:"tarifas_7015/img", color:"#4a6a9a"},
      {cod:"ALQUEVA", nombre:"Alqueva", script:"tarifas_7015/catalogo_7015_alqueva.js", variable:"CATALOGO_7015_ALQUEVA", carpeta:"tarifas_7015/img", color:"#6a8a3a"},
      {cod:"COVADONGA", nombre:"Covadonga", script:"tarifas_7015/catalogo_7015_covadonga.js", variable:"CATALOGO_7015_COVADONGA", carpeta:"tarifas_7015/img", color:"#7a7a7a"},
      {cod:"IZNAJAR", nombre:"Iznajar", script:"tarifas_7015/catalogo_7015_iznajar.js", variable:"CATALOGO_7015_IZNAJAR", carpeta:"tarifas_7015/img", color:"#c04a4a"},
      {cod:"HURON", nombre:"Hurón", script:"tarifas_7015/catalogo_7015_huron.js", variable:"CATALOGO_7015_HURON", carpeta:"tarifas_7015/img", color:"#3a8a8a"},
      {cod:"ALANGE", nombre:"Alange", script:"tarifas_7015/catalogo_7015_alange.js", variable:"CATALOGO_7015_ALANGE", carpeta:"tarifas_7015/img", color:"#8a4a8a"},
      {cod:"NOGALES", nombre:"Nogales", script:"tarifas_7015/catalogo_7015_nogales.js", variable:"CATALOGO_7015_NOGALES", carpeta:"tarifas_7015/img", color:"#5a7a2a"},
      {cod:"MICHIGAN", nombre:"Michigan", script:"tarifas_7015/catalogo_7015_michigan.js", variable:"CATALOGO_7015_MICHIGAN", carpeta:"tarifas_7015/img", color:"#2a5a7a"},
      {cod:"SERENA", nombre:"Serena", script:"tarifas_7015/catalogo_7015_serena.js", variable:"CATALOGO_7015_SERENA", carpeta:"tarifas_7015/img", color:"#aa7a3a"},
      {cod:"SENA", nombre:"Sena", script:"tarifas_7015/catalogo_7015_sena.js", variable:"CATALOGO_7015_SENA", carpeta:"tarifas_7015/img", color:"#6a4a3a"},
      {cod:"VOLGA", nombre:"Volga", script:"tarifas_7015/catalogo_7015_volga.js", variable:"CATALOGO_7015_VOLGA", carpeta:"tarifas_7015/img", color:"#4a8a6a"},
      {cod:"AMAZONAS", nombre:"Amazonas", script:"tarifas_7015/catalogo_7015_amazonas.js", variable:"CATALOGO_7015_AMAZONAS", carpeta:"tarifas_7015/img", color:"#9a5a2a"},
      {cod:"JUCAR", nombre:"Júcar", script:"tarifas_7015/catalogo_7015_jucar.js", variable:"CATALOGO_7015_JUCAR", carpeta:"tarifas_7015/img", color:"#7a4f9a"},
      {cod:"NILO", nombre:"Nilo", script:"tarifas_7015/catalogo_7015_nilo.js", variable:"CATALOGO_7015_NILO", carpeta:"tarifas_7015/img", color:"#b0603a"},
      {cod:"NIGER", nombre:"Niger", script:"tarifas_7015/catalogo_7015_niger.js", variable:"CATALOGO_7015_NIGER", carpeta:"tarifas_7015/img", color:"#3a7a5a"},
      {cod:"JUNIOR", nombre:"Junior", script:"tarifas_7015/catalogo_7015_junior.js", variable:"CATALOGO_7015_JUNIOR", carpeta:"tarifas_7015/img", color:"#a0522d"},
      {cod:"CERVERA", nombre:"Cervera", script:"tarifas_7015/catalogo_7015_cervera.js", variable:"CATALOGO_7015_CERVERA", carpeta:"tarifas_7015/img", color:"#2e6f8f"},
      {cod:"PUFFS", nombre:"Puffs", script:"tarifas_7015/catalogo_7015_puffs.js", variable:"CATALOGO_7015_PUFFS", carpeta:"tarifas_7015/img", color:"#8a6a2a"},
      {cod:"SILES", nombre:"Siles (sofá cama)", script:"tarifas_7015/catalogo_7015_siles.js", variable:"CATALOGO_7015_SILES", carpeta:"tarifas_7015/img", color:"#9a3a5a"},
      {cod:"COJINES", nombre:"Cojines decoración", script:"tarifas_7015/catalogo_7015_cojines.js", variable:"CATALOGO_7015_COJINES", carpeta:"tarifas_7015/img", color:"#4a6a9a"}
    ]
  },
  "779": {
    nombre: "779-Kazzano",
    catalogoPdf: "https://factoriajose-source.github.io/catalogos-factoria/catalogos/Salones/Catalogo%20boll%20baja%20resolucion.pdf",
    /* Familia Salones · modelo Boll · tarifa por PUNTOS: valor punto 1.95 · dto. máx. vendedores 20 %. */
    precioPunto: 1.95, dtoMax: 20,
    desplegable: true,
    gruposModelo: [{"cod": "idx", "titulo": "Índice e información (acabados, colores, puertas)"}, {"cod": "bajos", "titulo": "Módulos BAJOS (por altura)"}, {"cod": "compl", "titulo": "Laterales, apoyos, estantes y paneles"}, {"cod": "altos", "titulo": "Módulos ALTOS, separadores y librerías"}, {"cod": "mesas", "titulo": "Mesas, espejos e iluminación"}, {"cod": "prop", "titulo": "PROPUESTAS (composiciones ya montadas)"}],
    guia: [{"t": "Cómo se combinan los acabados (tapa, trasera, frentes, interior)", "img": "tarifas_779/img/p005.jpg"}, {"t": "Acabados y materiales · maderas y piedras", "img": "tarifas_779/img/p006.jpg"}, {"t": "Acabados y materiales · unicolores, franjas y PUERTAS DE ALUMINIO Y CRISTALES", "img": "tarifas_779/img/p007.jpg"}, {"t": "Puertas y estantes de cristal · perfiles de aluminio · partes metálicas", "img": "tarifas_779/img/p013.jpg"}, {"t": "Tipos de apoyo incluidos en puntos", "img": "tarifas_779/img/p033.jpg"}, {"t": "Otros tipos de apoyo (no incluidos en puntos)", "img": "tarifas_779/img/p034.jpg"}],
    opciones: {"guiaTab": 2, "sets": {"KZ_ACAB": ["Roble Tokio", "Roble Americano", "Roble Slim", "Nogal Tierra", "Roble Coffee", "Roble Artesano", "Travertino", "Mármol", "Caliza", "Gris Pizarra", "Gris Humo", "Beige", "Blanco Seda", "Blue", "Verde Prado", "Arcilla", "Cera", "Lacado (indicar color en observaciones)"]}},
    modelos: [
      {cod:"IDX", nombre:"Boll · ÍNDICE de la tarifa (pulsa una línea para ir a la página)", script:"tarifas_779/catalogo_779_idx.js", variable:"CATALOGO_779_IDX", carpeta:"tarifas_779/img", color:"#5b3a29", grupo:"idx", guiaTab:0},
      {cod:"INFO", nombre:"Boll · Acabados, colores, puertas de aluminio y cristal, cómo pedir, guía rápida", script:"tarifas_779/catalogo_779_info.js", variable:"CATALOGO_779_INFO", carpeta:"tarifas_779/img", color:"#7a6a55", grupo:"idx", guiaTab:0},
      {cod:"B1632", nombre:"Boll · Bajos alto 16 y 32 (págs. 36-50)", script:"tarifas_779/catalogo_779_b1632.js", variable:"CATALOGO_779_B1632", carpeta:"tarifas_779/img", color:"#4a6b4a", grupo:"bajos", guiaTab:0},
      {cod:"B48", nombre:"Boll · Bajos alto 48 (págs. 51-62)", script:"tarifas_779/catalogo_779_b48.js", variable:"CATALOGO_779_B48", carpeta:"tarifas_779/img", color:"#4a6b4a", grupo:"bajos", guiaTab:0},
      {cod:"B80", nombre:"Boll · Bajos alto 80 (págs. 63-72)", script:"tarifas_779/catalogo_779_b80.js", variable:"CATALOGO_779_B80", carpeta:"tarifas_779/img", color:"#4a6b4a", grupo:"bajos", guiaTab:0},
      {cod:"B128", nombre:"Boll · Bajos alto 128 (págs. 73-82)", script:"tarifas_779/catalogo_779_b128.js", variable:"CATALOGO_779_B128", carpeta:"tarifas_779/img", color:"#4a6b4a", grupo:"bajos", guiaTab:0},
      {cod:"B144", nombre:"Boll · Bajos alto 144 (págs. 83-89)", script:"tarifas_779/catalogo_779_b144.js", variable:"CATALOGO_779_B144", carpeta:"tarifas_779/img", color:"#4a6b4a", grupo:"bajos", guiaTab:0},
      {cod:"B192", nombre:"Boll · Bajos alto 192 (págs. 90-93)", script:"tarifas_779/catalogo_779_b192.js", variable:"CATALOGO_779_B192", carpeta:"tarifas_779/img", color:"#4a6b4a", grupo:"bajos", guiaTab:0},
      {cod:"BVAR", nombre:"Boll · Bajos altura variable (págs. 94-95)", script:"tarifas_779/catalogo_779_bvar.js", variable:"CATALOGO_779_BVAR", carpeta:"tarifas_779/img", color:"#4a6b4a", grupo:"bajos", guiaTab:0},
      {cod:"LAT", nombre:"Boll · Laterales y sobretapas (págs. 98-104)", script:"tarifas_779/catalogo_779_lat.js", variable:"CATALOGO_779_LAT", carpeta:"tarifas_779/img", color:"#8a5a2b", grupo:"compl", guiaTab:0},
      {cod:"APO", nombre:"Boll · Apoyos, patas, bancadas, bases y tarimas (págs. 106-114)", script:"tarifas_779/catalogo_779_apo.js", variable:"CATALOGO_779_APO", carpeta:"tarifas_779/img", color:"#8a5a2b", grupo:"compl", guiaTab:0},
      {cod:"EST", nombre:"Boll · Estantes (págs. 116-120)", script:"tarifas_779/catalogo_779_est.js", variable:"CATALOGO_779_EST", carpeta:"tarifas_779/img", color:"#8a5a2b", grupo:"compl", guiaTab:0},
      {cod:"PAN", nombre:"Boll · Paneles: lisos, franjas, orgánicos, alistonados, TV (págs. 122-149)", script:"tarifas_779/catalogo_779_pan.js", variable:"CATALOGO_779_PAN", carpeta:"tarifas_779/img", color:"#8a5a2b", grupo:"compl", guiaTab:0},
      {cod:"ALT", nombre:"Boll · Módulos altos (págs. 152-163)", script:"tarifas_779/catalogo_779_alt.js", variable:"CATALOGO_779_ALT", carpeta:"tarifas_779/img", color:"#3b5b7a", grupo:"altos", guiaTab:0},
      {cod:"SEP", nombre:"Boll · Separadores de espacios (págs. 166-170)", script:"tarifas_779/catalogo_779_sep.js", variable:"CATALOGO_779_SEP", carpeta:"tarifas_779/img", color:"#3b5b7a", grupo:"altos", guiaTab:0},
      {cod:"LIB", nombre:"Boll · Librerías componibles de madera (págs. 171-175)", script:"tarifas_779/catalogo_779_lib.js", variable:"CATALOGO_779_LIB", carpeta:"tarifas_779/img", color:"#3b5b7a", grupo:"altos", guiaTab:0},
      {cod:"MET", nombre:"Boll · Librerías metálicas componibles (págs. 176-182)", script:"tarifas_779/catalogo_779_met.js", variable:"CATALOGO_779_MET", carpeta:"tarifas_779/img", color:"#3b5b7a", grupo:"altos", guiaTab:0},
      {cod:"MES", nombre:"Boll · Mesas: variable, centro, comedor fijas y extensibles (págs. 184-235)", script:"tarifas_779/catalogo_779_mes.js", variable:"CATALOGO_779_MES", carpeta:"tarifas_779/img", color:"#7a3b3b", grupo:"mesas", guiaTab:0},
      {cod:"ESP", nombre:"Boll · Espejos y mesas de trabajo (págs. 236-241)", script:"tarifas_779/catalogo_779_esp.js", variable:"CATALOGO_779_ESP", carpeta:"tarifas_779/img", color:"#7a3b3b", grupo:"mesas", guiaTab:0},
      {cod:"ILU", nombre:"Boll · Iluminación y complementos (págs. 244-250)", script:"tarifas_779/catalogo_779_ilu.js", variable:"CATALOGO_779_ILU", carpeta:"tarifas_779/img", color:"#7a3b3b", grupo:"mesas", guiaTab:0},
      {cod:"PRO1", nombre:"Boll · PROPUESTAS · Composiciones modulares (págs. 252-261)", script:"tarifas_779/catalogo_779_pro1.js", variable:"CATALOGO_779_PRO1", carpeta:"tarifas_779/img", color:"#6a4a7a", grupo:"prop", guiaTab:0},
      {cod:"PRO2", nombre:"Boll · PROPUESTAS · Aparadores y muebles TV (págs. 261-269)", script:"tarifas_779/catalogo_779_pro2.js", variable:"CATALOGO_779_PRO2", carpeta:"tarifas_779/img", color:"#6a4a7a", grupo:"prop", guiaTab:0},
      {cod:"PRO3", nombre:"Boll · PROPUESTAS · Mesas de comedor y de centro (págs. 269-280)", script:"tarifas_779/catalogo_779_pro3.js", variable:"CATALOGO_779_PRO3", carpeta:"tarifas_779/img", color:"#6a4a7a", grupo:"prop", guiaTab:0},
      {cod:"PRO4", nombre:"Boll · PROPUESTAS · Recibidores, separadores y librerías (págs. 281-292)", script:"tarifas_779/catalogo_779_pro4.js", variable:"CATALOGO_779_PRO4", carpeta:"tarifas_779/img", color:"#6a4a7a", grupo:"prop", guiaTab:0},
      {cod:"PRO5", nombre:"Boll · PROPUESTAS · Paneles decorativos (págs. 292-296)", script:"tarifas_779/catalogo_779_pro5.js", variable:"CATALOGO_779_PRO5", carpeta:"tarifas_779/img", color:"#6a4a7a", grupo:"prop", guiaTab:0}
    ]
  },
  "780": {
    nombre: "780-Sofás y Diseño 15-Olivo",
    /* Proveedor en EUROS de coste (no tiene tarifa por puntos): los "puntos" de sus catálogos SON el coste en €.
       Venta = coste ÷ 0,34 (precioPunto 2.941) y después -20 %. Los puntos NO se enseñan al vendedor (ocultaPts). */
    precioPunto: 2.941, dtoMax: 20, ocultaPts: true,
    modelos: [
      {cod:"ASKONA", nombre:"Askona", script:"tarifas_780/catalogo_780_askona.js", variable:"CATALOGO_780_ASKONA", carpeta:"tarifas_780/img", color:"#8a4b2a", precioPunto:2.941, dto:20},
      {cod:"BERLIN", nombre:"Berlín", script:"tarifas_780/catalogo_780_berlin.js", variable:"CATALOGO_780_BERLIN", carpeta:"tarifas_780/img", color:"#a0522d", precioPunto:2.941, dto:20},
      {cod:"GRANADA", nombre:"Granada", script:"tarifas_780/catalogo_780_granada.js", variable:"CATALOGO_780_GRANADA", carpeta:"tarifas_780/img", color:"#3a7a9a", precioPunto:2.941, dto:20},
      {cod:"LYON", nombre:"Lyon", script:"tarifas_780/catalogo_780_lyon.js", variable:"CATALOGO_780_LYON", carpeta:"tarifas_780/img", color:"#c0603a", precioPunto:2.941, dto:20},
      {cod:"LONDRES", nombre:"Londres", script:"tarifas_780/catalogo_780_londres.js", variable:"CATALOGO_780_LONDRES", carpeta:"tarifas_780/img", color:"#6a4a9a", precioPunto:2.941, dto:20},
      {cod:"OPORTO", nombre:"Oporto", script:"tarifas_780/catalogo_780_oporto.js", variable:"CATALOGO_780_OPORTO", carpeta:"tarifas_780/img", color:"#3a8a6a", precioPunto:2.941, dto:20},
      {cod:"TAURO", nombre:"Tauro", script:"tarifas_780/catalogo_780_tauro.js", variable:"CATALOGO_780_TAURO", carpeta:"tarifas_780/img", color:"#2e5e6e", precioPunto:2.941, dto:20},
      {cod:"VENECIA", nombre:"Venecia", script:"tarifas_780/catalogo_780_venecia.js", variable:"CATALOGO_780_VENECIA", carpeta:"tarifas_780/img", color:"#9a3a4a", precioPunto:2.941, dto:20},
      {cod:"NIZA", nombre:"Niza", script:"tarifas_780/catalogo_780_niza.js", variable:"CATALOGO_780_NIZA", carpeta:"tarifas_780/img", color:"#7a9a3a", precioPunto:2.941, dto:20},
      {cod:"MILAN", nombre:"Milán", script:"tarifas_780/catalogo_780_milan.js", variable:"CATALOGO_780_MILAN", carpeta:"tarifas_780/img", color:"#b07a3a", precioPunto:2.941, dto:20},
      {cod:"ROMA", nombre:"Roma", script:"tarifas_780/catalogo_780_roma.js", variable:"CATALOGO_780_ROMA", carpeta:"tarifas_780/img", color:"#4a7aaa", precioPunto:2.941, dto:20},
      {cod:"PRAGA", nombre:"Praga", script:"tarifas_780/catalogo_780_praga.js", variable:"CATALOGO_780_PRAGA", carpeta:"tarifas_780/img", color:"#8a7a2a", precioPunto:2.941, dto:20},
      {cod:"TOKIO", nombre:"Tokio", script:"tarifas_780/catalogo_780_tokio.js", variable:"CATALOGO_780_TOKIO", carpeta:"tarifas_780/img", color:"#7a3a8a", precioPunto:2.941, dto:20},
      {cod:"OSLO", nombre:"Oslo", script:"tarifas_780/catalogo_780_oslo.js", variable:"CATALOGO_780_OSLO", carpeta:"tarifas_780/img", color:"#c05a3a", precioPunto:2.941, dto:20},
      {cod:"TELAS", nombre:"Telas Flora y Orso", script:"tarifas_780/catalogo_780_telas.js", variable:"CATALOGO_780_TELAS", carpeta:"tarifas_780/img", color:"#6a6a6a", precioPunto:2.941, dto:20}
    ]
  },
  "512": {
    nombre: "512-MG Tapizados",
    precioPunto: 1.35, dtoMax: 20,
    modelos: [
      {cod:"ANNA", nombre:"Anna", script:"tarifas_512/catalogo_512_anna.js", variable:"CATALOGO_512_ANNA", carpeta:"tarifas_512/img", color:"#7a4f9a", precioPunto:1.35, dto:20},
      {cod:"ARIADNA", nombre:"Ariadna", script:"tarifas_512/catalogo_512_ariadna.js", variable:"CATALOGO_512_ARIADNA", carpeta:"tarifas_512/img", color:"#b0603a", precioPunto:1.35, dto:20},
      {cod:"ARTEMISA", nombre:"Butaca Artemisa", script:"tarifas_512/catalogo_512_artemisa.js", variable:"CATALOGO_512_ARTEMISA", carpeta:"tarifas_512/img", color:"#3a7a5a", precioPunto:1.35, dto:20},
      {cod:"BORNE", nombre:"Borne sofá cama", script:"tarifas_512/catalogo_512_borne.js", variable:"CATALOGO_512_BORNE", carpeta:"tarifas_512/img", color:"#a0522d", precioPunto:1.35, dto:20},
      {cod:"CHANEL", nombre:"Chanel", script:"tarifas_512/catalogo_512_chanel.js", variable:"CATALOGO_512_CHANEL", carpeta:"tarifas_512/img", color:"#2e6f8f", precioPunto:1.35, dto:20},
      {cod:"ELSA", nombre:"Elsa brazo siesta", script:"tarifas_512/catalogo_512_elsa.js", variable:"CATALOGO_512_ELSA", carpeta:"tarifas_512/img", color:"#8a6a2a", precioPunto:1.35, dto:20},
      {cod:"EMMA", nombre:"Emma", script:"tarifas_512/catalogo_512_emma.js", variable:"CATALOGO_512_EMMA", carpeta:"tarifas_512/img", color:"#9a3a5a", precioPunto:1.35, dto:20},
      {cod:"ERIS", nombre:"Eris", script:"tarifas_512/catalogo_512_eris.js", variable:"CATALOGO_512_ERIS", carpeta:"tarifas_512/img", color:"#4a6a9a", precioPunto:1.35, dto:20},
      {cod:"FIONA", nombre:"Fiona", script:"tarifas_512/catalogo_512_fiona.js", variable:"CATALOGO_512_FIONA", carpeta:"tarifas_512/img", color:"#6a8a3a", precioPunto:1.35, dto:20},
      {cod:"FIONAR", nombre:"Fiona rinconera (fotos)", script:"tarifas_512/catalogo_512_fionar.js", variable:"CATALOGO_512_FIONAR", carpeta:"tarifas_512/img", color:"#7a7a7a", precioPunto:1.35, dto:20},
      {cod:"FRIDA", nombre:"Frida", script:"tarifas_512/catalogo_512_frida.js", variable:"CATALOGO_512_FRIDA", carpeta:"tarifas_512/img", color:"#c04a4a", precioPunto:1.35, dto:20},
      {cod:"GLASS", nombre:"Butaca Glass", script:"tarifas_512/catalogo_512_glass.js", variable:"CATALOGO_512_GLASS", carpeta:"tarifas_512/img", color:"#3a8a8a", precioPunto:1.35, dto:20},
      {cod:"HYDRA", nombre:"Butaca Hydra", script:"tarifas_512/catalogo_512_hydra.js", variable:"CATALOGO_512_HYDRA", carpeta:"tarifas_512/img", color:"#8a4a8a", precioPunto:1.35, dto:20},
      {cod:"MINI", nombre:"Butaca Mini", script:"tarifas_512/catalogo_512_mini.js", variable:"CATALOGO_512_MINI", carpeta:"tarifas_512/img", color:"#5a7a2a", precioPunto:1.35, dto:20},
      {cod:"NUIT", nombre:"Butaca Nuit", script:"tarifas_512/catalogo_512_nuit.js", variable:"CATALOGO_512_NUIT", carpeta:"tarifas_512/img", color:"#2a5a7a", precioPunto:1.35, dto:20},
      {cod:"ORION", nombre:"Butaca Orión", script:"tarifas_512/catalogo_512_orion.js", variable:"CATALOGO_512_ORION", carpeta:"tarifas_512/img", color:"#aa7a3a", precioPunto:1.35, dto:20},
      {cod:"SOL", nombre:"Butaca Sol", script:"tarifas_512/catalogo_512_sol.js", variable:"CATALOGO_512_SOL", carpeta:"tarifas_512/img", color:"#6a4a3a", precioPunto:1.35, dto:20},
      {cod:"VENEZUELA", nombre:"Butaca Venezuela", script:"tarifas_512/catalogo_512_venezuela.js", variable:"CATALOGO_512_VENEZUELA", carpeta:"tarifas_512/img", color:"#4a8a6a", precioPunto:1.35, dto:20},
      {cod:"VERA", nombre:"Butaca Vera", script:"tarifas_512/catalogo_512_vera.js", variable:"CATALOGO_512_VERA", carpeta:"tarifas_512/img", color:"#9a5a2a", precioPunto:1.35, dto:20},
      {cod:"GALICIA", nombre:"Galicia rinconera", script:"tarifas_512b/catalogo_512_galicia.js", variable:"CATALOGO_512_GALICIA", carpeta:"tarifas_512b/img", color:"#6a4a9a", precioPunto:1.35, dto:20},
      {cod:"GALICIA OFERTAS", nombre:"Galicia rinconera · Ofertas", script:"tarifas_512b/catalogo_512_galiciao.js", variable:"CATALOGO_512_GALICIAO", carpeta:"tarifas_512b/img", color:"#b07a3a", precioPunto:1.35, dto:20},
      {cod:"GRETA", nombre:"Greta", script:"tarifas_512b/catalogo_512_greta.js", variable:"CATALOGO_512_GRETA", carpeta:"tarifas_512b/img", color:"#3a8a6a", precioPunto:1.35, dto:20},
      {cod:"KAREN", nombre:"Karen sofá cama", script:"tarifas_512b/catalogo_512_karen.js", variable:"CATALOGO_512_KAREN", carpeta:"tarifas_512b/img", color:"#9a3a4a", precioPunto:1.35, dto:20},
      {cod:"KIRA", nombre:"Kira", script:"tarifas_512b/catalogo_512_kira.js", variable:"CATALOGO_512_KIRA", carpeta:"tarifas_512b/img", color:"#2e7f9f", precioPunto:1.35, dto:20},
      {cod:"LIRA", nombre:"Lira sofá cama", script:"tarifas_512b/catalogo_512_lira.js", variable:"CATALOGO_512_LIRA", carpeta:"tarifas_512b/img", color:"#8a7a2a", precioPunto:1.35, dto:20},
      {cod:"NUIT 2022", nombre:"Nuit 2022 (sofá y butaca)", script:"tarifas_512b/catalogo_512_nuit22.js", variable:"CATALOGO_512_NUIT22", carpeta:"tarifas_512b/img", color:"#7a3a8a", precioPunto:1.35, dto:20},
      {cod:"OLIVIA", nombre:"Olivia", script:"tarifas_512b/catalogo_512_olivia.js", variable:"CATALOGO_512_OLIVIA", carpeta:"tarifas_512b/img", color:"#4a7aaa", precioPunto:1.35, dto:20},
      {cod:"OLMO", nombre:"Olmo", script:"tarifas_512b/catalogo_512_olmo.js", variable:"CATALOGO_512_OLMO", carpeta:"tarifas_512b/img", color:"#7a9a3a", precioPunto:1.35, dto:20},
      {cod:"REGINA", nombre:"Regina", script:"tarifas_512b/catalogo_512_regina.js", variable:"CATALOGO_512_REGINA", carpeta:"tarifas_512b/img", color:"#6a6a6a", precioPunto:1.35, dto:20},
      {cod:"TABLA", nombre:"Rinconera modular Tabla", script:"tarifas_512b/catalogo_512_tabla.js", variable:"CATALOGO_512_TABLA", carpeta:"tarifas_512b/img", color:"#c05a3a", precioPunto:1.35, dto:20},
      {cod:"TELMA", nombre:"Telma", script:"tarifas_512b/catalogo_512_telma.js", variable:"CATALOGO_512_TELMA", carpeta:"tarifas_512b/img", color:"#3a9a9a", precioPunto:1.35, dto:20},
    ]
  },
  "689": {
    nombre: "689-Guzman",
    /* Salón modular · tarifa por PUNTOS: valor punto 3.22 · dto. máx. vendedores 25 %. */
    precioPunto: 3.22, dtoMax: 25,
    catalogoPdf: "https://factoriajose-source.github.io/catalogos-factoria/catalogos/Salones/catalogo_salon_modular.pdf",
    opciones: {"sets": {}},
    modelos: [
      {cod:"SALON", nombre:"Aris-Salones", script:"tarifas_689/catalogo_689_salon.js", variable:"CATALOGO_689_SALON", carpeta:"tarifas_689/img", color:"#6b4f3a", precioPunto:3.22, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/Salones/catalogo_salon_modular.pdf"},
      {cod:"TRACCE", nombre:"Tracce-Salones", script:"tarifas_689/catalogo_689_tracce.js", variable:"CATALOGO_689_TRACCE", carpeta:"tarifas_689/img", color:"#5b6b73", precioPunto:3.22, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/Salones/catalogo_tracce.pdf"},
      {cod:"NATURE", nombre:"Nature-Salones", script:"tarifas_689/catalogo_689_nature.js", variable:"CATALOGO_689_NATURE", carpeta:"tarifas_689/img", color:"#4f6b3a", precioPunto:3.22, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/Salones/catalogo_nature.pdf"}
    ]
  },
  "330": {
    nombre: "330-Rimobel",
    precioPunto: 1.43,
    dtoMax: 25,
    catalogoPdf: "https://factoriajose-source.github.io/catalogos-factoria/catalogos/Salones/catalogo_duo.pdf",
    opciones: {"sets": {}},
    modelos: [
      {cod:"DUO", nombre:"Duo-Salon", script:"tarifas_330/catalogo_330_duo.js", variable:"CATALOGO_330_DUO", carpeta:"tarifas_330/img", color:"#8a6d4b", precioPunto:1.43, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/Salones/catalogo_duo.pdf"},
      {cod:"TRAY", nombre:"Tray-Salones", script:"tarifas_330/catalogo_330_tray.js", variable:"CATALOGO_330_TRAY", carpeta:"tarifas_330/img", color:"#5c7a6b", precioPunto:1.26, dto:30, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/Salones/catalogo_tray.pdf"}
    ]
  },
  "8175": {
    nombre: "8175-Moreno RepIso",
    precioPunto: 1.00, dtoMax: 30,
    opciones: {"sets": {"D8175_CAN_DLX": ["Blanco", "Cambrian", "Ártico"], "D8175_CAN_ECO": ["Blanco", "Cerezo", "Wengué", "Cambrian", "Ártico"], "D8175_CAN_ALTA": ["Blanco", "Cambrian"], "D8175_NIDO": ["Marengo", "Gris perla", "Beige"], "D8175_PWL": ["Gris", "Visón"]}},
    modelos: [
      {cod:"OFERTAS", nombre:"OFERTAS-DESCANSO", script:"tarifas_8175/catalogo_8175_ofertas.js", variable:"CATALOGO_8175_OFERTAS", carpeta:"tarifas_8175/img", color:"#1f3a6b", precioPunto:1.00, dto:30}
    ]
  },
  "8119": {
    nombre: "8119-Copata-Cabeceros",
    precioPunto: 2.17, dtoMax: 20,
    /* Telas: botón "Ver telas" (guia). Cada precio (Serie A/B/C) es una zona pulsable; extras (botones forrados, personalizado) son líneas aparte. */
    guia: [{"t": "Telas · Oreo y Burki", "img": "tarifas_8119/img/c8119_136.jpg"}, {"t": "Telas · Wool y Bambú", "img": "tarifas_8119/img/c8119_137.jpg"}, {"t": "Telas · Jaipur y Elfos", "img": "tarifas_8119/img/c8119_138.jpg"}, {"t": "Telas · Romer y Kubo", "img": "tarifas_8119/img/c8119_139.jpg"}, {"t": "Telas · Listado de tejidos", "img": "tarifas_8119/img/c8119_140.jpg"}],
    modelos: [
      {cod:"CABECEROS", nombre:"8119_Copata_Cabeceros", script:"tarifas_8119/catalogo_8119_cabeceros.js", variable:"CATALOGO_8119_CABECEROS", carpeta:"tarifas_8119/img", color:"#7a5c48", precioPunto:2.17, dto:20, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/8119/COPATA%202025%2096ppp.pdf"}
    ]
  },
  "8122": {
    nombre: "8122-Koala",
    /* Descanso (canapés): tarifa por PUNTOS: valor punto 1.42 · dto. máx. vendedores 25 %. */
    precioPunto: 1.42, dtoMax: 25,
    catalogoPdf: "https://factoriajose-source.github.io/catalogos-factoria/catalogos/Descanso/KOALA%202027.pdf",
    opciones: {"sets": {}},
    modelos: [
      {cod:"CANAPES", nombre:"Canapés 2027", script:"tarifas_8122/catalogo_8122_canapes.js", variable:"CATALOGO_8122_CANAPES", carpeta:"tarifas_8122/img", color:"#5b4a8a", precioPunto:1.42, dto:25},
      {cod:"PACK", nombre:"PACK-SUPEROFERTA CANAPE + COLCHON", script:"tarifas_8122/catalogo_8122_pack.js", variable:"CATALOGO_8122_PACK", carpeta:"tarifas_8122/img", color:"#c0392b", precioPunto:1.42, dto:40, dtoTope:60}
    ]
  },
  "985": {
    nombre: "985-Celso Tomé",
    /* Muebles: tarifa por PUNTOS: valor punto 1.65 · dto. máx. vendedores 25 %. */
    precioPunto: 1.65, dtoMax: 25, desplegable: true,
    opciones: {"sets": {}},
    modelos: [
      {cod:"TERRA", nombre:"Salones Terra", script:"tarifas_985/catalogo_985_terra.js", variable:"CATALOGO_985_TERRA", carpeta:"tarifas_985/img", color:"#a8472a", precioPunto:1.65, dto:25},
      {cod:"ATLAS", nombre:"Salones Atlas 2.0", script:"tarifas_985/catalogo_985_atlas.js", variable:"CATALOGO_985_ATLAS", carpeta:"tarifas_985/img", color:"#2f5d8a", precioPunto:1.65, dto:25},
      {cod:"MESAS", nombre:"Mesas y sillas melamina", script:"tarifas_985/catalogo_985_mesas.js", variable:"CATALOGO_985_MESAS", carpeta:"tarifas_985/img", color:"#8a6d4b", precioPunto:1.65, dto:25},
      {cod:"FUSION", nombre:"Dormitorio Fusion 2.0", script:"tarifas_985/catalogo_985_fusion.js", variable:"CATALOGO_985_FUSION", carpeta:"tarifas_985/img", color:"#6a4a8a", precioPunto:1.65, dto:25},
      {cod:"DORMATLAS", nombre:"Dormitorio Atlas 2.0", script:"tarifas_985/catalogo_985_dormatlas.js", variable:"CATALOGO_985_DORMATLAS", carpeta:"tarifas_985/img", color:"#3a7a6a", precioPunto:1.65, dto:25},
      {cod:"AUXILIAR", nombre:"Mueble auxiliar 3.0", script:"tarifas_985/catalogo_985_auxiliar.js", variable:"CATALOGO_985_AUXILIAR", carpeta:"tarifas_985/img", color:"#7a5c3a", precioPunto:1.65, dto:25},
      {cod:"ARMARIOS", nombre:"Armarios múltiples", script:"tarifas_985/catalogo_985_armarios.js", variable:"CATALOGO_985_ARMARIOS", carpeta:"tarifas_985/img", color:"#4a5a6a", precioPunto:1.65, dto:25},
      {cod:"ECONOMICOS", nombre:"Armarios y dormitorio económicos", script:"tarifas_985/catalogo_985_economicos.js", variable:"CATALOGO_985_ECONOMICOS", carpeta:"tarifas_985/img", color:"#5a7a3a", precioPunto:1.65, dto:25},
      {cod:"SOUL", nombre:"Salones Soul", script:"tarifas_985/catalogo_985_soul.js", variable:"CATALOGO_985_SOUL", carpeta:"tarifas_985/img", color:"#c9805f", precioPunto:1.65, dto:25},
      {cod:"JAZZSAL", nombre:"Salones Jazz", script:"tarifas_985/catalogo_985_jazzsal.js", variable:"CATALOGO_985_JAZZSAL", carpeta:"tarifas_985/img", color:"#b08070", precioPunto:1.65, dto:25},
      {cod:"JAZZDORM", nombre:"Dormitorio Jazz", script:"tarifas_985/catalogo_985_jazzdorm.js", variable:"CATALOGO_985_JAZZDORM", carpeta:"tarifas_985/img", color:"#9a6a5a", precioPunto:1.65, dto:25},
      {cod:"DAVILA", nombre:"Madera Serie Dávila", script:"tarifas_985/catalogo_985_davila.js", variable:"CATALOGO_985_DAVILA", carpeta:"tarifas_985/img", color:"#8a5a2b", precioPunto:1.85, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/985/04Maderas%20D%C3%A1vila%202.0.pdf"},
      {cod:"ALASKA", nombre:"Madera Serie Alaska", script:"tarifas_985/catalogo_985_alaska.js", variable:"CATALOGO_985_ALASKA", carpeta:"tarifas_985/img", color:"#b58a6a", precioPunto:1.76, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/985/05%20Maderas%20Alaska%20final.pdf"},
      {cod:"CLASICA", nombre:"Madera Clásica Castaño", script:"tarifas_985/catalogo_985_clasica.js", variable:"CATALOGO_985_CLASICA", carpeta:"tarifas_985/img", color:"#6e4a2a", precioPunto:1.76, dto:25}
    ]
  },
  "985D": {
    nombre: "985-Celso Tomé · Descanso",
    /* Descanso (colchones, bases, canapés): tarifa por PUNTOS: valor punto 1.60 · dto. máx. vendedores 10 %. */
    precioPunto: 1.60, dtoMax: 10,
    opciones: {"sets": {}},
    modelos: [
      {cod:"ATHENAS", nombre:"Athenas (colchones premium)", script:"tarifas_985D/catalogo_985D_athenas.js", variable:"CATALOGO_985D_ATHENAS", carpeta:"tarifas_985D/img", color:"#2f5d8a", precioPunto:1.60, dto:10},
      {cod:"COLCHONES", nombre:"Colchones Albilax 4.0", script:"tarifas_985D/catalogo_985D_colchones.js", variable:"CATALOGO_985D_COLCHONES", carpeta:"tarifas_985D/img", color:"#3a7a6a", precioPunto:1.60, dto:10},
      {cod:"BASES", nombre:"Canapés, bases y complementos", script:"tarifas_985D/catalogo_985D_bases.js", variable:"CATALOGO_985D_BASES", carpeta:"tarifas_985D/img", color:"#c0392b", precioPunto:1.60, dto:10}
    ]
  },
  "985T": {
    nombre: "985-Celso Tomé · Tapicería",
    /* Tapicería: tarifa por PUNTOS: valor punto 1.73 · dto. máx. vendedores 25 %. Cada precio (tela Queens / Brooklyn-Magia-Kongo) es una zona pulsable; extras y complementos son líneas aparte. */
    precioPunto: 1.73, dtoMax: 25,
    opciones: {"sets": {}},
    guia: [{"t": "Telas · Colección Venice", "img": "tarifas_985T/img/c985t_ven_02.jpg"}],
    modelos: [
      {cod:"VENICE", nombre:"Tarifa Venice v4 (sofás y chaiselongues)", script:"tarifas_985T/catalogo_985T_venice.js", variable:"CATALOGO_985T_VENICE", carpeta:"tarifas_985T/img", color:"#7a8a62", precioPunto:1.73, dto:25},
      {cod:"DUBLIN", nombre:"Tríptico Dublín (hojas)", script:"tarifas_985T/catalogo_985T_dublin.js", variable:"CATALOGO_985T_DUBLIN", carpeta:"tarifas_985T/img", color:"#b0603f", precioPunto:1.73, dto:25}
    ]
  },
  "2108": {
    nombre: "2108-Grupo Seys",
    /* Comedores y salones G6: tarifa por PUNTOS: valor punto 7 · dto. máx. vendedores 25 %. Acabado B / Texturado; incrementos de porcelánico y LED como líneas aparte. */
    precioPunto: 7, dtoMax: 25,
    opciones: {"sets": {}},
    guia: [{"t": "Telas · Grupos", "img": "tarifas_2108/img/c2108_07.jpg"}, {"t": "Telas (2)", "img": "tarifas_2108/img/c2108_08.jpg"}, {"t": "Acabados", "img": "tarifas_2108/img/c2108_85.jpg"}, {"t": "Dorm. · Acabados y colores", "img": "tarifas_2108/img/d2108_246.jpg"}, {"t": "Dorm. · Tiradores", "img": "tarifas_2108/img/d2108_248.jpg"}, {"t": "Dorm. · Telas (1)", "img": "tarifas_2108/img/t2108_006.jpg"}, {"t": "Dorm. · Telas (2)", "img": "tarifas_2108/img/t2108_007.jpg"}],
    modelos: [
      {cod:"COMEDORES", nombre:"2108-COMEDORES-G6", script:"tarifas_2108/catalogo_2108_comedores.js", variable:"CATALOGO_2108_COMEDORES", carpeta:"tarifas_2108/img", color:"#8a5a3a", precioPunto:7, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/2108/Catalogo_2108_SEYS_comprimido.pdf"},
      {cod:"DORMITORIOS", nombre:"2108-Dormitorios-G6", script:"tarifas_2108/catalogo_2108_dormitorios.js", variable:"CATALOGO_2108_DORMITORIOS", carpeta:"tarifas_2108/img", color:"#5a3a6a", precioPunto:7, dto:25, guiaTab:3, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/2108/Catalogo_2108_Dormitorios_G6_comprimido.pdf"}
    ]
  },
  "3085": {
    nombre: "3085-Stain Mobel",
    /* Stain Mobel (fábrica de dormitorios): tarifa por PUNTOS: valor punto 2,80 · dto. máx. vendedores 25 %. Cada catálogo = un modelo; "Ver catálogo" abre el PDF del catálogo en otra pestaña. */
    precioPunto: 2.80, dtoMax: 25,
    guia: [{"t": "WILD · Colores para mobiliario", "img": "tarifas_3085/img/wild_guia_1.jpg"}, {"t": "WILD · Colores y acabados", "img": "tarifas_3085/img/wild_guia_2.jpg"}],
    opciones: {"guiaTab": 0, "sets": {"WILD_E": [{"grupo": "Colores base melamina", "items": ["Cedrón", "Epifanía", "Savage", "Roble Aquiles", "Neblina", "Mármol Negro", "Vainilla", "Grafito", "Blanco", "Mármol blanco"]}], "WILD_F": [{"grupo": "Frente melamina", "items": ["Cedrón", "Epifanía", "Savage", "Roble Aquiles", "Neblina", "Mármol Negro", "Vainilla", "Grafito", "Blanco", "Mármol blanco"]}, {"grupo": "Frente lacado (con incremento)", "items": ["Musgo", "Choco", "Bruma", "Champagne", "Cobalto", "Oro"]}]}},
    modelos: [
      {cod:"BOHEME", nombre:"Boheme Dormitorios", script:"tarifas_3085/catalogo_3085_boheme.js", variable:"CATALOGO_3085_BOHEME", carpeta:"tarifas_3085/img", color:"#a8472a", precioPunto:2.80, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/3085/Catalogo%20Boheme%20Dormitorios_3085.pdf"},
      {cod:"WILD", nombre:"Wild Salón", script:"tarifas_3085/catalogo_3085_wild.js", variable:"CATALOGO_3085_WILD", carpeta:"tarifas_3085/img", color:"#7a6a52", precioPunto:2.80, dto:25, guiaTab:0, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/3085/Catalogo%20Wild_Stainmobel.pdf"},
      {cod:"BOHEMESAL", nombre:"Boheme Salones", script:"tarifas_3085/catalogo_3085_boheme_salones.js", variable:"CATALOGO_3085_BOHEME_SALONES", carpeta:"tarifas_3085/img", color:"#8a4f6a", precioPunto:2.80, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/3085/Catalogo%20Boheme%20Salones.pdf"}
    ]
  },
  "254": {
    nombre: "254-RUDECA",
    /* Rudeca / Medical Salud 2026 (descanso y tapicería): tarifa por PUNTOS: valor punto 16,90 · dto. máx. vendedores 20 %. */
    precioPunto: 16.90, dtoMax: 20,
    guia: [{"t": "Colores y telas", "img": "tarifas_254/img/med_guia_1.jpg"}, {"t": "Nórdico · Acabados", "img": "tarifas_254/img/nord_guia_1.jpg"}],
    opciones: {"guiaTab": 0, "sets": {"NORD_MOD": ["Blanco nieve", "Roble"], "NORD_DET": ["Blanco", "Roble", "Nogal"], "NORD_CAB": ["Blanco nieve", "Roble", "Tapizado lino beig"], "NORD_SUP": ["Blanco", "Roble"], "NORD_ARM": ["Roble", "Blanco nieve"], "NORD_TIR": ["Roble", "Blanco nieve", "Nogal"], "CAN_COL": ["Nogal", "Roble", "Ártico", "Blanco nieve"], "CAN_P": ["Blanco nieve", "Roble cremona", "Ártico"], "CAB_LIBRA": ["Libra 5", "Libra 7", "Libra 15"], "CAB_PAL": ["Palermo 1", "Palermo 3", "Palermo 17"], "CAB_PAL1": ["Palermo 1", "Palermo 3", "Palermo 17"], "SOF_BG": ["Beige", "Gris"], "SOF_BG2": ["Beige", "Grafito"], "SOF_CH": ["Chaise derecha (VFD)", "Chaise izquierda (VFI)"], "SOF_LOT": ["Loto GO 4", "Loto GO 16"], "SOF_PAL": ["Palermo 3", "Palermo 17"], "SOF_CAL": ["Calabria 4", "Calabria 14"]}},
    modelos: [
      {cod:"MEDICAL", nombre:"Medical Salud (descanso y tapicería)", script:"tarifas_254/catalogo_254_medical.js", variable:"CATALOGO_254_MEDICAL", carpeta:"tarifas_254/img", color:"#0b5c5c", precioPunto:16.90, dto:20, guiaTab:0},
      {cod:"NORDDORM", nombre:"Nórdico Dormitorio", script:"tarifas_254/catalogo_254_nordico_dorm.js", variable:"CATALOGO_254_NORDICO_DORM", carpeta:"tarifas_254/img", color:"#7a5a3a", precioPunto:17.47, dto:25, guiaTab:1}
    ]
  },
  "508": {
    nombre: "508-Tablón Arte",
    /* Tablón Arte (carpintero artesano, Vila de Cruces): tarifa por PUNTOS: valor punto 387 · dto. máx. vendedores 25 %. Cada modelo = un PDF de su tarifa. "Ver catálogo" abre el visor de fotos de la carpeta catalogos/508 (GitHub Pages). */
    precioPunto: 387, dtoMax: 25,
    opciones: {"sets": {}},
    visorFotos: "catalogos/508",
    guia: [{"t": "Tiradores", "img": "tarifas_508/img/g508_tiradores.jpg"}],
    gruposModelo: [{"cod": "dorm", "titulo": "Dormitorios y armarios"}, {"cod": "sal", "titulo": "Salones"}, {"cod": "aux", "titulo": "Mesas, sillas, entradas y mesas de centro"}, {"cod": "uc", "titulo": "UNION CAMPUZANO"}],
    modelos: [
      {cod:"BISEL", nombre:"001-2 TARIFA DORMITORIO MOD. BISEL", script:"tarifas_508/catalogo_508_bisel.js", variable:"CATALOGO_508_BISEL", carpeta:"tarifas_508/img", color:"#7a4f2a", precioPunto:387, dto:25, grupo:"dorm"},
      {cod:"BISELARM", nombre:"001-4 TARIFA ARMARIOS DORMITORIOS BISEL", script:"tarifas_508/catalogo_508_biselarm.js", variable:"CATALOGO_508_BISELARM", carpeta:"tarifas_508/img", color:"#7a4f2a", precioPunto:387, dto:25, grupo:"dorm"},
      {cod:"CRUZ", nombre:"002 TARIFA DORMITORIO Y ARMARIOS MOD. CRUZ", script:"tarifas_508/catalogo_508_cruz.js", variable:"CATALOGO_508_CRUZ", carpeta:"tarifas_508/img", color:"#7a4f2a", precioPunto:387, dto:25, grupo:"dorm"},
      {cod:"DOR1", nombre:"003-1 TARIFA DORMITORIO DOR1", script:"tarifas_508/catalogo_508_dor1.js", variable:"CATALOGO_508_DOR1", carpeta:"tarifas_508/img", color:"#7a4f2a", precioPunto:387, dto:25, grupo:"dorm"},
      {cod:"DOR1ARM", nombre:"003-2 ARMARIO DOR2 DOR1", script:"tarifas_508/catalogo_508_dor1arm.js", variable:"CATALOGO_508_DOR1ARM", carpeta:"tarifas_508/img", color:"#7a4f2a", precioPunto:387, dto:25, grupo:"dorm"},
      {cod:"DOR2", nombre:"004-1 TARIFA DORMITORIO DOR2 2022", script:"tarifas_508/catalogo_508_dor2.js", variable:"CATALOGO_508_DOR2", carpeta:"tarifas_508/img", color:"#7a4f2a", precioPunto:387, dto:25, grupo:"dorm"},
      {cod:"DOR2ARM", nombre:"004-2 TARIFA ARMARIO DOR2", script:"tarifas_508/catalogo_508_dor2arm.js", variable:"CATALOGO_508_DOR2ARM", carpeta:"tarifas_508/img", color:"#7a4f2a", precioPunto:387, dto:25, grupo:"dorm"},
      {cod:"LIS", nombre:"005 TARIFA MODELO DORMITORIO LIS", script:"tarifas_508/catalogo_508_lis.js", variable:"CATALOGO_508_LIS", carpeta:"tarifas_508/img", color:"#7a4f2a", precioPunto:387, dto:25, grupo:"dorm"},
      {cod:"PICOS", nombre:"006 TARIFA DORMITORIO PICOS 2022", script:"tarifas_508/catalogo_508_picos.js", variable:"CATALOGO_508_PICOS", carpeta:"tarifas_508/img", color:"#7a4f2a", precioPunto:387, dto:25, grupo:"dorm"},
      {cod:"NORDIC", nombre:"007 TARIFA DORMITORIO NORDIC 2025", script:"tarifas_508/catalogo_508_nordic.js", variable:"CATALOGO_508_NORDIC", carpeta:"tarifas_508/img", color:"#7a4f2a", precioPunto:387, dto:25, grupo:"dorm"},
      {cod:"SALBISEL", nombre:"TARIFA SALÓN BISEL", script:"tarifas_508/catalogo_508_salbisel.js", variable:"CATALOGO_508_SALBISEL", carpeta:"tarifas_508/img", color:"#8a5a3a", precioPunto:387, dto:25, grupo:"sal"},
      {cod:"SALEVA", nombre:"TARIFA SALÓN LIBRERÍA EVA NUEVO", script:"tarifas_508/catalogo_508_saleva.js", variable:"CATALOGO_508_SALEVA", carpeta:"tarifas_508/img", color:"#8a5a3a", precioPunto:387, dto:25, grupo:"sal"},
      {cod:"SALLIS", nombre:"001 TARIFA SALÓN LIS", script:"tarifas_508/catalogo_508_sallis.js", variable:"CATALOGO_508_SALLIS", carpeta:"tarifas_508/img", color:"#8a5a3a", precioPunto:387, dto:25, grupo:"sal"},
      {cod:"SALCRUZ", nombre:"005 TARIFA MODELO CRUZ (SALÓN)", script:"tarifas_508/catalogo_508_salcruz.js", variable:"CATALOGO_508_SALCRUZ", carpeta:"tarifas_508/img", color:"#8a5a3a", precioPunto:387, dto:25, grupo:"sal"},
      {cod:"LUX", nombre:"C.T. MODELO LUX", script:"tarifas_508/catalogo_508_lux.js", variable:"CATALOGO_508_LUX", carpeta:"tarifas_508/img", color:"#8a5a3a", precioPunto:387, dto:25, grupo:"sal"},
      {cod:"UCALM", nombre:"MODELO ALMUDENA/NOA 2026", script:"tarifas_508/catalogo_508_ucalm.js", variable:"CATALOGO_508_UCALM", carpeta:"tarifas_508/img", color:"#3f5a7a", precioPunto:387, dto:25, grupo:"uc"},
      {cod:"UCCAN", nombre:"MODELO CANDELA 2026", script:"tarifas_508/catalogo_508_uccan.js", variable:"CATALOGO_508_UCCAN", carpeta:"tarifas_508/img", color:"#3f5a7a", precioPunto:387, dto:25, grupo:"uc"},
      {cod:"UCINE", nombre:"MODELO INÉS 2026", script:"tarifas_508/catalogo_508_ucine.js", variable:"CATALOGO_508_UCINE", carpeta:"tarifas_508/img", color:"#3f5a7a", precioPunto:387, dto:25, grupo:"uc"},
      {cod:"UCULL", nombre:"MODELO ULLA 2026 (chapa de roble)", script:"tarifas_508/catalogo_508_ucull.js", variable:"CATALOGO_508_UCULL", carpeta:"tarifas_508/img", color:"#3f5a7a", precioPunto:387, dto:25, grupo:"uc"},
      {cod:"UCVER", nombre:"MODELO VERONA 2026", script:"tarifas_508/catalogo_508_ucver.js", variable:"CATALOGO_508_UCVER", carpeta:"tarifas_508/img", color:"#3f5a7a", precioPunto:387, dto:25, grupo:"uc"}
    ]
  },
  "655": {
    nombre: "655-Marin Tendencias",
    /* Muebles de salón SOMA: tarifa por PUNTOS (todas las columnas numéricas son puntos): valor punto 2.64 · dto. máx. vendedores 25 %. */
    precioPunto: 2.64, dtoMax: 25,
    guia: [{"t": "SOMA · Colores y acabados", "img": "tarifas_655/img/soma_guia_1.jpg"}, {"t": "SOMA · Acabados cristal, metal, tiradores e iluminación", "img": "tarifas_655/img/soma_guia_2.jpg"}, {"t": "SOMA · Características técnicas", "img": "tarifas_655/img/soma_guia_3.jpg"}, {"t": "SOMA · Características técnicas (tableros a medida, muebles especiales)", "img": "tarifas_655/img/soma_guia_4.jpg"}, {"t": "SOMA · Sistemas de apoyo (1)", "img": "tarifas_655/img/soma_guia_5.jpg"}, {"t": "SOMA · Sistemas de apoyo (2)", "img": "tarifas_655/img/soma_guia_6.jpg"}, {"t": "OCEAN · Colores base y lacado alto brillo", "img": "tarifas_655/img/ocean_guia_1.jpg"}, {"t": "OCEAN · Tableros", "img": "tarifas_655/img/ocean_guia_2.jpg"}, {"t": "OCEAN · Herrajes, cristales e iluminación", "img": "tarifas_655/img/ocean_guia_3.jpg"}, {"t": "OCEAN · Opciones y advertencias", "img": "tarifas_655/img/ocean_guia_4.jpg"}, {"t": "AUSTRAL · Colores y acabados", "img": "tarifas_655/img/austral_guia_1.jpg"}, {"t": "AUSTRAL · Cómo pedir y sistemas de apoyo", "img": "tarifas_655/img/austral_guia_2.jpg"}, {"t": "MARE · Colores y acabados", "img": "tarifas_655/img/mare_guia_1.jpg"}, {"t": "MARE · Sistemas de apoyo", "img": "tarifas_655/img/mare_guia_2.jpg"}, {"t": "MARE · Cómo hacer un pedido", "img": "tarifas_655/img/mare_guia_3.jpg"}],
    opciones: {"guiaTab": 0, "sets": {"OC_E": [{"grupo": "Colores base", "items": ["Blanco brillo", "Glaciar", "Rustic", "Nórdico", "Maple", "Roble", "Nature", "Danubio", "Antracita", "Ébano", "Cerezo", "Negro Poro", "Piedra", "Mármol", "Tabaco", "Visón", "Verde", "Azul", "Gris", "Caldera", "Marfil"]}], "OC_F": [{"grupo": "Colores base", "items": ["Blanco brillo", "Glaciar", "Rustic", "Nórdico", "Maple", "Roble", "Nature", "Danubio", "Antracita", "Ébano", "Cerezo", "Negro Poro", "Piedra", "Mármol", "Tabaco", "Visón", "Verde", "Azul", "Gris", "Caldera", "Marfil"]}, {"grupo": "Lacado frentes alto brillo", "items": ["LACADO Blanco", "LACADO Piedra", "LACADO Mármol", "LACADO Tabaco", "LACADO Visón", "LACADO Verde", "LACADO Azul", "LACADO Gris", "LACADO Caldera", "LACADO Marfil"]}], "MA_C": [{"grupo": "Colores MARE", "items": ["Cerezo", "Glacial", "Maple", "Mármol", "Nature", "Nogal Nudos", "Nórdico", "Roble Nudos", "Rustic", "Azul", "Blanco", "Caldera", "Cemento", "Grafito", "Gris", "Marfil", "Negro Poro", "Nieve", "Piedra", "Tabaco", "Verde", "Visón", "Vulcano"]}]}},
    modelos: [
      {cod:"SOMASALON", nombre:"SOMA-SALON", script:"tarifas_655/catalogo_655_soma_salon.js", variable:"CATALOGO_655_SOMA_SALON", carpeta:"tarifas_655/img", color:"#8a6a3a", precioPunto:2.64, dto:25, guiaTab:0, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/655/SOMA-SALON.pdf"},
      {cod:"OCEAN", nombre:"OCEAN", script:"tarifas_655/catalogo_655_ocean.js", variable:"CATALOGO_655_OCEAN", carpeta:"tarifas_655/img", color:"#2a6f8f", precioPunto:2.64, dto:25, guiaTab:6, visorFotos:"catalogos/655", catalogoDirecto:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/655/OCEAN.pdf"},
      {cod:"AUSTRAL", nombre:"AUSTRAL", script:"tarifas_655/catalogo_655_austral.js", variable:"CATALOGO_655_AUSTRAL", carpeta:"tarifas_655/img", color:"#7a5c4a", precioPunto:2.64, dto:25, guiaTab:10, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/655/CATALOGO%20AUSTRAL.pdf"},
      {cod:"MARE", nombre:"MARE", script:"tarifas_655/catalogo_655_mare.js", variable:"CATALOGO_655_MARE", carpeta:"tarifas_655/img", color:"#5b7080", precioPunto:2.64, dto:25, guiaTab:12, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/655/MARE%20CATALOGO.pdf"}
    ]
  },
  "883": {
    nombre: "883-Industrias Gabar (VIVE)",
    /* Muebles auxiliares y decoración VIVE: tarifa por PUNTOS: valor punto 3.02 · dto. máx. vendedores 25 %. */
    precioPunto: 3.02, dtoMax: 25,
    aviso: "CONDICIONES 883 GABAR (valen para los 4 catálogos): pedido mínimo 300 € · si el pedido es inferior a 300 €, la fábrica cobra 24 € de portes · no sirven pedidos de menos de 200 € (se retienen hasta completarlos).",
    modelos: [
      {cod:"MUEBLES", nombre:"VIVE 2026 Muebles", script:"tarifas_883/catalogo_883_muebles.js", variable:"CATALOGO_883_MUEBLES", carpeta:"tarifas_883/img", color:"#6b4e3a", precioPunto:3.02, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/883/VIVE%202026%20MUEBLES.pdf"},
      {cod:"NOVEDADES", nombre:"VIVE Novedades Oct. 2026", script:"tarifas_883/catalogo_883_novedades.js", variable:"CATALOGO_883_NOVEDADES", carpeta:"tarifas_883/img", color:"#6b4e3a", precioPunto:3.02, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/883/VIVE%20Novedades%2004%202026%20Octubre.pdf"},
      {cod:"OUT2026", nombre:"OUT 2026 (exterior)", script:"tarifas_883/catalogo_883_out2026.js", variable:"CATALOGO_883_OUT2026", carpeta:"tarifas_883/img", color:"#6b4e3a", precioPunto:3.02, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/883/OUT%202026.pdf"},
      {cod:"MESASYSILLAS", nombre:"VIVE 2026 Mesas y sillas", script:"tarifas_883/catalogo_883_mesasysillas.js", variable:"CATALOGO_883_MESASYSILLAS", carpeta:"tarifas_883/img", color:"#6b4e3a", precioPunto:3.02, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/883/VIVE%202026%20MESAS%20Y%20SILLAS.pdf"}
    ]
  },
  "8158": {
    nombre: "8158-Agora (Forme d'Arredo)",
    /* Mobiliario de Italia. Tarifa en € PVP con IVA incluido (columna LST de la lista de precios 2027): 1 punto = 1 €. Dto. máx. vendedores 10 %.
       Coste (solo José Ángel, botón 💰): en Proveedores P.Coste 0,5 y Dto. comercial 20 (= columna 50.20). Transporte de fábrica: 3 % del pedido; pedidos < 1.300 € → 100 €. */
    precioPunto: 1.00, dtoMax: 10,
    transporteCoste: {pct: 3, min: 100, bajoPedido: 1300},
    modelos: [
      {cod:"CAT2027", nombre:"Catálogo 2027 (índice fotográfico, PVP €)", script:"tarifas_8158/catalogo_8158_cat2027.js", variable:"CATALOGO_8158_CAT2027", carpeta:"tarifas_8158/img", color:"#7a5a3a", precioPunto:1.00, dto:10, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/8158/CATALOGO%20ARORA%202027.pdf"}
    ]
  },
  "9076": {
    nombre: "9076-Globalpaint",
    /* Salones y dormitorios Havana: tarifa por PUNTOS: valor punto 5.54 · dto. máx. vendedores 25 %. */
    precioPunto: 5.54, dtoMax: 25,
    opciones: {"sets": {}},
    modelos: [
      {cod:"HAVANA", nombre:"Havana Salones", script:"tarifas_9076/catalogo_9076_havana.js", variable:"CATALOGO_9076_HAVANA", carpeta:"tarifas_9076/img", color:"#a8472a", precioPunto:5.54, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/9076_HABANA/HAVANA_SALONES.pdf"},
      {cod:"HAVANADORM", nombre:"Havana Dormitorios", script:"tarifas_9076/catalogo_9076_havdorm.js", variable:"CATALOGO_9076_HAVDORM", carpeta:"tarifas_9076/img", color:"#7a5a4a", precioPunto:5.54, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/9076_HABANA/HAVANA%20DORMITORIOS.pdf"},
      {cod:"GLACIAR", nombre:"Glaciar Salones + Dormitorios", script:"tarifas_9076/catalogo_9076_glaciar.js", variable:"CATALOGO_9076_GLACIAR", carpeta:"tarifas_9076/img", color:"#6f7f72", precioPunto:5.54, dto:25, catalogoPdf:"https://factoriajose-source.github.io/catalogos-factoria/catalogos/9076_HABANA/CATALOGO%20GLACIAR%20v2.pdf"}
    ]
  },
  "1032": {
    nombre: "1032-Premier. Cabeceros",
    precioPunto: 1.53, dtoMax: 20,
    opciones: {"sets": {}},
    modelos: [
      {cod:"CABECEROS", nombre:"Cabeceros", script:"tarifas_1032/catalogo_1032_cabeceros.js", variable:"CATALOGO_1032_CABECEROS", carpeta:"tarifas_1032/img", color:"#8d6e63", precioPunto:1.53, dto:20}
    ]
  },
  "3069": {
    nombre: "3069-GoMarco . Cabezales",
    precioPunto: 1.25, dtoMax: 10,
    opciones: {"sets": {}},
    modelos: [
      {cod:"CABEZALES", nombre:"Cabezales", script:"tarifas_3069/catalogo_3069_cabezales.js", variable:"CATALOGO_3069_CABEZALES", carpeta:"tarifas_3069/img", color:"#5c6b8a", precioPunto:1.25, dto:10}
    ]
  }

};
