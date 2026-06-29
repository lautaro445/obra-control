// =====================================================
// CATÁLOGO MAESTRO ERP DE MATERIALES
// =====================================================

export const MATERIALES = [

  // =====================================================
  // AGLOMERANTES
  // =====================================================

  {
    id: "cemento",
    nombre: "Cemento Portland",
    unidad: "bolsa 25kg",
    categoria: "aglomerantes",
  },

  {
    id: "cal",
    nombre: "Cal Hidráulica",
    unidad: "bolsa 25kg",
    categoria: "aglomerantes",
  },

  {
    id: "yeso",
    nombre: "Yeso Proyectable",
    unidad: "bolsa 25kg",
    categoria: "aglomerantes",
  },

  // =====================================================
  // ÁRIDOS
  // =====================================================

  {
    id: "arena",
    nombre: "Arena",
    unidad: "m³",
    categoria: "aridos",
  },

  {
    id: "arena_fina",
    nombre: "Arena Fina",
    unidad: "m³",
    categoria: "aridos",
  },

  {
    id: "ripio",
    nombre: "Ripio / Piedra Partida",
    unidad: "m³",
    categoria: "aridos",
  },

  // =====================================================
  // MAMPOSTERÍA
  // =====================================================

  {
    id: "ladrillo_comun",
    nombre: "Ladrillo Común",
    unidad: "millar",
    categoria: "mamposteria",
  },

  {
    id: "ladrillo_ceramico",
    nombre: "Ladrillo Cerámico",
    unidad: "unidad",
    categoria: "mamposteria",
  },

  // =====================================================
  // HIERROS
  // =====================================================

  {
    id: "hierro_4",
    nombre: "Hierro 4mm",
    unidad: "kg",
    categoria: "hierros",
  },

  {
    id: "hierro_6",
    nombre: "Hierro 6mm",
    unidad: "kg",
    categoria: "hierros",
  },

  {
    id: "hierro_8",
    nombre: "Hierro 8mm",
    unidad: "kg",
    categoria: "hierros",
  },

  {
    id: "hierro_10",
    nombre: "Hierro 10mm",
    unidad: "kg",
    categoria: "hierros",
  },

  {
    id: "hierro_12",
    nombre: "Hierro 12mm",
    unidad: "kg",
    categoria: "hierros",
  },

  {
    id: "hierro_16",
    nombre: "Hierro 16mm",
    unidad: "kg",
    categoria: "hierros",
  },

  {
    id: "hierro_20",
    nombre: "Hierro 20mm",
    unidad: "kg",
    categoria: "hierros",
  },

  // =====================================================
  // ACERO
  // =====================================================

  {
    id: "malla_sima",
    nombre: "Malla Sima",
    unidad: "m²",
    categoria: "acero",
  },

  {
    id: "estribos",
    nombre: "Estribos",
    unidad: "unidad",
    categoria: "acero",
  },

  {
    id: "alambre_atar",
    nombre: "Alambre de Atar",
    unidad: "kg",
    categoria: "acero",
  },

  // =====================================================
  // REVESTIMIENTOS
  // =====================================================

  {
    id: "ceramicos",
    nombre: "Cerámicos",
    unidad: "m²",
    categoria: "revestimientos",
  },

  {
    id: "pegamento",
    nombre: "Pegamento para Cerámicos",
    unidad: "bolsa 25kg",
    categoria: "revestimientos",
  },

  {
    id: "pastina",
    nombre: "Pastina",
    unidad: "kg",
    categoria: "revestimientos",
  },

  // =====================================================
  // PINTURA
  // =====================================================

  {
    id: "fijador",
    nombre: "Fijador",
    unidad: "lt",
    categoria: "pintura",
  },

  {
    id: "pintura",
    nombre: "Pintura",
    unidad: "lt",
    categoria: "pintura",
  },
];

// =====================================================
// HELPERS ERP
// =====================================================

export const getMaterialById = (id) =>
  MATERIALES.find((m) => m.id === id);

export const getMaterialesOptions = () =>
  MATERIALES.map((m) => ({
    value: m.id,
    label: `${m.nombre} (${m.unidad})`,
  }));

export const getMaterialesByCategoria = (
  categoria
) =>
  MATERIALES.filter(
    (m) => m.categoria === categoria
  );
