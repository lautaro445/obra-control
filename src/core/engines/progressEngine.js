export const avanceGlobal = (
  avancePorRubro
) => {
  const valores =
    Object.values(avancePorRubro || {});

  if (!valores.length) return 0;

  return Math.round(
    valores.reduce((a, b) => a + b, 0)
    / valores.length
  );
};
