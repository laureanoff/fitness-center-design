"use client";

import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Header, Screen } from "@/components/ui/Screen";
import { useApp } from "@/lib/store";

export default function Panel() {
  const { state } = useApp();
  const nombre = state.sesion?.nombre.split(" ")[0] ?? "Diego";
  const pendientes = 5 + state.cuotas.filter((c) => c.estado !== "pagada").length;
  const hoy = state.asistencias["2024-06-26"] ?? {};
  const presentes = 20 + Object.values(hoy).filter((v) => v === "presente").length;

  const acceso = (href: string, icono: IconName, titulo: string, detalle: string) => (
    <Link href={href} className="glass relative flex h-[56px] items-center rounded-[18px] px-3">
      <span className="glass-blue flex size-9 items-center justify-center rounded-[12px] text-brand">
        <Icon name={icono} size={20} />
      </span>
      <span className="ml-3 block">
        <span className="block text-[14px] font-semibold leading-[1.3] text-navy">{titulo}</span>
        <span className="block text-[11px] leading-[1.3] text-muted">{detalle}</span>
      </span>
      <Icon name="chevronRight" size={16} className="absolute right-4 text-navy" strokeWidth={2.2} />
    </Link>
  );

  return (
    <Screen
      etiqueta="Profesor / Admin"
      nav={{ rol: "profesor", activo: "/profesor" }}
      header={
        <Header
          rol="profesor"
          eyebrow="Fitness Center"
          titulo={`Hola, ${nombre}.`}
          subtitulo={<Link href="/profesor/invitar" className="absolute left-6 top-[88px] text-[11px] font-semibold leading-[1.3] text-brand">Equipo · solo admin</Link>}
        />
      }
    >
      <section className="bg-hero relative h-[121px] rounded-[28px] px-4 pt-[17px]">
        <p className="text-[10px] font-bold uppercase leading-[1.3] text-[#f9e8f0]">Miércoles 26 · Junio 2024</p>
        <p className="mt-[8px] text-[24px] font-bold leading-[1.3] text-white">Un club en movimiento</p>
        <p className="mt-[8px] text-[12px] leading-[1.3] text-[#dae4f6]">Tu equipo, acompañado en cada paso.</p>
      </section>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="glass h-[86px] rounded-[24px] px-4 pt-[14px]">
          <p className="text-[34px] font-bold leading-[1.2] text-brand">120</p>
          <p className="text-[12px] leading-[1.3] text-muted">Alumnos activos</p>
        </div>
        <div className="glass-blue h-[86px] rounded-[24px] px-4 pt-[14px]">
          <p className="text-[34px] font-bold leading-[1.2] text-brand">{presentes}</p>
          <p className="text-[12px] leading-[1.3] text-muted">Presentes hoy</p>
        </div>
      </div>

      <Link href="/profesor/cuotas" className="glass-pink relative mt-3 block h-[56px] rounded-[18px] px-4 pt-[9px]">
        <p className="text-[15px] font-bold leading-[1.3] text-navy">{pendientes} cuotas pendientes</p>
        <p className="text-[11px] leading-[1.3] text-muted">Revisar vencimientos de junio</p>
        <Icon name="chevronRight" size={18} className="absolute right-4 top-[19px] text-magenta" strokeWidth={2.4} />
      </Link>

      <h2 className="mt-[22px] text-[20px] font-bold leading-[1.3] text-navy">Accesos rápidos</h2>
      <div className="mt-3 flex flex-col gap-[10px]">
        {acceso("/profesor/asistencias", "clases", "Tomar asistencia", "Registrar ingresos de hoy")}
        {acceso("/profesor/rutina-inteligente", "plus", "Rutina inteligente", "Crear con IA · Biblioteca de 108 ejercicios")}
      </div>

      <h2 className="mt-[22px] text-[20px] font-bold leading-[1.3] text-navy">Seguimiento pendiente</h2>
      <Link href="/profesor/alumnos/alex" className="glass relative mt-3 block h-[77px] rounded-[24px] px-4 pt-[14px]">
        <p className="text-[15px] font-semibold leading-[1.3] text-navy">Alex García</p>
        <p className="mt-[5px] text-[12px] leading-[1.3] text-muted">Revisar cargas · Tren superior</p>
        <span className="absolute right-4 top-[24px] flex h-[26px] w-[50px] items-center justify-center rounded-full bg-tint-pink text-[11px] font-semibold text-magenta">Hoy</span>
      </Link>
    </Screen>
  );
}
