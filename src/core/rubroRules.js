import { NORMA_ARG } from "../../constants";

export const getRubrosOptions = (tipo) => {
  return NORMA_ARG[tipo]?.rubros || [];
};