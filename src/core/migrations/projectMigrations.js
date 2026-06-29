import {
  PROJECT_SCHEMA_VERSION,
} from "../schemas/projectSchema";

/**
 * Migra proyectos legacy → V2
 */
export function migrateProject(project) {
  /**
   * Legacy projects
   */
  if (!project.schemaVersion) {
    return {
      ...project,

      schemaVersion:
        PROJECT_SCHEMA_VERSION,

      rubros:
        project.rubrosSeleccionados?.map(
          (id) => ({
            id,

            enabled: true,

            progress:
              project.avancePorRubro?.[id] || 0,

            status: "pendiente",
          })
        ) || [],

      progress: {
        global:
          project.avanceGlobal || 0,

        byRubro:
          project.avancePorRubro || {},
      },

      materials: {
        required:
          project.materiales || [],

        consumed: [],
      },

      inventory: {
        reservations: [],
        alerts: [],
      },

      metadata: {
        createdAt:
          project.createdAt || Date.now(),

        updatedAt: Date.now(),
      },
    };
  }

  return project;
}
