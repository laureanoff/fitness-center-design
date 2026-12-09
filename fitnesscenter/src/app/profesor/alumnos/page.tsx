"use client";

import Link from "next/link";
import { useState } from "react";
import { Chip, Insignia } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Header, Screen } from "@/components/ui/Screen";
import { useApp, useAlumnos } from "@/lib/store";

type Filtro = "todos" | "sin" | "pendiente";

export default function Alumnos() {
  const { state, agregarAlumno } = useApp();
  const alumnos = useAlumnos();
  const [q, setQ] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [az, setAz] = useState(true);
  const [nuevo, setNuevo] = useState<string | null>(null);

  const pendiente = (id: string) => state.cuotas.some((c) => c.alumnoId === id && c.periodo === "Junio 2024" && c.estado !== "pagada");
  const sinRutina = (id: string) => !state.rutinas[id] && id !== "alex" && !(alumnos.find((a) => a.id === id)?.tieneRutina);
  const lista = alumnos
    .filter((a) => a.nombre.toLowerCase().includes(q.toLowerCase()))
    .filter((a) => (filtro === "sin" ? sinRutina(a.id) : filtro === "pendiente" ? pendiente(a.id) : true))
    .sort((a, b) => (az ? a.nombre.localeCompare(b.nombre) : b.nombre.localeCompare(a.nombre)));

  return (
    <Screen etiqueta="Profesor / Admin" nav={{ rol: "profesor", activo: "/profesor/alumnos" }} header={<Header rol="profesor" eyebrow="Gestión de socios" titulo="Alumnos" />}>
      <label className="glass flex h-[45px] items-center gap-3 rounded-[22px] px-4 text-muted">
        <Icon name="search" size={20} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nombre o documento" className="w-full bg-transparent text-[13px] text-navy outline-none" />
      </label>

      <div className="mt-3 flex gap-2">
        <Chip activo={filtro === "todos"} tono="azul" onClick={() => setFiltro("todos")} className="!h-[26px] !px-3 !text-[10px]">
          Todos · {120 + state.alumnosExtra.length}
        </Chip>
        <button type="button" onClick={() => setFiltro(filtro === "sin" ? "todos" : "sin")} className={`h-[26px] rounded-full px-3 text-[10px] font-semibold ${filtro === "sin" ? "bg-brand text-white" : "bg-tint-blue text-brand"}`}>
          Sin rutina · {5 + alumnos.filter((a) => sinRutina(a.id)).length}
        </button>
        <button type="button" onClick={() => setFiltro(filtro === "pendiente" ? "todos" : "pendiente")} className={`h-[26px] flex-1 rounded-full px-3 text-[10px] font-semibold ${filtro === "pendiente" ? "bg-magenta text-white" : "bg-tint-pink text-magenta"}`}>
          Cuota pendiente
        </button>
      </div>

      <div className="mt-[22px] flex items-baseline justify-between">
        <h2 className="text-[20px] font-bold leading-[1.3] text-navy">Tus alumnos</h2>
        <button type="button" onClick={() => setAz((x) => !x)} className="pr-1 text-[11px] font-semibold text-brand">
          Ordenar {az ? "A–Z" : "Z–A"}
        </button>
      </div>

      <ul className="mt-3 flex flex-col gap-2">
        {lista.map((a) => {
          const pend = pendiente(a.id);
          return (
            <li key={a.id}>
              <Link href={`/profesor/alumnos/${a.id}`} className="glass relative block h-[55px] rounded-[18px] px-[14px] pt-[9px]">
                <p className="text-[15px] font-bold leading-[1.3] text-navy">{a.nombre}</p>
                <p className="text-[10px] leading-[1.3] text-muted">
                  {a.foco} · {sinRutina(a.id) ? "Sin rutina asignada" : `${a.asistenciasSemana} ${a.asistenciasSemana === 1 ? "asistencia" : "asistencias"} esta semana`}
                </p>
                <Insignia tono={pend ? "rosa" : "azul"} className="absolute right-[14px] top-[10px] !h-[26px] w-[66px] !px-0 text-[10px] font-bold">
                  {pend ? "Pendiente" : "Al día"}
                </Insignia>
              </Link>
            </li>
          );
        })}
        {lista.length === 0 && <li className="glass rounded-[18px] p-4 text-center text-[12px] text-muted">No se encontraron alumnos.</li>}
      </ul>

      {nuevo === null ? (
        <button type="button" onClick={() => setNuevo("")} className="relative mt-6 flex h-12 w-full items-center rounded-[18px] bg-brand pl-4 text-[14px] font-semibold text-white">
          Agregar alumno
          <Icon name="arrowRight" size={20} className="absolute right-4" strokeWidth={2} />
        </button>
      ) : (
        <div className="glass mt-6 rounded-[24px] p-3">
          <input autoFocus value={nuevo} onChange={(e) => setNuevo(e.target.value)} placeholder="Nombre y apellido" className="glass-gray h-[42px] w-full rounded-[14px] px-3 text-[13px] outline-none" />
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={() => setNuevo(null)} className="glass h-10 flex-1 rounded-[14px] text-[12px] font-semibold text-muted">
              Cancelar
            </button>
            <button
              type="button"
              disabled={nuevo.trim().length < 3}
              onClick={() => {
                agregarAlumno(nuevo.trim());
                setNuevo(null);
              }}
              className="h-10 flex-1 rounded-[14px] bg-brand text-[12px] font-semibold text-white disabled:opacity-40"
            >
              Guardar
            </button>
          </div>
        </div>
      )}
    </Screen>
  );
}
