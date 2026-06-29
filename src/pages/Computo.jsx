import { useState } from "react";
import { FileText, ShieldCheck } from "lucide-react";
import { useProyectosStore } from "../store";
import { selectProjectComputo } from "../core/selectors/projectSelectors";

/**
 * ERP View:
 * Cómputo de materiales desacoplado del engine
 */
export const Computo = () => {
  const proyectos =
    useProyectosStore((state) => state.proyectos) ?? [];

  // ✅ HOOK CORRECTO (DENTRO DEL COMPONENTE)
  const updateMaterialStock = useProyectosStore(
    (state) => state.updateMaterialStock
  );

  const [proyId, setProyId] = useState(
    proyectos[0]?.id || ""
  );

  const proyecto = proyectos.find((p) => p.id === proyId);

  const view = proyecto ? selectProjectComputo(proyecto) : null;

  return (
    <div className="space-y-5">

      {/* HEADER */}
      <div>
        <h2 className="text-2xl font-black text-white tracking-tight">
          Cómputo de Materiales
        </h2>

        <p className="text-zinc-500 text-sm mt-1">
          Según norma FONAVI / IRAM Argentina
        </p>
      </div>

      {/* SELECTOR */}
      <div>
        <label className="text-xs text-zinc-400 uppercase tracking-widest block mb-1">
          Seleccionar Obra
        </label>

        <select
          value={proyId}
          onChange={(e) => setProyId(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 outline-none"
        >
          <option value="">-- Seleccione --</option>

          {proyectos.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </select>
      </div>

      {/* CONTENT */}
      {view && (
        <>
          {/* INFO */}
          <div className="bg-amber-950/30 border border-amber-800/40 rounded-xl p-3 text-xs text-amber-300 flex gap-2 items-start">
            <ShieldCheck size={14} className="mt-0.5 shrink-0" />

            <span>
              Cantidades calculadas sobre{" "}
              <strong>{view.proyecto.superficie} m²</strong>{" "}
              para{" "}
              <strong>
                {view.proyecto.tipo === "vivienda_nueva"
                  ? "Vivienda Nueva"
                  : "Mejoramiento Habitacional"}
              </strong>
            </span>
          </div>

          {/* RUBROS */}
          {view.rubros.map((rubro) => (
            <div
              key={rubro.id}
              className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden"
            >
              {/* HEADER RUBRO */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-800/40">
                <span className="font-bold text-white text-sm">
                  {rubro.nombre}
                </span>

                <span className="text-xs text-amber-400 font-bold">
                  {rubro.avance}%
                </span>
              </div>

              {/* ITEMS */}
              <div className="divide-y divide-zinc-800/60">
                {rubro.items.map((item) => (
                  <div key={item.materialId} className="px-4 py-2.5">

                    {/* NOMBRE */}
                    <div className="flex justify-between items-start">
                      <span className="text-sm text-zinc-200">
                        {item.materialNombre}
                      </span>
                    </div>

                    {/* KPI */}
                    <div className="grid grid-cols-4 gap-1 mt-1.5 text-xs">

                      <div className="bg-zinc-800/60 rounded px-2 py-1">
                        <div className="text-zinc-500">Total</div>
                        <div className="text-white font-bold">
                          {item.requeridoTotal}{" "}
                          <span className="text-zinc-400 font-normal">
                            {item.unidad}
                          </span>
                        </div>
                      </div>

                      <div className="bg-emerald-950/40 rounded px-2 py-1">
                        <div className="text-zinc-500">Usado</div>
                        <div className="text-emerald-400 font-bold">
                          {item.consumido}
                        </div>
                      </div>

                      <div className="bg-amber-950/40 rounded px-2 py-1">
                        <div className="text-zinc-500">Pendiente</div>
                        <div className="text-amber-400 font-bold">
                          {item.pendiente}
                        </div>
                      </div>

                      {/* STOCK DISPLAY */}
                      <div className={`rounded px-2 py-1 ${
                        item.alerta
                          ? "bg-red-950/60 border border-red-800/50"
                          : "bg-zinc-800/60"
                      }`}>
                        <div className="text-zinc-500">Stock</div>

                        <div className={`font-bold ${
                          item.alerta ? "text-red-400" : "text-white"
                        }`}>
                          {item.stockInicial}
                        </div>

                        <div className="text-[10px] text-zinc-500">
                          actual: {item.stockActual}
                        </div>

                        {item.stockMin > 0 && (
                          <div className="text-[10px] text-zinc-500">
                            min: {item.stockMin}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* INPUTS ERP */}
                    <div className="mt-2 grid grid-cols-2 gap-2">

                      {/* STOCK ACTUAL (EDITABLE) */}
                      <div>
                        <label className="text-[10px] text-zinc-500">
                          Stock actual
                        </label>

                        <input
                          type="number"
                          value={item.stockActual}
                          onChange={(e) =>
                            updateMaterialStock(
                              proyecto.id,
                              item.materialId,
                              {
                                stockActual: Number(e.target.value),
                              }
                            )
                          }
                          className="w-full p-1 text-xs bg-zinc-800 rounded"
                        />
                      </div>

                      {/* STOCK MINIMO */}
                      <div>
                        <label className="text-[10px] text-zinc-500">
                          Stock mínimo
                        </label>

                        <input
                          type="number"
                          value={item.stockMin}
                          onChange={(e) =>
                            updateMaterialStock(
                              proyecto.id,
                              item.materialId,
                              {
                                stockMin: Number(e.target.value),
                              }
                            )
                          }
                          className="w-full p-1 text-xs bg-zinc-800 rounded"
                        />
                      </div>

                    </div>

                    {/* ALERTA */}
                    {item.alerta && (
                      <div className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        Stock crítico: considerar reposición
                      </div>
                    )}

                  </div>
                ))}
              </div>
            </div>
          ))}
        </>
      )}

      {/* EMPTY */}
      {!view && (
        <div className="text-center py-16 text-zinc-600">
          <FileText size={40} className="mx-auto mb-3 opacity-40" />

          <p className="font-semibold">
            Seleccione una obra para ver el cómputo
          </p>
        </div>
      )}
    </div>
  );
};

export default Computo;
