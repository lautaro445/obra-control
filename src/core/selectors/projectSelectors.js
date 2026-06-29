import { calcularMaterialesProyecto } from "../engines/materialEngine";

export function selectProjectComputo(proyecto) {
  if (!proyecto) return null;

  const computo =
    calcularMaterialesProyecto(proyecto);

  if (!computo.length) {
    return {
      proyecto: {
        id: proyecto.id,
        nombre: proyecto.nombre,
        tipo: proyecto.tipo,
        superficie: proyecto.superficie,
      },
      rubros: [],
    };
  }

  const porRubro = {};

  computo.forEach((item) => {
    if (!porRubro[item.rubroId]) {
      porRubro[item.rubroId] = {
        id: item.rubroId,
        nombre: item.rubroNombre,
        avance: item.avanceRubro,
        items: [],
      };
    }

    porRubro[item.rubroId].items.push({
      materialId: item.materialId,
      materialNombre: item.materialNombre,
      unidad: item.unidad,

      requeridoTotal: item.requeridoTotal,
      consumido: item.consumido,
      pendiente: item.pendiente,

      stockInicial: item.stockInicial,
      stockActual: item.stockActual,
      stockMin: item.stockMinimo,
      stockDisponible: item.stockDisponible,

      alerta: item.alerta,
    });
  });

  return {
    proyecto: {
      id: proyecto.id,
      nombre: proyecto.nombre,
      tipo: proyecto.tipo,
      superficie: proyecto.superficie,
    },
    rubros: Object.values(porRubro),
  };
}
