"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header, Screen } from "@/components/ui/Screen";
import { ALUMNOS, ALUMNO_ACTUAL, importe } from "@/lib/data";
import { useApp } from "@/lib/store";
import type { EstadoCuota } from "@/lib/types";

const ESTADO: Record<EstadoCuota, { texto: string; cls: string }> = {
  por_pagar: { texto: "Por pagar", cls: "text-magenta" },
  en_revision: { texto: "En revisión", cls: "text-brand" },
  rechazada: { texto: "Rechazada", cls: "text-magenta" },
  pagada: { texto: "Pagada", cls: "text-brand" },
};

export default function Perfil() {
  const { state, cerrarSesion } = useApp();
  const router = useRouter();
  const alumno = ALUMNOS.find((a) => a.id === ALUMNO_ACTUAL)!;
  const cuotas = state.cuotas.filter((c) => c.alumnoId === alumno.id);
  const proxima = cuotas.find((c) => c.estado !== "pagada") ?? cuotas[0];
  const pagos = cuotas.filter((c) => c.estado === "pagada").slice(0, 3);

  const accion = () => {
    if (proxima.estado === "en_revision") return router.push("/alumno/comprobante/estado");
    router.push("/alumno/comprobante");
  };
  const etiquetaAccion = proxima.estado === "en_revision" ? "Ver estado del pago" : proxima.estado === "rechazada" ? "Volver a enviar comprobante" : "Cargar comprobante";

  return (
    <Screen nav={{ rol: "alumno", activo: "/alumno/perfil" }} header={<Header eyebrow="Fitness Center · Alumno" titulo="Mi perfil" />}>
      <section className="relative h-[94px] rounded-[24px] bg-brand px-4 pt-[15px]">
        <p className="text-[10px] font-bold uppercase leading-[1.3] text-white/90">Alumno · N.º {alumno.numero}</p>
        <p className="mt-[1px] text-[26px] font-bold leading-[1.3] text-white">{state.sesion?.nombre ?? alumno.nombre}</p>
        <p className="mt-[5px] text-[11px] leading-[1.3] text-[#dae4f6]">
          {alumno.plan} · Miembro desde {alumno.desde}
        </p>
      </section>

      <section className="glass relative mt-4 h-[66px] rounded-[24px] px-[14px] pt-[10px]">
        <p className="text-[9px] font-bold uppercase leading-[1.3] text-muted">Mi profesor</p>
        <p className="mt-[3px] text-[16px] font-bold leading-[1.3] text-navy">{alumno.profesor}</p>
        <p className="text-[10px] leading-[1.3] text-muted">Fuerza y acondicionamiento</p>
        <Link href="/alumno/rutina" className="absolute right-[18px] top-[28px] text-[11px] font-semibold leading-[1.3] text-brand">
          Ver rutina →
        </Link>
      </section>

      <h2 className="mt-[19px] text-[20px] font-bold leading-[1.3] text-navy">Mi próxima cuota</h2>
      <section className="glass mt-3 rounded-[24px] px-[15px] pb-[13px] pt-[14px]">
        <div className="flex items-baseline justify-between">
          <p className="text-[17px] font-semibold leading-[1.3] text-navy">{proxima.periodo}</p>
          <p className={`pr-[3px] text-[11px] font-semibold leading-[1.3] ${ESTADO[proxima.estado].cls}`}>{ESTADO[proxima.estado].texto}</p>
        </div>
        <p className="mt-[2px] text-[30px] font-bold leading-[1.3] text-navy">{importe(proxima.importe)}</p>
        <p className="text-[11px] leading-[1.3] text-muted">
          {proxima.estado === "pagada" ? "Pago registrado. ¡Gracias!" : proxima.estado === "en_revision" ? "Comprobante enviado. Esperando revisión." : "Pago no efectivo: envía tu comprobante."}
        </p>
        {proxima.estado !== "pagada" && (
          <button type="button" onClick={accion} className="mt-[10px] h-[34px] w-full rounded-[13px] bg-brand text-[12px] font-semibold text-white">
            {etiquetaAccion}
          </button>
        )}
      </section>

      <h2 className="mt-[17px] text-[20px] font-bold leading-[1.3] text-navy">Últimos pagos</h2>
      <ul className="mt-3 flex flex-col gap-2">
        {pagos.map((p) => (
          <li key={p.id} className="glass flex h-[44px] items-center justify-between rounded-[18px] px-[13px]">
            <div>
              <p className="text-[13px] font-semibold leading-[1.2] text-navy">{p.periodo}</p>
              <p className="text-[9px] leading-[1.3] text-muted">
                {p.fechaTexto} · {p.medio}
              </p>
            </div>
            <p className="text-[14px] font-bold text-navy">{importe(p.importe)}</p>
          </li>
        ))}
      </ul>

      <p className="mt-[14px] text-[10px] leading-[1.3] text-muted">Efectivo: abona en recepción; el profesor lo registra.</p>
      <div className="mt-[10px] flex items-center justify-between pb-2">
        <p className="text-[10px] leading-[1.3] text-muted">Importes y datos ilustrativos.</p>
        <button
          type="button"
          onClick={() => {
            cerrarSesion();
            router.replace("/acceso");
          }}
          className="text-[11px] font-semibold leading-[1.3] text-brand"
        >
          Cerrar sesión
        </button>
      </div>
    </Screen>
  );
}
