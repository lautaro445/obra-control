import { Building2,TrendingUp } from "lucide-react";
import { useProyectosStore } from "../store";
import { avanceGlobal } from "../core";
import { Badge, ProgressBar, Stat } from "../ui";

/**
 * Dashboard page - main overview of projects and stock
 */
export const Dashboard = () => {
  const proyectos = useProyectosStore((state) => state.proyectos) ?? [];
  

  const totalProyectos = proyectos.length;
  const enEjecucion = proyectos.filter((p) => p.estado === "en_ejecucion").length;
  const presupuestoTotal = proyectos.reduce(
	(a, p) => a + (p.presupuesto || 0),
	0
);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-white tracking-tight">
          Panel de Control
        </h2>
        <p className="text-zinc-500 text-sm mt-1">
          Resumen general de obras y materiales
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Stat
          label="Proyectos"
          value={totalProyectos}
          sub={`${enEjecucion} en ejecución`}
          icon={Building2}
          color="sky"
        />
        <Stat
          label="Presupuesto Total"
          value={`$${(presupuestoTotal / 1e6).toFixed(1)}M`}
          sub="ARS acumulado"
          icon={TrendingUp}
          color="amber"
        />
        
      </div>

      <div>
        <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-3">
          Avance por Proyecto
        </h3>
        <div className="space-y-3">
          {proyectos.map((p) => {
            const av = avanceGlobal(p.avancePorRubro);
            return (
              <div
                key={p.id}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-4"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-bold text-white text-sm">{p.nombre}</div>
                    <div className="text-xs text-zinc-500">{p.direccion}</div>
                  </div>
                  <Badge
                    color={p.tipo === "vivienda_nueva" ? "sky" : "amber"}
                  >
                    {p.tipo === "vivienda_nueva" ? "Nueva" : "Mejora"}
                  </Badge>
                </div>
                <div className="flex justify-between text-xs text-zinc-400 mb-1">
                  <span>Avance global</span>
                  <span className="font-bold text-amber-400">{av}%</span>
                </div>
                <ProgressBar value={av} color="amber" />
              </div>
            );
          })}
        </div>
      </div>

      
    </div>
  );
};

export default Dashboard;
