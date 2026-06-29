import { NORMA_ARG, WASTE_FACTOR, INIT_STOCK, getStockMaterialId } from "../../constants";

/**
 * Helper: obtener stock de material con fallback seguro
 * Usa mapeo para convertir IDs de norma a stock
 */
const getStockMaterial = (materialId, stockProyecto) => {
  // Mapear ID de norma a ID de stock
  const stockId = getStockMaterialId(materialId);
  
  // 1. Stock del proyecto (buscar por ID mapeado)
  if (stockProyecto && stockProyecto[stockId]) {
    const s = stockProyecto[stockId];
    return {
      stockInicial: Number(s?.stockInicial ?? s?.stock ?? 0),
      stockActual: Number(s?.stockActual ?? s?.stockInicial ?? s?.stock ?? 0),
      stockMin: Number(s?.stockMin ?? 0),
    };
  }

  // 2. INIT_STOCK fallback (buscar por ID mapeado)
  const initStock = INIT_STOCK.find(
    (s) => s.id === stockId
  );

  if (initStock) {
    return {
      stockInicial: initStock.stock ?? 0,
      stockActual: initStock.stock ?? 0,
      stockMin: initStock.stockMin ?? 0,
    };
  }

  // 3. default
  return {
    stockInicial: 0,
    stockActual: 0,
    stockMin: 0,
  };
};

export const calcularMaterialesProyecto = (proyecto) => {
  if (!proyecto) return [];

  const norma = NORMA_ARG[proyecto.tipo];
  if (!norma) return [];

  const superficie = Number(proyecto.superficie || 0);
  const avancePorRubro = proyecto.avancePorRubro || {};
  const stockProyecto = proyecto.stock || {};

  const rubrosSeleccionados =
    proyecto.rubrosSeleccionados || [];

  const rubrosActivos = norma.rubros.filter((r) =>
    rubrosSeleccionados.includes(r.id)
  );

  const resultado = [];

  rubrosActivos.forEach((rubro) => {
    const avance = Number(
      avancePorRubro[rubro.id] || 0
    );

    const avanceDecimal =
      Math.min(1, Math.max(0, avance / 100));

    rubro.materiales.forEach((mat) => {
      const base = mat.cant_por_m2 * superficie;
      const requeridoTotal = base * WASTE_FACTOR;
      const consumido =
        requeridoTotal * avanceDecimal;

      const stockData = getStockMaterial(
        mat.id,
        stockProyecto
      );

      const stockInicial = Number(
        stockData.stockInicial || 0
      );

      const stockActual = Number(
        stockData.stockActual || 0
      );

      const stockMinimo = Number(
        stockData.stockMin || 0
      );

      const pendiente =
        requeridoTotal - consumido;

      const stockDisponible =
        stockActual - consumido;

      const alerta =
        stockDisponible <= stockMinimo;

      resultado.push({
        rubroId: rubro.id,
        rubroNombre: rubro.nombre,
        materialId: mat.id,
        materialNombre: mat.nombre,
        unidad: mat.unidad,

        requeridoTotal:
          +requeridoTotal.toFixed(2),

        consumido:
          +consumido.toFixed(2),

        pendiente:
          +pendiente.toFixed(2),

        stockInicial,
        stockActual,
        stockDisponible,
        stockMinimo,
        alerta,
        avanceRubro: avance,
      });
    });
  });

  return resultado;
};

export const calcularComputo =
  calcularMaterialesProyecto;
export const calcularConsumoMaterial = (
  requeridoTotal,
  avanceDecimal
) => {
  return requeridoTotal * avanceDecimal;
};
export const calcularStockDisponible = (
  stockActual,
  consumido
) => {
  return stockActual - consumido;
};
