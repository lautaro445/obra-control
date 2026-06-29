import { calcularMaterialesProyecto } from "./materialEngine";
import { avanceGlobal } from "./progressEngine";
import { NORMA_ARG } from "../../constants";

/**
 * Helper: asegurar valores numéricos válidos en avancePorRubro
 */
const normalizeAvancePorRubro = (avancePorRubro = {}, rubrosSeleccionados = []) => {
  const result = {};
  
  // Inicializar todos los rubros seleccionados con 0
  rubrosSeleccionados.forEach((rubroId) => {
    result[rubroId] = 0;
  });
  
  // Sobrescribir con valores existentes válidos
  Object.entries(avancePorRubro).forEach(([key, value]) => {
    const numValue = Number(value);
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
      result[key] = numValue;
    }
  });
  
  return result;
};

const normalizeStock = (stock = {}) => {
  const result = {};

  Object.entries(stock).forEach(([materialId, value]) => {
    result[materialId] = {
      stockInicial: Number(value?.stockInicial ?? value?.stock ?? 0),
      stockActual: Number(value?.stockActual ?? value?.stockInicial ?? value?.stock ?? 0),
      stockMin: Number(value?.stockMin ?? 0),
    };
  });

  return result;
};


/**
 * NORMALIZADOR DE PROYECTO
 * Asegura estructura consistente para el ERP
 */
export function normalizeProject(project = {}) {
  // Validar tipo de proyecto contra norma existente
  const tipoValido = NORMA_ARG[project.tipo] ? project.tipo : "vivienda_nueva";
  
  // Rubros seleccionados como array válido
  const rubrosSeleccionados =
  Array.isArray(project.rubrosSeleccionados)
    ? project.rubrosSeleccionados
    : Array.isArray(project.rubros)
      ? project.rubros.map((r) => r.id)
      : [];
  
  // Superficie como número positivo
  const superficie = Math.max(0, Number(project.superficie || 0));
  
  // Avance por rubro normalizado
  const avancePorRubro = normalizeAvancePorRubro(
    project.avancePorRubro,
    rubrosSeleccionados
  );

  return {
    id: project.id || crypto.randomUUID(),
    nombre: project.nombre || "",
    tipo: tipoValido,
    superficie,
    estado: project.estado || "planificacion",
    direccion: project.direccion || "",
    presupuesto: Number(project.presupuesto || 0),
    fechaInicio: project.fechaInicio || "",
    fechaFinEstimado: project.fechaFinEstimado || "",
    avancePorRubro,
    rubrosSeleccionados,
    stock: normalizeStock(project.stock),
    previousProgress: project.previousProgress || 0,
    createdAt: project.createdAt || Date.now(),
    updatedAt: Date.now(),
    materialesSeleccionados:
      project.materialesSeleccionados || {},
  };
}

/**
 * ENGINE PURO:
 * actualiza avance de rubro (SOLO avanza, NO modifica stock)
 * 
 * El avance genera consumo teórico únicamente.
 * El stock real permanece controlado por el usuario.
 */
export function updateProjectProgress(
  project,
  rubroId,
  newAdvance
) {
  const safe = normalizeProject(project);

  // 1. actualizar avance
  const updatedAdvance = {
    ...safe.avancePorRubro,
    [rubroId]: Number(newAdvance),
  };

  // 2. proyecto actualizado (stock se mantiene intacto)
  const updatedProject = {
    ...safe,
    avancePorRubro: updatedAdvance,
  };

  // 3. calcular cómputo ERP (solo para visualización)
  const computo = calcularMaterialesProyecto(updatedProject);

  // 4. resultado final - NO se modifica stock
  const finalProject = {
    ...updatedProject,
    materiales: computo,
    avanceGlobal: avanceGlobal(updatedAdvance),
  };

  return finalProject;
}
/**
 * FACTORY
 */
export function createProject(data) {
  return normalizeProject({
    ...data,
    createdAt: Date.now(),
  });
}
