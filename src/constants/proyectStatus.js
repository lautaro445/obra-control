export const getEstadoInfo = (estado) => {
  const map = {
    planificacion: { label: "Planificaci\u00f3n", color: "blue" },
    en_ejecucion: { label: "En Ejecuci\u00f3n", color: "amber" },
    finalizado: { label: "Finalizado", color: "green" },
    suspendido: { label: "Suspendido", color: "red" },
  };
  return map[estado] || { label: estado, color: "gray" };
};