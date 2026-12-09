"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { Header, Screen } from "@/components/ui/Screen";
import { DIAS_SEMANA, HOY, importe } from "@/lib/data";
import { useAlumnos, useApp } from "@/lib/store";

export default function Ficha() {
  const { id } = useParams<{ id: string }>();
  const { state } = useApp();
  const alumno = useAlumnos().find((a) => a.id === id);
  if (!alumno) notFound();
  const rutina = state.rutinas[alumno.id];
  const cuota = state.cuotas.find((c) => c.alumnoId === alumno.id && c.periodo === "Junio 2024");
  const esAlex = alumno.id === "alex";
  const hechos = esAlex ? state.entrenamientosCompletados : [];
  const minutos = esAlex ? Object.values(state.minutosPorDia).reduce((a, b) => a + b, 0) : 0;
  const fecha = state.asistencias["2024-06-26"]?.[alumno.id];

  return (
    <Screen
      etiqueta="Profesor / Admin"
      nav={{ rol: "profesor", activo: "/profesor/alumnos" }}
      header={<Header rol="profesor" atras={undefined} eyebrow="Ficha del alumno" titulo={alumno.nombre} />}
    >
      <div className="flex items-center gap-4 text-[11px] leading-[1.3]">
        <span className="rounded-full bg-tint-blue px-[10px] py-[3px] text-[10px] font-semibold text-brand">Socio activo</span>
        <span className="text-muted">
          N.º {alumno.numero} · Desde {alumno.desde}
        </span>
      </div>

      <section className="glass mt-3 rounded-[24px] px-4 pb-3 pt-[14px]">
        <p className="text-[18px] font-bold leading-[1.3] text-navy">Progreso · esta semana</p>
        <div className="mt-2 flex gap-12">
          <div>
            <p className="text-[32px] font-bold leading-[1.2] text-brand">{hechos.length || alumno.asistenciasSemana}</p>
            <p className="text-[11px] text-muted">asistencias</p>
          </div>
          <div>
            <p className="text-[32px] font-bold leading-[1.2] text-brand">{minutos || alumno.asistenciasSemana * 50}</p>
            <p className="text-[11px] text-muted">minutos activos</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-[11px] text-muted">
          <span>Mejor marca · Press de banca</span>
          <span className="text-[15px] font-bold text-brand">30 kg</span>
        </div>
      </section>

      <section className="glass mt-3 rounded-[24px] px-4 pb-3 pt-[14px]">
        <div className="flex items-baseline justify-between">
          <p className="text-[17px] font-bold leading-[1.3] text-navy">Asistencias</p>
          <p className="text-[10px] font-semibold text-muted">24–30 JUN</p>
        </div>
        <div className="mt-3 flex justify-between">
          {DIAS_SEMANA.map(({ letra, dia }) => {
            const asistio = hechos.includes(dia) || (dia === HOY && fecha === "presente");
            const hoy = dia === HOY && !asistio;
            return (
              <div key={dia} className={`flex h-[45px] w-[38px] flex-col items-center rounded-[12px] pt-[6px] ${asistio ? "bg-tint-blue text-brand" : "bg-tint-gray text-muted"}`}>
                <span className="text-[10px] font-semibold leading-[1.3]">{letra}</span>
                <span className="mt-[3px] text-[10px] leading-[1.3]">{asistio ? <Icon name="check" size={14} strokeWidth={2.6} /> : hoy ? "Hoy" : "—"}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="glass relative mt-3 rounded-[24px] px-4 pb-4 pt-[14px]">
        <p className="text-[17px] font-bold leading-[1.3] text-navy">Rutina personalizada</p>
        {rutina ? (
          <>
            <Link href={`/profesor/alumnos/${alumno.id}/rutina`} aria-label="Editar rutina" className="glass-blue absolute right-4 top-3 flex size-10 items-center justify-center rounded-[14px] text-brand">
              <Icon name="pencil" size={18} />
            </Link>
            <p className="mt-3 text-[24px] font-bold leading-[1.3] text-brand">{rutina.nombre}</p>
            <p className="text-[11px] leading-[1.3] text-muted">
              {rutina.items.length} ejercicios · {rutina.duracion} min · Semana {rutina.semana}
            </p>
            <p className="mt-3 text-[11px] font-medium text-navy">Asignada por {rutina.asignadaPor}</p>
          </>
        ) : (
          <>
            <p className="mt-2 text-[12px] text-muted">Este alumno todavía no tiene rutina asignada.</p>
            <Link href="/profesor/rutina-inteligente" className="mt-3 block rounded-[14px] bg-brand py-[10px] text-center text-[12px] font-semibold text-white">
              Crear rutina inteligente
            </Link>
          </>
        )}
      </section>

      {cuota && (
        <section className="glass relative mt-3 rounded-[24px] px-4 pb-4 pt-[14px]">
          <p className="text-[15px] font-bold leading-[1.3] text-navy">Cuota · {cuota.periodo}</p>
          <p className="mt-2 text-[24px] font-bold leading-[1.3] text-navy">{importe(cuota.importe)}</p>
          <span className={`absolute right-4 top-4 rounded-full px-5 py-[5px] text-[11px] font-semibold ${cuota.estado === "pagada" ? "bg-tint-blue text-brand" : "bg-tint-pink text-magenta"}`}>
            {cuota.estado === "pagada" ? "Pagada" : "Pendiente"}
          </span>
        </section>
      )}
      <p className="mt-2 text-[10px] text-muted">
        Importe ilustrativo{cuota?.fechaPago ? ` · Cobro registrado el ${cuota.fechaPago.slice(0, 5)}` : ""}
      </p>
      <p className="glass-blue mb-2 mt-3 rounded-[18px] px-[14px] py-[10px] text-[11px] font-medium text-brand">Próxima revisión de cargas: 1 de julio</p>
    </Screen>
  );
}
