/* ============================================================
   REGISTRO DE TARIFAS INTERACTIVAS
   Aquí se apuntan los proveedores y sus modelos.
   - Para AÑADIR un modelo: se añade una línea en "modelos" del proveedor
     (y se suben a GitHub su fichero catalogo_*.js y su carpeta de imágenes).
   - precioPunto / dtoMax son solo valores POR DEFECTO: la página los
     sustituye por los de Proveedores (proveedores.html) cuando los lee.
   ============================================================ */
const REGISTRO_TARIFAS = {
  "8194": {
    nombre: "8194",
    precioPunto: 3.34, dtoMax: 20,
    modelos: [
      {cod:"NATI", nombre:"NATI", script:"catalogo_nati.js", variable:"CATALOGO_NATI", carpeta:"img8194", color:"#1a6b2a"},
      {cod:"ALBA", nombre:"ALBA", script:"catalogo_alba.js", variable:"CATALOGO_ALBA", carpeta:"imgALBA", color:"#003580"}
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
    nombre: "7022-CAMAS MAYOR",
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
    nombre: "7042-IBERCAM",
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
    nombre: "1014-SORIANO MARTINEZ",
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
    nombre: "419-RAMIS",
    precioPunto: 0, dtoMax: 0,
    desplegable: true,
    modelos: [
      {cod:"DUNA", nombre:"DUNA (salones y dormitorios)", script:"tarifas_419/catalogo_419_duna.js", variable:"CATALOGO_419_DUNA", carpeta:"tarifas_419/img", color:"#6d4c41"},
      {cod:"KRONOS-SALONES", nombre:"KRONOS 5 · SALONES", script:"tarifas_419/catalogo_419_kronos_salones.js", variable:"CATALOGO_419_KRONOS_SALONES", carpeta:"tarifas_419/img", color:"#6d4c41"},
      {cod:"KRONOS-DORMITORIOS", nombre:"KRONOS 5 · DORMITORIOS", script:"tarifas_419/catalogo_419_kronos_dormitorios.js", variable:"CATALOGO_419_KRONOS_DORMITORIOS", carpeta:"tarifas_419/img", color:"#6d4c41"},
      {cod:"MESAS", nombre:"MESAS.2 (comedor y centro)", script:"tarifas_419/catalogo_419_mesas.js", variable:"CATALOGO_419_MESAS", carpeta:"tarifas_419/img", color:"#6d4c41"},
      {cod:"RECIBIDORES", nombre:"RECIBIDORES", script:"tarifas_419/catalogo_419_recibidores.js", variable:"CATALOGO_419_RECIBIDORES", carpeta:"tarifas_419/img", color:"#6d4c41"},
      {cod:"OTTO-SALONES", nombre:"OTTO · SALONES", script:"tarifas_419/catalogo_419_otto.js", variable:"CATALOGO_419_OTTO", carpeta:"tarifas_419/img", color:"#6d4c41"},
      {cod:"BLOCK-SALONES", nombre:"BLOCK.2 · SALONES", script:"tarifas_419/catalogo_419_block.js", variable:"CATALOGO_419_BLOCK", carpeta:"tarifas_419/img", color:"#6d4c41"},
      {cod:"NEO4-SALONES", nombre:"NEO.4 · SALONES", script:"tarifas_419/catalogo_419_neo4.js", variable:"CATALOGO_419_NEO4", carpeta:"tarifas_419/img", color:"#6d4c41"}
    ]
  },
  "678": {
    nombre: "678-JUNIOR",
    precioPunto: 0.81, dtoMax: 20,
    desplegable: true,
    modelos: [
      {cod:"JUNIOR", nombre:"JUNIOR", script:"tarifas_678/catalogo_678_junior.js", variable:"CATALOGO_678_JUNIOR", carpeta:"tarifas_678/img", color:"#e65100"},
      {cod:"COMPOSICIONES", nombre:"COMPOSICIONES", script:"tarifas_678/catalogo_678_composiciones.js", variable:"CATALOGO_678_COMPOSICIONES", carpeta:"tarifas_678/img", color:"#e65100"},
      {cod:"GENESIS", nombre:"GÉNESIS LINE", script:"tarifas_678/catalogo_678_genesis.js", variable:"CATALOGO_678_GENESIS", carpeta:"tarifas_678/img", color:"#e65100"},
      {cod:"CRETA", nombre:"CRETA BASIC V7", script:"tarifas_678/catalogo_678_creta.js", variable:"CATALOGO_678_CRETA", carpeta:"tarifas_678/img", color:"#e65100"},
      {cod:"CUBIKA", nombre:"CUBIKA BOLD V.7", script:"tarifas_678/catalogo_678_cubika.js", variable:"CATALOGO_678_CUBIKA", carpeta:"tarifas_678/img", color:"#e65100"}
    ]
  },
  "5029": {
    nombre: "5029-TAPIGRAMA",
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
  }
};