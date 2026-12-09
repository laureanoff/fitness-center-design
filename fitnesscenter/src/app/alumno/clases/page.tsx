"use client";

import { useState } from "react";
import { Chip } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Header, Screen } from "@/components/ui/Screen";
import { DIAS_SEMANA, HOY, NOMBRE_DIA } from "@/lib/data";
import { useApp } from "@/lib/store";

const FILTROS = [
  { id: "Todas", ancho: 70 },
  { id: "Fuerza", ancho: 80 },
  { id: "Cardio", ancho: 80 },
  { id: "Mindful", ancho: 88 },
] as const;

export default function Clases() {
  const { state, alternarReserva } = useApp();
  const [dia, setDia] = useState(HOY);
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]["id"]>("Todas");

  const lista = state.clases
    .filter((c) => c.dia === dia && (filtro === "Todas" || c.categoria === filtro))
    .sort((a, b) => a.hora.localeCompare(b.hora));

  const mover = (d: number) => setDia((x) => Math.min(30, Math.max(24, x + d)));

  return (
    <Screen nav={{ rol: "alumno", activo: "/alumno/clases" }} header={<Header eyebrow="Fitness Center · Alumno" titulo="Clases" />}>
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase leading-[1.3] text-muted">Junio 2024</p>
        <div className="flex items-center gap-4 text-navy">
          <button type="button" aria-label="Día anterior" onClick={() => mover(-1)} disabled={dia === 24} className="disabled:opacity-30">
            <Icon name="chevronLeft" size={14} strokeWidth={2.5} />
          </button>
          <button type="button" aria-label="Día siguiente" onClick={() => mover(1)} disabled={dia === 30} className="disabled:opacity-30">
            <Icon name="chevronRight" size={14} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="mt-[17px] flex justify-between">
        {DIAS_SEMANA.map(({ letra, dia: d }) => {
          const on = d === dia;
          return (
            <button
              key={d}
              type="button"
              onClick={() => setDia(d)}
              aria-pressed={on}
              className={`flex h-[63px] w-[42px] flex-col items-center rounded-[18px] border border-glass-line pt-[9px] shadow-glass ${on ? "bg-navy text-white" : "bg-glass text-navy"}`}
            >
              <span className={`text-[11px] font-medium leading-[1.3] ${on ? "text-white" : "text-muted"}`}>{letra}</span>
              <span className="mt-[8px] text-[17px] font-bold leading-[1.3]">{d}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-[17px] flex gap-2">
        {FILTROS.map((f) => (
          <Chip key={f.id} activo={filtro === f.id} ancho={f.ancho} onClick={() => setFiltro(f.id)} className="!px-0">
            {f.id}
          </Chip>
        ))}
      </div>

      <h2 className="mt-[23px] text-[22px] font-bold leading-[1.2] text-navy">
        {NOMBRE_DIA[dia]} {dia}
      </h2>
      <p className="mt-[3px] text-[12px] leading-[1.3] text-muted">
        {lista.length} {lista.length === 1 ? "clase disponible" : "clases disponibles"}
      </p>

      <ul className="mt-4 flex flex-col gap-3">
        {lista.map((c) => (
          <li key={c.id} className="glass relative h-[121px] overflow-hidden rounded-[24px]">
            <div className={`absolute inset-y-0 left-0 w-[76px] rounded-r-[24px] ${c.reservada ? "bg-tint-pink" : "bg-tint-blue"}`}>
              <p className="mt-[36px] text-center text-[18px] font-bold leading-[1.3] text-navy">{c.hora}</p>
              <p className="mt-[4px] text-center text-[9px] font-bold leading-[1.3] text-muted">{c.dia === HOY ? "HOY" : `${c.dia} JUN`}</p>
            </div>
            <p className="absolute left-[91px] top-[13px] text-[9px] font-bold uppercase leading-[1.3] text-muted">{c.etiqueta}</p>
            <p className="absolute left-[91px] top-[27px] text-[20px] font-bold leading-[1.3] text-navy">{c.nombre}</p>
            <p className="absolute left-[91px] top-[58px] text-[11px] leading-[1.3] text-muted">
              {c.duracion} min · {c.sala} · {c.profesor}
            </p>
            <p className="absolute left-[91px] top-[93px] text-[10px] font-medium leading-[1.3] text-navy">
              {c.reservada ? "Tu plaza está confirmada" : `${c.plazasLibres} plazas libres`}
            </p>
            <button
              type="button"
              onClick={() => alternarReserva(c.id)}
              disabled={!c.reservada && c.plazasLibres === 0}
              aria-label={c.reservada ? "Cancelar reserva" : "Reservar"}
              className={`absolute right-[13px] top-[82px] h-[27px] w-[92px] rounded-[9px] text-[11px] font-semibold ${
                c.reservada ? "bg-tint-pink text-magenta-dark" : "bg-navy text-white"
              } disabled:opacity-40`}
            >
              {c.reservada ? "Reservada" : c.plazasLibres === 0 ? "Completa" : "Reservar"}
            </button>
          </li>
        ))}
        {lista.length === 0 && <li className="glass rounded-[24px] p-5 text-center text-[12px] text-muted">No hay clases para este filtro.</li>}
      </ul>
    </Screen>
  );
}
