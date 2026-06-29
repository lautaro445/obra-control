import { useState } from "react";
import { Hammer } from "lucide-react";
import { useProyectosStore } from "../store";
import { avanceGlobal } from "../core/engines/progressEngine";
import { ProgressBar } from "../ui";
import { NORMA_ARG } from "../constants/normaArgentina";

/**
 * Helper local (NO utils, NO core)
 */
const getRubrosOptions = (tipo) =>
  NORMA_ARG[tipo]?.rubros || [];

export const Avance = () => {
  const proyectos = useProyectosStore((state) => state.proyectos);
  const updateAvanceRubro = useProyectosStore(
    (state) => state.updateAvanceRubro
  );

  const [proyId, setProyId] = useState(proyectos[0]?.id || "");

  const proyecto = proyectos.find((p) => p.id === proyId);

  const rubros = proyecto
    ? getRubrosOptions(proyecto.tipo).filter((r) =>
        proyecto.rubrosSeleccionados.includes(r.id)
      )
    : [];

  const updateAvance = (rubroId, val) => {
    updateAvanceRubro(proyId, rubroId, +val);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-black text-white tracking-tight">
          Avance de Obra
        </h2>
        <p className="text-zinc-500 text-sm mt-1">
          Registrar progreso de construcción
        </p>
      </div>

      {/* SELECT */}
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

      {/* CONTENIDO */}
      {proyecto && (
        <>
          {/* GLOBAL */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <div className="flex justify-between mb-1">
              <span className="text-sm font-bold text-zinc-300">
                Avance Global
              </span>
              <span className="text-amber-400 font-black">
                {avanceGlobal(proyecto.avancePorRubro)}%
              </span>
            </div>

            <ProgressBar
              value={avanceGlobal(proyecto.avancePorRubro)}
              color="amber"
            />
          </div>

          {/* RUBROS */}
          <div className="space-y-3">
            {rubros.map((rubro) => {
              const av = proyecto.avancePorRubro?.[rubro.id] || 0;

              return (
                <div
                  key={rubro.id}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl p-4"
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-white text-sm">
                      {rubro.nombre}
                    </span>

                    <span className="text-sm font-black text-amber-400">
                      {av}%
                    </span>
                  </div>

                  <ProgressBar value={av} color="amber" />

                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={av}
                    onChange={(e) =>
                      updateAvance(rubro.id, e.target.value)
                    }
                    className="w-full accent-amber-500 mt-3"
                  />
                </div>
              );
            })}
          </div>
        </>
      )}

      {!proyecto && (
        <div className="text-center py-16 text-zinc-600">
          <Hammer size={40} className="mx-auto mb-3 opacity-40" />
          <p className="font-semibold">
            Seleccione una obra para registrar avance
          </p>
        </div>
      )}
    </div>
  );
};

export default Avance;
