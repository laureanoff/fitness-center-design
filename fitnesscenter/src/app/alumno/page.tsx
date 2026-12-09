"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Header, Screen } from "@/components/ui/Screen";
import { DIAS_SEMANA, HOY } from "@/lib/data";
import { useApp } from "@/lib/store";

export default function AlumnoInicio() {
  const { state } = useApp();
  const [actualizando, setActualizando] = useState(false);
  const nombre = state.sesion?.nombre.split(" ")[0] ?? "Alex";
  const hechos = state.entrenamientosCompletados.length;
  const proxima = state.clases
    .filter((c) => c.reservada && c.dia >= HOY)
    .sort((a, b) => a.dia - b.dia || a.hora.localeCompare(b.hora))[0];
  const rutina = state.rutinas.alex;

  return (
    <Screen
      nav={{ rol: "alumno", activo: "/alumno" }}
      header={
        <Header
          eyebrow="Fitness Center · Alumno"
          titulo={`Hola, ${nombre}.`}
          actualizar
          onActualizar={() => {
            setActualizando(true);
            setTimeout(() => setActualizando(false), 900);
          }}
        />
      }
    >
      <div className={actualizando ? "animate-pulse" : ""}>
        <section className="bg-hero relative h-[242px] overflow-hidden rounded-[28px]">
          <p className="absolute left-5 top-5 text-[10px] font-bold uppercase leading-[1.3] text-[#f9e8f0]">Miércoles, 26 de junio</p>
          <h2 className="absolute left-5 top-[43px] text-[33px] font-bold leading-[1.3] text-white">
            Un paso más
            <br />
            fuerte.
          </h2>
          <p className="absolute left-5 top-[139px] text-[12px] leading-[1.3] text-[#dae4f6]">Hoy toca {rutina ? rutina.nombre.toLowerCase() : "entrenar"}. Tú puedes.</p>
          <div className="absolute left-5 top-[179px] w-[302px]">
            <Button tono="magenta" flecha href="/alumno/rutina" alto={44}>
              Empezar mi rutina
            </Button>
          </div>
        </section>

        <h2 className="mt-[22px] text-[18px] font-bold leading-[1.3] text-navy">Tu semana, en marcha</h2>
        <p className="mt-[3px] text-[12px] leading-[1.3] text-muted">
          {hechos} de 4 entrenamientos completados
        </p>
        <div className="mt-[15px] flex justify-between">
          {DIAS_SEMANA.map(({ letra, dia }) => {
            const hecho = state.entrenamientosCompletados.includes(dia);
            const hoy = dia === HOY;
            return (
              <Link
                key={dia}
                href="/alumno/clases"
                className={`relative h-[62px] w-[42px] rounded-[18px] border border-glass-line shadow-glass ${hoy ? "bg-[rgba(30,45,70,0.66)] text-white" : hecho ? "bg-tint-pink" : "bg-glass"}`}
              >
                <span className={`absolute left-0 right-0 top-2 text-center text-[11px] font-medium leading-[1.3] ${hoy ? "text-white" : "text-muted"}`}>{letra}</span>
                {hecho && !hoy ? (
                  <Icon name="check" size={18} className="absolute left-[11px] top-[31px] text-navy" strokeWidth={2.2} />
                ) : (
                  <span className={`absolute left-0 right-0 top-[31px] text-center text-[13px] font-semibold leading-[1.3] ${hoy ? "text-white" : "text-navy"}`}>{dia}</span>
                )}
              </Link>
            );
          })}
        </div>

        <div className="mt-[27px] flex items-baseline justify-between">
          <h2 className="text-[18px] font-bold leading-[1.3] text-navy">Tu próxima clase</h2>
          <Link href="/alumno/clases" className="pr-[13px] text-[11px] font-semibold text-muted">
            Ver todas
          </Link>
        </div>
        {proxima ? (
          <Link href="/alumno/clases" className="glass relative mt-[15px] block h-[111px] overflow-hidden rounded-[24px]">
            <div className="glass-gray absolute left-[15px] top-[15px] h-[76px] w-[58px] rounded-[18px] text-center font-bold">
              <p className="mt-[9px] text-[9px] leading-[1.3] text-muted">{proxima.dia === HOY ? "HOY" : `${proxima.dia} JUN`}</p>
              <p className="mt-[9px] text-[16px] leading-[1.3] text-navy">{proxima.hora}</p>
            </div>
            <p className="absolute left-[89px] top-[18px] text-[17px] font-semibold leading-[1.3] text-navy">{proxima.nombre}</p>
            <p className="absolute left-[89px] top-[44px] text-[12px] leading-[1.3] text-muted">
              {proxima.duracion} min · {proxima.sala}
            </p>
            <p className="absolute left-[89px] top-[71px] text-[11px] font-semibold leading-[1.3] text-navy">Reserva confirmada</p>
            <Icon name="check" size={16} className="absolute right-[17px] top-[22px] text-navy" strokeWidth={2.2} />
          </Link>
        ) : (
          <Link href="/alumno/clases" className="glass mt-[15px] flex h-[111px] items-center justify-center rounded-[24px] text-[13px] font-semibold text-brand">
            Aún no tienes reservas · Reservar una clase
          </Link>
        )}

        <Link href="/alumno/entrenamiento" className="glass-blue relative mt-[21px] block h-12 rounded-[18px]">
          <Icon name="bolt" size={20} className="absolute left-[13px] top-3 text-navy" />
          <span className="absolute left-11 top-[15px] text-[12px] font-medium leading-[1.3] text-navy">Cronómetro y descansos →</span>
        </Link>
      </div>
    </Screen>
  );
}
