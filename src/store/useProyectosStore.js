import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import {
  createProject,
  updateProjectProgress,
  normalizeProject,
} from "../core/engines/projectEngine";

import { INIT_PROYECTOS } from "../constants";

/**
 * STORE = estado puro
 * NO lógica de negocio
 */
export const useProyectosStore = create(
  persist(
    (set, get) => ({
      // STATE
      proyectos: (INIT_PROYECTOS || []).map(normalizeProject),

      // ======================
      // ACTIONS
      // ======================

      addProyecto: (data) =>
        set((state) => ({
          proyectos: [
            ...state.proyectos,
            createProject(data),
          ],
        })),

      updateProyecto: (id, updates) =>
        set((state) => ({
          proyectos: state.proyectos.map((p) =>
            p.id === id
              ? normalizeProject({
                  ...p,
                  ...updates,
                })
              : p
          ),
        })),

updateMaterialStock: (proyectoId, materialId, updates) =>
  set((state) => ({
    proyectos: state.proyectos.map((p) => {
      if (p.id !== proyectoId) return p;

      const prev = p.stock?.[materialId] || {};

      return {
        ...p,
        stock: {
          ...p.stock,
          [materialId]: {
            stockInicial:
              updates.stockInicial ??
              prev.stockInicial ??
              0,

            stockActual:
              updates.stockActual ??
              prev.stockActual ??
              prev.stockInicial ??
              0,

            stockMin:
              updates.stockMin ??
              prev.stockMin ??
              0,
          },
        },
      };
    }),
  })),

      deleteProyecto: (id) =>
        set((state) => ({
          proyectos: state.proyectos.filter(
            (p) => p.id !== id
          ),
        })),

      updateAvanceRubro: (proyectoId, rubroId, avance) =>
        set((state) => ({
          proyectos: state.proyectos.map((p) =>
            p.id === proyectoId
              ? updateProjectProgress(p, rubroId, avance)
              : p
          ),
        })),

      // ======================
      // SELECTORS
      // ======================

      getProyectoById: (id) =>
        get().proyectos.find((p) => p.id === id),

      getProyectosEnEjecucion: () =>
        get().proyectos.filter(
          (p) => p.estado === "en_ejecucion"
        ),

      getPresupuestoTotal: () =>
        get().proyectos.reduce(
          (total, p) =>
            total + (p.presupuesto || 0),
          0
        ),
    }),

    {
      name: "obra-proyectos-store",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
