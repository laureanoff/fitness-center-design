"use client";

import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ActionBar, Header, Screen } from "@/components/ui/Screen";
import { importe } from "@/lib/data";
import { useAlumnos, useApp } from "@/lib/store";

export default function RevisarPago() {
  const { id } = useParams<{ id: string }>();
  const { state, resolverComprobante } = useApp();
  const router = useRouter();
  const alumnos = useAlumnos();
  const cuota = state.cuotas.find((c) => c.id === id);
  if (!cuota) notFound();
  const alumno = alumnos.find((a) => a.id === cuota.alumnoId);
  const pendiente = cuota.estado === "en_revision";

  return (
    <Screen
      etiqueta="Profesor / Admin"
      header={<Header atras="/profesor/cuotas" eyebrow="Cuotas y comprobantes" titulo="Revisar pago" />}
      footer={
        <ActionBar>
          {pendiente ? (
            <>
              <Link href={`/profesor/cuotas/${cuota.id}/rechazar`} className="flex h-12 w-[104px] items-center justify-center rounded-[18px] bg-magenta text-[13px] font-semibold text-white">
                Rechazar
              </Link>
              <Button
                alto={48}
                className="flex-1"
                onClick={() => {
                  resolverComprobante(cuota.id, true);
                  router.push(`/profesor/cuotas/${cuota.id}/registrado`);
                }}
              >
                Aceptar y registrar
              </Button>
            </>
          ) : (
            <Button href="/profesor/cuotas" alto={48}>
              Volver a cuotas
            </Button>
          )}
        </ActionBar>
      }
    >
      <section className="glass relative rounded-[24px] px-4 pb-4 pt-[14px]">
        <p className={`text-[10px] font-bold uppercase leading-[1.3] ${pendiente ? "text-magenta" : "text-brand"}`}>
          {pendiente ? "Pendiente de aprobación" : cuota.estado === "pagada" ? "Pago registrado" : "Comprobante rechazado"}
        </p>
        <p className="mt-1 text-[24px] font-bold leading-[1.3] text-navy">{alumno?.nombre}</p>
        <p className="text-[11px] leading-[1.3] text-muted">
          N.º {alumno?.numero} · Cuota {cuota.periodo.toLowerCase()}
        </p>
        <div className="mt-2 flex items-end justify-between">
          <p className="text-[30px] font-bold leading-[1.2] text-navy">{importe(cuota.importe)}</p>
          <p className="pb-1 text-[13px] text-navy">{cuota.medio}</p>
        </div>
      </section>

      {cuota.comprobante && (
        <section className="glass mt-3 rounded-[24px] px-4 pb-3 pt-[14px]">
          <div className="flex items-center gap-3">
            <span className="glass-blue flex size-[34px] items-center justify-center rounded-[12px] text-brand">
              <Icon name="file" size={20} />
            </span>
            <div>
              <p className="text-[14px] font-bold leading-[1.3] text-navy">{cuota.comprobante.nombre}</p>
              <p className="text-[10px] text-muted">{cuota.comprobante.detalle}</p>
            </div>
          </div>
          <div className="mt-3 flex justify-between text-[11px] font-semibold text-brand">
            <span className="inline-flex items-center gap-1">
              Abrir documento <Icon name="external" size={12} />
            </span>
            <span>Descargar</span>
          </div>
        </section>
      )}

      <section className="glass mt-3 rounded-[24px] px-4 py-3">
        {[
          ["Fecha del pago", cuota.fechaPago ?? "—"],
          ["Recibido", cuota.recibidoEn ?? "—"],
          ["Período", cuota.periodo],
          ["Nota del alumno", cuota.nota ?? "Sin nota"],
        ].map(([k, v]) => (
          <div key={k} className="flex items-baseline gap-4 py-[7px] text-[11px]">
            <span className="w-[100px] shrink-0 text-muted">{k}</span>
            <span className={k === "Nota del alumno" ? "text-[10px] font-medium text-navy" : "text-[12px] font-semibold text-navy"}>{v}</span>
          </div>
        ))}
      </section>

      <h2 className="mt-5 text-[18px] font-bold leading-[1.3] text-navy">Antes de aceptar</h2>
      <p className="mt-2 text-[12px] leading-[1.5] text-muted">
        Comprueba el importe, la fecha y el destinatario contra el movimiento recibido. El archivo por sí solo no confirma que el dinero haya ingresado.
      </p>
      <p className="glass-blue mb-2 mt-4 flex items-center gap-3 rounded-[18px] px-[14px] py-[12px] text-[12px] text-navy">
        <Icon name="clock" size={20} className="text-brand" />
        {cuota.estado === "pagada" ? "Cobro registrado." : "Todavía no se ha registrado ningún cobro."}
      </p>
    </Screen>
  );
}
