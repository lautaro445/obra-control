// Initial stock data for the app
// IDs aquí deben coincidir con MATERIAL_ID_MAP en normaArgentina.js
export const INIT_STOCK = [
  // Materiales base
  { id: "cemento", nombre: "Cemento Portland", unidad: "bolsa 50kg", stock: 80, stockMin: 20, precio: 1850 },
  { id: "arena", nombre: "Arena Gruesa", unidad: "m³", stock: 12, stockMin: 3, precio: 8500 },
  { id: "piedra_partida", nombre: "Piedra Partida 6/20", unidad: "m³", stock: 8, stockMin: 2, precio: 12000 },
  { id: "ladrillo_comun", nombre: "Ladrillo Común", unidad: "millar", stock: 4.5, stockMin: 1, precio: 95000 },
  { id: "ladrillo_ceramico", nombre: "Ladrillo Cerámico Hueco", unidad: "millar", stock: 2, stockMin: 1, precio: 75000 },
  { id: "hierro_12", nombre: "Hierro Ø12mm", unidad: "kg", stock: 350, stockMin: 80, precio: 980 },
  { id: "hierro_8", nombre: "Hierro Ø8mm", unidad: "kg", stock: 200, stockMin: 50, precio: 850 },
  { id: "hierro_6", nombre: "Hierro Ø6mm", unidad: "kg", stock: 150, stockMin: 30, precio: 780 },
  { id: "cal_muro", nombre: "Cal Hidráulica", unidad: "bolsa 25kg", stock: 40, stockMin: 10, precio: 950 },
  { id: "yeso", nombre: "Yeso Proyectable", unidad: "bolsa 25kg", stock: 30, stockMin: 8, precio: 1100 },
  { id: "ceramica_piso", nombre: "Cerámica de Piso", unidad: "m²", stock: 85, stockMin: 20, precio: 3200 },
  { id: "pintura_latex", nombre: "Pintura Látex Interior", unidad: "lt", stock: 60, stockMin: 15, precio: 2800 },
  { id: "pintura_exterior", nombre: "Pintura Exterior", unidad: "lt", stock: 40, stockMin: 10, precio: 3200 },
  { id: "fijador", nombre: "Fijador", unidad: "lt", stock: 30, stockMin: 8, precio: 1800 },
  { id: "pegamento", nombre: "Pegamento para Cerámica", unidad: "bolsa 25kg", stock: 20, stockMin: 5, precio: 2500 },
  { id: "pastina", nombre: "Pastina", unidad: "kg", stock: 25, stockMin: 5, precio: 1200 },
  { id: "chapa_zinc", nombre: "Chapa Zinc Nº25", unidad: "m²", stock: 45, stockMin: 10, precio: 4500 },
  { id: "membrana", nombre: "Membrana Asfáltica", unidad: "m²", stock: 30, stockMin: 8, precio: 3800 },
  { id: "viguetas", nombre: "Viguetas Pretensadas", unidad: "ml", stock: 120, stockMin: 30, precio: 2100 },
  { id: "bovedillas", nombre: "Bovedillas Cerámicas", unidad: "unidad", stock: 500, stockMin: 100, precio: 420 },
  { id: "alambre_atar", nombre: "Alambre de Atar", unidad: "kg", stock: 25, stockMin: 5, precio: 1200 },
  // Materiales adicionales para mapeo
  { id: "madera_encofrado", nombre: "Madera p/ Encofrado", unidad: "m²", stock: 50, stockMin: 10, precio: 3500 },
  { id: "caño_pvc_4", nombre: "Caño PVC Ø4\"", unidad: "ml", stock: 30, stockMin: 5, precio: 2800 },
  { id: "caño_pvc_2", nombre: "Caño PVC Ø2\"", unidad: "ml", stock: 40, stockMin: 8, precio: 1800 },
  { id: "caño_ppr_3_4", nombre: "Caño PPR Ø3/4\"", unidad: "ml", stock: 50, stockMin: 10, precio: 1500 },
  { id: "caño_ppr_1_2", nombre: "Caño PPR Ø1/2\"", unidad: "ml", stock: 60, stockMin: 12, precio: 1200 },
  { id: "correa_madera", nombre: "Correas de Madera", unidad: "ml", stock: 40, stockMin: 8, precio: 2200 },
  { id: "tornillo_autoperf", nombre: "Tornillos Autoperforantes", unidad: "unidad", stock: 500, stockMin: 100, precio: 15 },
  { id: "azulejo", nombre: "Azulejo 20x20", unidad: "m²", stock: 50, stockMin: 10, precio: 4500 },
  { id: "hormigon_simple", nombre: "Hormigóm Simple", unidad: "m³", stock: 5, stockMin: 1, precio: 25000 },
];

// Initial project data
export const INIT_PROYECTOS = [
  {
    id: "p1",
    nombre: "Casa Familia Gonz\u00e1lez",
    tipo: "vivienda_nueva",
    direccion: "Av. San Mart\u00edn 1234, C\u00f3rdoba",
    superficie: 72,
    estado: "en_ejecucion",
    fechaInicio: "2025-03-01",
    presupuesto: 18500000,
    rubrosSeleccionados: ["fundaciones", "muros", "cubierta", "revoques", "pintura"],
    avancePorRubro: {
      fundaciones: 85,
      muros: 60,
      cubierta: 30,
      revoques: 10,
      pintura: 0,
    },
  },
  {
    id: "p2",
    nombre: "Mejora Barrio Las Flores",
    tipo: "mejoramiento",
    direccion: "Calle Independencia 567, Rosario",
    superficie: 35,
    estado: "en_ejecucion",
    fechaInicio: "2025-05-01",
    presupuesto: 5200000,
    rubrosSeleccionados: ["cubierta_mejora", "piso_mejora", "revoque_mejora"],
    avancePorRubro: {
      cubierta_mejora: 100,
      piso_mejora: 70,
      revoque_mejora: 20,
    },
  },
];

// Storage keys for persistence
export const STORAGE_KEYS = {
  PROYECTOS: "obra_proyectos",
  STOCK: "obra_stock",
};