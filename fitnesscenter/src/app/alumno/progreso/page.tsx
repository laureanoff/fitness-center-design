"use client";

import { useState } from "react";
import { Chip } from "@/components/ui/Button";
import { Header, Screen } from "@/components/ui/Screen";
import { DIAS_SEMANA } from "@/lib/data";
import { useApp } from "@/lib/store";

export default function Progreso() {
  const { state } = useApp();
  const [vista, setVista] = useState<"semana" | "mes">("semana");
  const [actualizando, setActualizando] = useState(false);

  const minutos = DIAS_SEMANA.map((d) => state.minutosPorDia[d.dia] ?? 0);
  const totalSemana = minutos.reduce((a, b) => a + b, 0);
  // Mes: semanas anteriores ilustrativas + la semana en curso.
  const semanas = [
    { etiqueta: "S1", valor: 120 },
    { etiqueta: "S2", valor: 150 },
    { etiqueta: "S3", valor: 135 },
    { etiqueta: "S4", valor: totalSemana },
  ];
  const datos = vista === "semana" ? DIAS_SEMANA.map((d, i) => ({ etiqueta: d.letra, valor: minutos[i] })) : semanas;
  const total = datos.reduce((a, d) => a + d.valor, 0);
  const max = Math.max(60, ...datos.map((d) => d.valor));
  const horas = (total / 60).toFixed(1).replace(".", ",");
  const entrenos = vista === "semana" ? state.entrenamientosCompletados.length : state.entrenamientosCompletados.length + 9;

  return (
    <Screen
      nav={{ rol: "alumno", activo: "/alumno/progreso" }}
      header={
        <Header
          eyebrow="Fitness Center · Alumno"
          titulo="Mi progreso"
          actualizar
          onActualizar={() => {
            setActualizando(true);
            setTimeout(() => setActualizando(false), 900);
          }}
        />
      }
    >
      <div className={actualizando ? "animate-pulse" : ""}>
        <div className="flex gap-2">
          <Chip activo={vista === "semana"} onClick={() => setVista("semana")} ancho={126}>
            Esta semana
          </Chip>
          <Chip activo={vista === "mes"} onClick={() => setVista("mes")} ancho={103}>
            Este mes
          </Chip>
        </div>

        <section className="bg-hero mt-[19px] h-[96px] rounded-[24px] px-[17px] py-4">
          <p className="text-[9px] font-bold uppercase leading-[1.3] text-[#f9e8f0]">Vas por buen camino</p>
          <p className="mt-[6px] text-[22px] font-bold leading-[1.3] text-white">Tu esfuerzo suma.</p>
          <p className="text-[11px] leading-[1.3] text-[#dae4f6]">Llevas 3 semanas entrenando sin parar.</p>
        </section>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="glass relative h-[88px] rounded-[24px] px-[14px] pt-[12px]">
            <p className="text-[11px] leading-[1.3] text-muted">Entrenamientos</p>
            <p className="mt-[3px] text-[32px] font-bold leading-[1.2] text-navy">{entrenos}</p>
            <p className="absolute bottom-[14px] right-[14px] text-[10px] leading-[1.3] text-muted">+1 esta semana</p>
          </div>
          <div className="glass relative h-[88px] rounded-[24px] px-[14px] pt-[12px]">
            <p className="text-[11px] leading-[1.3] text-muted">Tiempo activo</p>
            <p className="mt-[3px] text-[32px] font-bold leading-[1.2] text-navy">{horas}</p>
            <p className="absolute bottom-[14px] right-[14px] text-[9px] leading-[1.3] text-muted">horas {vista === "semana" ? "esta semana" : "este mes"}</p>
          </div>
        </div>

        <section className="glass relative mt-4 h-[207px] rounded-[24px] px-[16px] pt-[16px]">
          <div className="flex items-start justify-between">
            <p className="text-[18px] font-bold leading-[1.3] text-navy">Tu actividad</p>
            <p className="pr-1 text-[11px] font-bold leading-[1.3] text-navy">{total} min</p>
          </div>
          <p className="text-[10px] leading-[1.3] text-muted">{vista === "semana" ? "Minutos por día" : "Minutos por semana"}</p>

          <div className="absolute inset-x-[16px] top-[66px] h-[110px]">
            {[60, 30, 0].map((v, i) => (
              <div key={v} className="absolute left-0 right-0 flex items-center" style={{ top: i * 36 }}>
                <span className="w-[20px] text-[9px] leading-none text-muted">{v}</span>
                <span className="h-px flex-1 bg-line" />
              </div>
            ))}
            <div className="absolute bottom-[38px] left-[30px] right-[10px] flex h-[72px] items-end justify-between">
              {datos.map((d, i) => (
                <div key={i} className="flex w-[18px] flex-col items-center justify-end" style={{ height: 72 }}>
                  <div
                    className={`w-[18px] rounded-[6px] transition-all ${d.valor > 0 ? "bg-brand" : "bg-line"}`}
                    style={{ height: d.valor > 0 ? Math.max(8, (d.valor / max) * 72) : 2 }}
                  />
                </div>
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 flex h-[38px] items-start justify-between pl-[30px] pr-[10px] pt-[8px] text-[11px] leading-[1.3] text-muted">
              {datos.map((d, i) => (
                <span key={i} className="w-[18px] text-center">
                  {d.etiqueta}
                </span>
              ))}
            </div>
          </div>
          <p className="absolute bottom-[10px] left-[16px] text-[9px] leading-[1.3] text-muted">{vista === "semana" ? "24–30 JUN" : "JUNIO 2024"}</p>
        </section>

        <h2 className="mt-[22px] text-[20px] font-bold leading-[1.3] text-navy">Tus mejores marcas</h2>
        <section className="glass-pink mt-[14px] h-[88px] rounded-[24px] px-[16px] pt-[12px]">
          <p className="text-[9px] font-bold uppercase leading-[1.3] text-navy">Press de banca</p>
          <div className="mt-[2px] flex items-baseline justify-between pr-[10px]">
            <p className="text-[32px] font-bold leading-[1.2] text-navy">30 kg</p>
            <p className="mr-[36px] text-[11px] font-semibold leading-[1.3] text-navy">+5 kg desde mayo</p>
          </div>
        </section>
      </div>
    </Screen>
  );
}
