export const PROJECT_SCHEMA_VERSION = 2;

export const ProjectSchemaV2 = {
  schemaVersion: PROJECT_SCHEMA_VERSION,

  id: null,

  nombre: "",
  tipo: "",

  superficie: 0,

  estado: "planificacion",

  rubros: [],

  progress: {
    global: 0,
    byRubro: {},
  },

  materials: {
    required: [],
    consumed: [],
  },

  inventory: {
    reservations: [],
    alerts: [],
  },

  budget: {},

  metadata: {
    createdAt: null,
    updatedAt: null,
  },
};
