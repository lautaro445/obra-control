// Norma Argentina - FONAVI / IRAM construction material standards
export const NORMA_ARG = {
  vivienda_nueva: {
    label: "Vivienda Nueva",
    rubros: [
      {
        id: "movimiento_suelos",
        nombre: "Movimiento de Suelos",
        materiales: [
          { id: "hormigon_simple", nombre: "Hormig\u00f3n Simple", unidad: "m\u00b3", cant_por_m2: 0.05 },
        ],
      },
      {
        id: "fundaciones",
        nombre: "Fundaciones y Estructura",
        materiales: [
          { id: "cemento", nombre: "Cemento Portland", unidad: "bolsa 50kg", cant_por_m2: 4.2 },
          { id: "arena", nombre: "Arena Gruesa", unidad: "m\u00b3", cant_por_m2: 0.15 },
          { id: "piedra_partida", nombre: "Piedra Partida 6/20", unidad: "m\u00b3", cant_por_m2: 0.1 },
          { id: "hierro_12", nombre: "Hierro \u00d812mm", unidad: "kg", cant_por_m2: 5.5 },
          { id: "hierro_8", nombre: "Hierro \u00d88mm", unidad: "kg", cant_por_m2: 3.2 },
          { id: "hierro_6", nombre: "Hierro \u00d86mm", unidad: "kg", cant_por_m2: 2.1 },
          { id: "alambre_atar", nombre: "Alambre de Atar", unidad: "kg", cant_por_m2: 0.4 },
        ],
      },
      {
        id: "muros",
        nombre: "Muros y Tabiques",
        materiales: [
          { id: "ladrillo_comun", nombre: "Ladrillo Com\u00fan", unidad: "millar", cant_por_m2: 0.55 },
          { id: "ladrillo_ceramico", nombre: "Ladrillo Cer\u00e1mico Hueco", unidad: "millar", cant_por_m2: 0.25 },
          { id: "cemento_muro", nombre: "Cemento (Muros)", unidad: "bolsa 50kg", cant_por_m2: 1.8 },
          { id: "cal_muro", nombre: "Cal Hidr\u00e1ulica", unidad: "bolsa 25kg", cant_por_m2: 2.1 },
          { id: "arena_fina_muro", nombre: "Arena Fina", unidad: "m\u00b3", cant_por_m2: 0.06 },
        ],
      },
      {
        id: "cubierta",
        nombre: "Cubierta / Techo",
        materiales: [
          { id: "cemento_losa", nombre: "Cemento (Losa)", unidad: "bolsa 50kg", cant_por_m2: 3.5 },
          { id: "arena_losa", nombre: "Arena Gruesa (Losa)", unidad: "m\u00b3", cant_por_m2: 0.12 },
          { id: "piedra_losa", nombre: "Piedra Partida (Losa)", unidad: "m\u00b3", cant_por_m2: 0.09 },
          { id: "hierro_losa", nombre: "Hierro Malla \u00d86mm", unidad: "kg", cant_por_m2: 6.8 },
          { id: "encofrado", nombre: "Madera p/ Encofrado", unidad: "m\u00b2", cant_por_m2: 1.0 },
          { id: "viguetas", nombre: "Viguetas Pretensadas", unidad: "ml", cant_por_m2: 2.5 },
          { id: "bovedillas", nombre: "Bovedillas Cer\u00e1micas", unidad: "unidad", cant_por_m2: 6.25 },
        ],
      },
      {
        id: "revoques",
        nombre: "Revoques y Revestimientos",
        materiales: [
          { id: "cemento_revoque", nombre: "Cemento (Revoques)", unidad: "bolsa 50kg", cant_por_m2: 1.2 },
          { id: "cal_revoque", nombre: "Cal (Revoques)", unidad: "bolsa 25kg", cant_por_m2: 2.5 },
          { id: "yeso", nombre: "Yeso Proyectable", unidad: "bolsa 25kg", cant_por_m2: 1.8 },
          { id: "arena_revoque", nombre: "Arena Fina (Revoques)", unidad: "m\u00b3", cant_por_m2: 0.04 },
          { id: "ceramica_piso", nombre: "Cer\u00e1mica de Piso", unidad: "m\u00b2", cant_por_m2: 1.05 },
          { id: "adhesivo", nombre: "Adhesivo para Cer\u00e1mica", unidad: "bolsa 25kg", cant_por_m2: 0.35 },
          { id: "pastina", nombre: "Pastina / Junta", unidad: "kg", cant_por_m2: 0.4 },
        ],
      },
      {
        id: "instalaciones",
        nombre: "Instalaciones Sanitarias",
        materiales: [
          { id: "ca\u00f1o_4", nombre: "Caño PVC \u00d84\"", unidad: "ml", cant_por_m2: 0.3 },
          { id: "ca\u00f1o_2", nombre: "Caño PVC \u00d82\"", unidad: "ml", cant_por_m2: 0.5 },
          { id: "ca\u00f1o_3_4", nombre: "Caño PPR \u00d83/4\"", unidad: "ml", cant_por_m2: 0.8 },
          { id: "ca\u00f1o_1_2", nombre: "Caño PPR \u00d81/2\"", unidad: "ml", cant_por_m2: 1.2 },
        ],
      },
      {
        id: "pintura",
        nombre: "Pintura",
        materiales: [
          { id: "pintura_latex", nombre: "Pintura L\u00e1tex Interior", unidad: "lt", cant_por_m2: 0.35 },
          { id: "pintura_exterior", nombre: "Pintura Exterior", unidad: "lt", cant_por_m2: 0.4 },
          { id: "sellador", nombre: "Sellador/Fijador", unidad: "lt", cant_por_m2: 0.15 },
        ],
      },
    ],
  },
  mejoramiento: {
    label: "Mejoramiento Habitacional",
    rubros: [
      {
        id: "ampliacion_muros",
        nombre: "Ampliaci\u00f3n de Muros",
        materiales: [
          { id: "ladrillo_comun", nombre: "Ladrillo Com\u00fan", unidad: "millar", cant_por_m2: 0.55 },
          { id: "cemento_muro", nombre: "Cemento Portland", unidad: "bolsa 50kg", cant_por_m2: 1.5 },
          { id: "cal_muro", nombre: "Cal Hidr\u00e1ulica", unidad: "bolsa 25kg", cant_por_m2: 1.8 },
          { id: "arena_fina_muro", nombre: "Arena Fina", unidad: "m\u00b3", cant_por_m2: 0.05 },
        ],
      },
      {
        id: "cubierta_mejora",
        nombre: "Refacci\u00f3n de Cubierta",
        materiales: [
          { id: "chapa_zinc", nombre: "Chapa Zinc N\u00ba25", unidad: "m\u00b2", cant_por_m2: 1.15 },
          { id: "correa_madera", nombre: "Correas de Madera", unidad: "ml", cant_por_m2: 1.8 },
          { id: "tornillo_autoperf", nombre: "Tornillos Autoperforantes", unidad: "unidad", cant_por_m2: 8 },
          { id: "membrana", nombre: "Membrana Asf\u00e1ltica", unidad: "m\u00b2", cant_por_m2: 1.1 },
        ],
      },
      {
        id: "piso_mejora",
        nombre: "Contrapiso y Pisos",
        materiales: [
          { id: "cemento_contrapiso", nombre: "Cemento (Contrapiso)", unidad: "bolsa 50kg", cant_por_m2: 2.2 },
          { id: "arena_contrapiso", nombre: "Arena Gruesa", unidad: "m\u00b3", cant_por_m2: 0.08 },
          { id: "ceramica_piso", nombre: "Cer\u00e1mica de Piso", unidad: "m\u00b2", cant_por_m2: 1.05 },
          { id: "adhesivo", nombre: "Adhesivo para Cer\u00e1mica", unidad: "bolsa 25kg", cant_por_m2: 0.35 },
        ],
      },
      {
        id: "revoque_mejora",
        nombre: "Revoques y Pintura",
        materiales: [
          { id: "cemento_revoque", nombre: "Cemento (Revoques)", unidad: "bolsa 50kg", cant_por_m2: 1.0 },
          { id: "cal_revoque", nombre: "Cal (Revoques)", unidad: "bolsa 25kg", cant_por_m2: 2.2 },
          { id: "yeso", nombre: "Yeso Proyectable", unidad: "bolsa 25kg", cant_por_m2: 1.5 },
          { id: "pintura_latex", nombre: "Pintura L\u00e1tex", unidad: "lt", cant_por_m2: 0.35 },
        ],
      },
      {
        id: "sanitarios_mejora",
        nombre: "Ba\u00f1o / Cocina",
        materiales: [
          { id: "azulejo", nombre: "Azulejo 20\u00d720", unidad: "m\u00b2", cant_por_m2: 1.05 },
          { id: "adhesivo_azulejo", nombre: "Adhesivo para Azulejo", unidad: "bolsa 25kg", cant_por_m2: 0.4 },
          { id: "ca\u00f1o_2", nombre: "Caño PVC \u00d82\"", unidad: "ml", cant_por_m2: 0.4 },
          { id: "ca\u00f1o_1_2", nombre: "Caño PPR \u00d81/2\"", unidad: "ml", cant_por_m2: 0.9 },
        ],
      },
    ],
  },
};

// Waste factor for material computation (10%)
export const WASTE_FACTOR = 1.1;

// Minimum stock rule
export const MIN_STOCK_RULE = 5;

// Material ID mapping: norma ID -> stock ID
// Este mapeo asegura que los materiales de NORMA_ARG encuentren el stock correcto
export const MATERIAL_ID_MAP = {
  // Fundaciones
  cemento: "cemento",
  arena: "arena",
  piedra_partida: "piedra_partida",
  hierro_12: "hierro_12",
  hierro_8: "hierro_8",
  hierro_6: "hierro_6",
  alambre_atar: "alambre_atar",
  
  // Muros
  ladrillo_comun: "ladrillo_comun",
  ladrillo_ceramico: "ladrillo_ceramico",
  cemento_muro: "cemento",
  cal_muro: "cal_muro",
  arena_fina_muro: "arena",
  
  // Cubierta
  cemento_losa: "cemento",
  arena_losa: "arena",
  piedra_losa: "piedra_partida",
  hierro_losa: "hierro_6",
  encofrado: "madera_encofrado",
  viguetas: "viguetas",
  bovedillas: "bovedillas",
  
  // Revoques
  cemento_revoque: "cemento",
  cal_revoque: "cal_muro",
  yeso: "yeso",
  arena_revoque: "arena",
  ceramica_piso: "ceramica_piso",
  adhesivo: "pegamento",
  pastina: "pastina",
  
  // Pintura
  pintura_latex: "pintura_latex",
  pintura_exterior: "pintura_exterior",
  sellador: "fijador",
  
  // Instalaciones
  caño_4: "caño_pvc_4",
  caño_2: "caño_pvc_2",
  caño_3_4: "caño_ppr_3_4",
  caño_1_2: "caño_ppr_1_2",
  
  // Mejoramiento
  chapa_zinc: "chapa_zinc",
  membrana: "membrana",
  correa_madera: "correa_madera",
  tornillo_autoperf: "tornillo_autoperf",
  cemento_contrapiso: "cemento",
  arena_contrapiso: "arena",
  azulejo: "azulejo",
  adhesivo_azulejo: "pegamento",
  
  // Movimiento de suelos
  hormigon_simple: "hormigon_simple",
};

/**
 * Get stock ID from norma material ID
 */
export const getStockMaterialId = (normaId) => {
  return MATERIAL_ID_MAP[normaId] || normaId;
};