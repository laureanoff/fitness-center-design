"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Header, Screen } from "@/components/ui/Screen";
import { useApp } from "@/lib/store";

export default function MiRutina() {
  const { state } = useApp();
  const rutina = state.rutinas.alex;
  const hechos = state.entrenamientosCompletados.length;
  return (
    <Screen
      nav={{ rol: "alumno", activo: "/alumno/rutina" }}
      header={<Header eyebrow="Fitness Center · Alumno" titulo="Mi rutina" />}
    >
      <div className="flex items-center justify-between">
        <span className="flex h-[34px] w-[88px] items-center rounded-[17px] bg-navy px-[14px] text-[12px] font-semibold text-white">Mi plan</span>
        <Link href="/biblioteca" className="glass flex h-[34px] w-[126px] items-center rounded-[17px] px-[13px] text-[11px] font-semibold text-muted">
          Biblioteca · 108
        </Link>
        <Link href="/alumno/rutina-inteligente" className="flex h-[34px] w-[112px] items-center justify-center rounded-[17px] border border-glass-line bg-[rgba(249,232,240,0.8)] text-[11px] font-semibold text-magenta-dark">
          Crear con IA
        </Link>
      </div>

      {rutina ? (
        <>
          <section className="glass-blue relative mt-[19px] h-[164px] rounded-[24px] px-[17px]">
            <p className="pt-[17px] text-[10px] font-bold uppercase leading-[1.3] text-navy">Plan personal · Semana {rutina.semana}</p>
            <p className="mt-[15px] text-[23px] font-bold leading-[1.3] text-navy">Construye tu fuerza</p>
            <p className="mt-[8px] text-[12px] leading-[1.3] text-navy">
              {rutina.diasPorSemana} días por semana · Nivel {rutina.nivel}
            </p>
            <div className="absolute left-[17px] right-[17px] top-[118px] h-[5px] rounded-[3px] bg-track">
              <div className="h-full rounded-[3px] bg-navy transition-all" style={{ width: `${Math.min(100, (hechos / rutina.diasPorSemana) * 100)}%` }} />
            </div>
            <p className="absolute left-[17px] top-[135px] text-[10px] font-medium leading-[1.3] text-navy">
              {hechos} de {rutina.diasPorSemana} sesiones esta semana
            </p>
          </section>

          <h2 className="mt-6 text-[20px] font-bold leading-[1.3] text-navy">Hoy · {rutina.nombre}</h2>
          <p className="mt-[6px] whitespace-pre text-[12px] leading-[1.3] text-muted">{`${rutina.duracion} min  /  ${rutina.items.length} ejercicios  /  ${rutina.grupo}`}</p>

          <ul className="mt-[18px] flex flex-col gap-1">
            {rutina.items.map((it, i) => {
              const cuerpo = (
                <>
                  <span className="absolute left-[11px] top-[13px] text-[12px] font-bold leading-[1.3] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="absolute left-11 top-[5px] text-[13px] font-semibold leading-[1.3] text-navy">{it.nombre}</span>
                  <span className="absolute left-11 top-6 text-[10px] leading-[1.3] text-muted">
                    {it.series} series × {it.reps} rep.
                  </span>
                  {it.kg !== null && <span className="absolute right-[43px] top-[15px] text-[11px] font-medium leading-[1.3] text-navy">{it.kg} kg</span>}
                </>
              );
              return (
                <li key={it.uid}>
                  {it.ejercicioId ? (
                    <Link href={`/biblioteca/ejercicio/${it.ejercicioId}`} className="glass relative block h-[45px] rounded-[18px]">
                      {cuerpo}
                    </Link>
                  ) : (
                    <div className="glass relative h-[45px] rounded-[18px]">{cuerpo}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-7">
            <Button tono="azul" flecha href="/alumno/entrenamiento">
              Empezar entrenamiento
            </Button>
          </div>
        </>
      ) : (
        <div className="glass mt-6 rounded-[24px] p-5 text-center">
          <p className="text-[16px] font-bold text-navy">Todavía no tienes rutina</p>
          <p className="mt-1 text-[12px] text-muted">Créala en un minuto con tus preferencias.</p>
          <div className="mt-4">
            <Button tono="magenta" flecha href="/alumno/rutina-inteligente">
              Crear con IA
            </Button>
          </div>
        </div>
      )}
    </Screen>
  );
}
