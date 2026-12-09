"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Header, Screen } from "@/components/ui/Screen";
import { Toast } from "@/components/Toast";
import { DIAS_SEMANA, HOY, NOMBRE_DIA } from "@/lib/data";
import { useAlumnos, useApp } from "@/lib/store";
import type { Asistencia } from "@/lib/types";

const clave = (d: number) => `2024-06-${d}`;
const INGRESO: Record<string, string> = { ana: "Ingreso: 08:12", camila: "Ingreso: 08:45", lucia: "Ingreso: 09:05", martin: "Ingreso: 09:20", alex: "Última visita: 25 jun", bruno: "Sin ingreso registrado" };

export default function Asistencias() {
  const { state, guardarAsistencias } = useApp();
  const alumnos = useAlumnos();
  const [dia, setDia] = useState(HOY);
  const [q, setQ] = useState("");
  const [draft, setDraft] = useState<Record<string, Asistencia>>(state.asistencias[clave(HOY)] ?? {});
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    setDraft(state.asistencias[clave(dia)] ?? {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dia]);

  const lista = alumnos.filter((a) => a.nombre.toLowerCase().includes(q.toLowerCase()));
  const presentes = 20 + Object.values(draft).filter((v) => v === "presente").length;
  const ausentes = 4 + Object.values(draft).filter((v) => v === "ausente").length;
  const marcar = (id: string, v: Asistencia) => setDraft((d) => ({ ...d, [id]: d[id] === v ? null : v }));

  return (
    <Screen
      etiqueta="Profesor / Admin"
      nav={{ rol: "profesor", activo: "/profesor/asistencias" }}
      header={<Header rol="profesor" eyebrow={`${NOMBRE_DIA[dia]}, ${dia} junio`} titulo="Asistencias" />}
    >
      <label className="glass relative flex h-[45px] items-center rounded-[22px] px-4">
        <select value={dia} onChange={(e) => setDia(Number(e.target.value))} className="w-full appearance-none bg-transparent text-[14px] font-semibold text-navy outline-none">
          {DIAS_SEMANA.map((d) => (
            <option key={d.dia} value={d.dia}>
              {NOMBRE_DIA[d.dia]} {d.dia} de junio
            </option>
          ))}
        </select>
        <Icon name="chevronDown" size={18} className="pointer-events-none absolute right-4 text-brand" strokeWidth={2.4} />
      </label>

      <section className="glass-blue mt-3 flex h-[80px] rounded-[24px] px-4 pt-[12px]">
        <div className="w-[168px]">
          <p className="text-[28px] font-bold leading-[1.2] text-brand">{presentes}</p>
          <p className="text-[11px] text-muted">Presentes hoy</p>
        </div>
        <div>
          <p className="text-[28px] font-bold leading-[1.2] text-navy">{ausentes}</p>
          <p className="text-[11px] text-muted">Ausentes</p>
        </div>
      </section>

      <label className="glass mt-3 flex h-[43px] items-center gap-3 rounded-[22px] px-4 text-muted">
        <Icon name="search" size={19} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar alumno" className="w-full bg-transparent text-[13px] text-navy outline-none" />
      </label>

      <div className="mt-[17px] flex items-baseline justify-between">
        <h2 className="text-[20px] font-bold leading-[1.3] text-navy">Registro de hoy</h2>
        <p className="text-[10px] text-muted">{lista.length} de {30 + state.alumnosExtra.length} alumnos</p>
      </div>

      <ul className="mt-3 flex flex-col gap-[6px]">
        {lista.map((a) => {
          const v = draft[a.id] ?? null;
          return (
            <li key={a.id} className="glass relative h-[43px] rounded-[16px] px-[11px]">
              <p className="pt-[6px] text-[12px] font-bold leading-[1.3] text-navy">{a.nombre}</p>
              <p className="text-[9px] leading-[1.3] text-muted">{INGRESO[a.id] ?? "Sin ingreso registrado"}</p>
              <div className="absolute right-[10px] top-[6px] flex gap-2">
                <button type="button" onClick={() => marcar(a.id, "presente")} className={`h-[30px] w-[76px] rounded-[10px] text-[11px] font-semibold ${v === "presente" ? "bg-brand text-white" : "bg-tint-gray text-muted"}`}>
                  Presente
                </button>
                <button type="button" onClick={() => marcar(a.id, "ausente")} className={`h-[30px] w-[76px] rounded-[10px] text-[11px] font-semibold ${v === "ausente" ? "bg-tint-pink text-magenta" : "bg-tint-gray text-muted"}`}>
                  Ausente
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-[10px] text-muted">Los cambios se guardan al confirmar.</p>
      <button
        type="button"
        onClick={() => {
          guardarAsistencias(clave(dia), draft);
          setAviso("Asistencias guardadas");
          setTimeout(() => setAviso(""), 2000);
        }}
        className="relative mb-2 mt-3 flex h-12 w-full items-center rounded-[18px] bg-brand pl-4 text-[14px] font-semibold text-white"
      >
        Guardar asistencias
        <Icon name="check" size={20} className="absolute right-4" strokeWidth={2.2} />
      </button>
      <Toast texto={aviso} />
    </Screen>
  );
}
