import { useState } from "react";
import { Plus, Building2, Calendar } from "lucide-react";
import { MATERIALES } from "../constants/materiales";
import { getEstadoInfo } from "../constants/proyectStatus";
import { useProyectosStore } from "../store";

import { avanceGlobal } from "../core";

import { Badge, ProgressBar, Modal } from "../ui";
import { NORMA_ARG } from "../constants/normaArgentina";

/**
 * Rubros helper
 */
const getRubrosOptions = (tipo) =>
  NORMA_ARG[tipo]?.rubros || [];

const initialForm = {
  nombre: "",
  tipo: "vivienda_nueva",
  direccion: "",
  superficie: "",
  presupuesto: "",
  fechaInicio: "",
  fechaFinEstimado: "",
  estado: "planificacion",

  rubrosSeleccionados: [],

  materialesSeleccionados: {},

  stock: {},

  avancePorRubro: {},
};

/**
 * Formatear fecha para mostrar
 */
const formatFecha = (fecha) => {
  if (!fecha) return null;

  const d = new Date(fecha);

  if (isNaN(d.getTime())) return null;

  return d.toLocaleDateString("es-AR");
};

/**
 * PROYECTOS ERP MVP
 */
export const Proyectos = () => {
  const [form, setForm] = useState({
    ...initialForm,
  });

  const [showForm, setShowForm] = useState(false);

  const [editId, setEditId] = useState(null);

  const proyectos =
    useProyectosStore((state) => state.proyectos);

  const addProyecto =
    useProyectosStore((state) => state.addProyecto);

  const updateProyecto =
    useProyectosStore((state) => state.updateProyecto);

  const deleteProyecto =
    useProyectosStore((state) => state.deleteProyecto);

  const rubrosDisponibles =
    getRubrosOptions(form.tipo);

  /**
   * NUEVO
   */
  const openNew = () => {
    setForm({
      ...initialForm,
    });

    setEditId(null);

    setShowForm(true);
  };

  /**
   * EDITAR
   */
  const openEdit = (p) => {
    setForm({
      ...initialForm,

      ...p,

      rubrosSeleccionados:
        p.rubrosSeleccionados || [],

      materialesSeleccionados:
        p.materialesSeleccionados || {},

      stock:
        p.stock || {},

      avancePorRubro:
        p.avancePorRubro || {},
    });

    setEditId(p.id);

    setShowForm(true);
  };

  /**
   * TOGGLE RUBRO
   */
  const toggleRubro = (rubroId) => {
    setForm((prev) => {
      const exists =
        prev.rubrosSeleccionados.includes(rubroId);

      return {
        ...prev,

        rubrosSeleccionados: exists
          ? prev.rubrosSeleccionados.filter(
              (id) => id !== rubroId
            )
          : [
              ...prev.rubrosSeleccionados,
              rubroId,
            ],
      };
    });
  };

  /**
   * SAVE
   */
  const save = () => {
    if (!form.nombre || !form.superficie) {
      return;
    }

    const proyectoData = {
      ...form,

      superficie: Number(form.superficie),

      presupuesto: Number(form.presupuesto),

      avancePorRubro:
        form.avancePorRubro || {},
    };

    if (editId) {
      updateProyecto(editId, proyectoData);
    } else {
      addProyecto(proyectoData);
    }

    setShowForm(false);
  };

  return (
    <div className="space-y-5">

      {/* HEADER */}
      <div className="flex justify-between items-center">

        <div>
          <h2 className="text-2xl font-black text-white">
            Proyectos
          </h2>

          <p className="text-zinc-500 text-sm">
            Gestión de obras
          </p>
        </div>

        <button
          onClick={openNew}
          className="flex items-center gap-2 bg-amber-500 text-black font-bold px-4 py-2 rounded-lg"
        >
          <Plus size={16} />
          Nueva Obra
        </button>

      </div>

      {/* EMPTY */}
      {proyectos.length === 0 && (
        <div className="text-center py-16 text-zinc-600">

          <Building2
            size={40}
            className="mx-auto mb-3 opacity-40"
          />

          Sin proyectos cargados

        </div>
      )}

      {/* LISTA */}
      <div className="space-y-3">

        {proyectos.map((p) => {

          const av =
            avanceGlobal(p.avancePorRubro || {});

          const estado =
            getEstadoInfo(p.estado);

          return (
            <div
              key={p.id}
              className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden"
            >

              <div className="p-4">

                <div className="flex justify-between">

                  <span className="font-black text-white">
                    {p.nombre}
                  </span>

                  <Badge color={estado.color}>
                    {estado.label}
                  </Badge>

                </div>

                <div className="text-xs text-zinc-500">
                  {p.direccion}
                </div>

                {/* FECHAS */}
                {(p.fechaInicio ||
                  p.fechaFinEstimado) && (
                  <div className="flex gap-3 text-xs text-zinc-400 mt-1">

                    {p.fechaInicio && (
                      <span className="flex items-center gap-1">

                        <Calendar size={12} />

                        Inicio:
                        {" "}
                        {formatFecha(p.fechaInicio)}

                      </span>
                    )}

                    {p.fechaFinEstimado && (
                      <span className="flex items-center gap-1">

                        <Calendar size={12} />

                        Fin est.:
                        {" "}
                        {formatFecha(
                          p.fechaFinEstimado
                        )}

                      </span>
                    )}

                  </div>
                )}

                <div className="text-xs text-zinc-400 mt-2">

                  {p.superficie} m² · $

                  {(p.presupuesto / 1e6).toFixed(2)}M

                </div>

                <div className="mt-3">

                  <div className="text-xs text-zinc-400">
                    Avance Global: {av}%
                  </div>

                  <ProgressBar value={av} />

                </div>

              </div>

              {/* ACTIONS */}
              <div className="border-t border-zinc-800 flex">

                <button
                  onClick={() => openEdit(p)}
                  className="flex-1 py-2 text-xs text-zinc-400"
                >
                  Editar
                </button>

                <button
                  onClick={() => deleteProyecto(p.id)}
                  className="flex-1 py-2 text-xs text-red-400"
                >
                  Eliminar
                </button>

              </div>

            </div>
          );
        })}
      </div>

      {/* MODAL */}
      <Modal
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        title={
          editId
            ? "Editar Proyecto"
            : "Nuevo Proyecto"
        }
      >

        <div className="space-y-3">

          {/* NOMBRE */}
          <div>

            <label className="text-xs text-zinc-400 block mb-1">
              Nombre *
            </label>

            <input
              placeholder="Nombre de la obra"

              value={form.nombre}

              onChange={(e) =>
                setForm({
                  ...form,
                  nombre: e.target.value,
                })
              }

              className="w-full p-2 bg-zinc-900 text-white rounded border border-zinc-700 focus:border-amber-500 outline-none"
            />

          </div>

          {/* TIPO */}
          <div>

            <label className="text-xs text-zinc-400 block mb-1">
              Tipo de Obra
            </label>

            <select
              value={form.tipo}

              onChange={(e) =>
                setForm({
                  ...form,
                  tipo: e.target.value,
                })
              }

              className="w-full p-2 bg-zinc-900 text-white rounded border border-zinc-700 focus:border-amber-500 outline-none"
            >

              <option value="vivienda_nueva">
                Vivienda nueva
              </option>

              <option value="mejoramiento">
                Mejoramiento
              </option>

            </select>

          </div>

          {/* ESTADO */}
          <div>

            <label className="text-xs text-zinc-400 block mb-1">
              Estado
            </label>

            <select
              value={form.estado}

              onChange={(e) =>
                setForm({
                  ...form,
                  estado: e.target.value,
                })
              }

              className="w-full p-2 bg-zinc-900 text-white rounded border border-zinc-700 focus:border-amber-500 outline-none"
            >

              <option value="planificacion">
                Planificación
              </option>

              <option value="en_ejecucion">
                Ejecución
              </option>

              <option value="pausado">
                Pausa
              </option>

              <option value="finalizado">
                Finalización
              </option>

            </select>

          </div>

          {/* DIRECCION */}
          <div>

            <label className="text-xs text-zinc-400 block mb-1">
              Dirección
            </label>

            <input
              placeholder="Dirección"

              value={form.direccion}

              onChange={(e) =>
                setForm({
                  ...form,
                  direccion:
                    e.target.value,
                })
              }

              className="w-full p-2 bg-zinc-900 text-white rounded border border-zinc-700"
            />

          </div>

          {/* SUPERFICIE */}
          <div>

            <label className="text-xs text-zinc-400 block mb-1">
              Superficie (m²)
            </label>

            <input
              type="number"

              placeholder="Superficie"

              value={form.superficie}

              onChange={(e) =>
                setForm({
                  ...form,
                  superficie:
                    e.target.value,
                })
              }

              className="w-full p-2 bg-zinc-900 text-white rounded border border-zinc-700"
            />

          </div>

          {/* PRESUPUESTO */}
          <div>

            <label className="text-xs text-zinc-400 block mb-1">
              Presupuesto
            </label>

            <input
              type="number"

              placeholder="Presupuesto"

              value={form.presupuesto}

              onChange={(e) =>
                setForm({
                  ...form,
                  presupuesto:
                    e.target.value,
                })
              }

              className="w-full p-2 bg-zinc-900 text-white rounded border border-zinc-700"
            />

          </div>

          {/* FECHAS */}
          <div>

            <label className="text-xs text-zinc-400 block mb-1">
              Fecha Inicio
            </label>

            <input
              type="date"

              value={form.fechaInicio}

              onChange={(e) =>
                setForm({
                  ...form,
                  fechaInicio:
                    e.target.value,
                })
              }

              className="w-full p-2 bg-zinc-900 text-white rounded border border-zinc-700"
            />

          </div>

          <div>

            <label className="text-xs text-zinc-400 block mb-1">
              Fecha Fin Estimada
            </label>

            <input
              type="date"

              value={form.fechaFinEstimado}

              onChange={(e) =>
                setForm({
                  ...form,
                  fechaFinEstimado:
                    e.target.value,
                })
              }

              className="w-full p-2 bg-zinc-900 text-white rounded border border-zinc-700"
            />

          </div>

          {/* RUBROS */}
          <div className="space-y-2">

            <p className="text-xs text-zinc-400">
              Rubros
            </p>

            {rubrosDisponibles.map((r) => {

              const selected =
                form.rubrosSeleccionados.includes(
                  r.id
                );

              return (
                <label
                  key={r.id}
                  className="flex gap-2 text-sm text-white"
                >

                  <input
                    type="checkbox"

                    checked={selected}

                    onChange={() =>
                      toggleRubro(r.id)
                    }
                  />

                  {r.nombre}

                </label>
              );
            })}
          </div>

{/* MATERIALES */}
<div className="space-y-4">

  <div className="flex items-center justify-between">
    <p className="text-sm font-semibold text-zinc-300">
      Materiales y Stock
    </p>

    <span className="text-xs text-zinc-500">
      {Object.keys(form.materialesSeleccionados || {})
        .filter((k) => form.materialesSeleccionados[k])
        .length} seleccionados
    </span>
  </div>

  <div className="grid md:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">

    {MATERIALES.map((mat) => {

      const checked =
        !!form.materialesSeleccionados?.[mat.id];

      return (
        <div
          key={mat.id}
          className={`rounded-xl border transition-all duration-200 p-4 ${
            checked
              ? "border-amber-500 bg-amber-500/10"
              : "border-zinc-800 bg-zinc-900"
          }`}
        >

          <label className="flex items-start gap-3 cursor-pointer">

            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => {

                const enabled =
                  e.target.checked;

                setForm((prev) => {

                  const next = {
                    ...prev,

                    materialesSeleccionados: {
                      ...prev.materialesSeleccionados,
                      [mat.id]: enabled,
                    },

                    stock: {
                      ...prev.stock,
                    },
                  };

                  if (!enabled) {
                    delete next.stock[mat.id];
                  }

                  return next;
                });
              }}

              className="mt-1 accent-amber-500"
            />

            <div className="flex-1">

              <div className="flex items-center justify-between">

                <span className="font-medium text-white">
                  {mat.nombre}
                </span>

                <span className="text-[11px] px-2 py-1 rounded bg-zinc-800 text-zinc-400">
                  {mat.unidad}
                </span>

              </div>

              {checked && (

                <div className="grid grid-cols-2 gap-2 mt-4">

                  <div>
                    <label className="text-[11px] text-zinc-500 mb-1 block">
                      Stock Inicial
                    </label>

                    <input
                      type="number"

                      placeholder="0"

                      value={
                        form.stock?.[mat.id]?.stock || ""
                      }

                      onChange={(e) => {

                        const value =
                          Number(e.target.value);

                        setForm((prev) => ({
                          ...prev,

                          stock: {
                            ...prev.stock,

                            [mat.id]: {
                              ...prev.stock?.[mat.id],

                              stock: value,
                            },
                          },
                        }));
                      }}

                      className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-700 text-white focus:border-amber-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-zinc-500 mb-1 block">
                      Stock Mínimo
                    </label>

                    <input
                      type="number"

                      placeholder="0"

                      value={
                        form.stock?.[mat.id]?.stockMin || ""
                      }

                      onChange={(e) => {

                        const value =
                          Number(e.target.value);

                        setForm((prev) => ({
                          ...prev,

                          stock: {
                            ...prev.stock,

                            [mat.id]: {
                              ...prev.stock?.[mat.id],

                              stockMin: value,
                            },
                          },
                        }));
                      }}

                      className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-700 text-white focus:border-amber-500 outline-none"
                    />
                  </div>

                </div>
              )}

            </div>

          </label>

        </div>
      );
    })}

  </div>
</div>
          {/* SAVE */}
          <button
            onClick={save}
            className="w-full bg-amber-500 text-black font-bold py-2 mt-2 rounded hover:bg-amber-400 transition-colors"
          >
            Guardar
          </button>

        </div>
      </Modal>
    </div>
  );
};

export default Proyectos;
