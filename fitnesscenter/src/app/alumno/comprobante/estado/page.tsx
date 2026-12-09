"use client";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ActionBar, Header, Screen } from "@/components/ui/Screen";
import { ALUMNO_ACTUAL, importe } from "@/lib/data";
import { useApp } from "@/lib/store";

export default function EstadoPago() {
  const { state } = useApp();
  const cuota = state.cuotas.find((c) => c.alumnoId === ALUMNO_ACTUAL && c.periodo === "Julio 2024")!;
  const estado = cuota.estado;

  const titulo = estado === "pagada" ? "Pago aprobado" : estado === "rechazada" ? "Comprobante rechazado" : "Estado del pago";
  const subtitulo =
    estado === "pagada"
      ? "Tu cuota de julio quedó registrada."
      : estado === "rechazada"
        ? "Diego Ruiz no pudo aprobar el comprobante."
        : "Esperando la revisión de Diego Ruiz.";
  const detalle =
    estado === "pagada"
      ? "El profesor aceptó tu comprobante y registró el cobro."
      : estado === "rechazada"
        ? "La cuota sigue por pagar. Puedes enviar un comprobante nuevo."
        : "Tu cuota todavía no figura como pagada.";
  const rotulo = estado === "pagada" ? "Aprobado" : estado === "rechazada" ? "Rechazado" : "Comprobante enviado";

  return (
    <Screen
      etiqueta="Alumno"
      header={<Header atras="/alumno/perfil" eyebrow="Cuotas y comprobantes" titulo={titulo} />}
      footer={
        <ActionBar>
          {estado === "rechazada" ? (
            <Button href="/alumno/comprobante" tono="magenta" flecha alto={48}>
              Volver a enviar
            </Button>
          ) : (
            <Button href="/alumno/perfil" alto={48}>
              Volver a mi cuota
            </Button>
          )}
        </ActionBar>
      }
    >
      <section className={`${estado === "rechazada" ? "glass-pink" : "glass-blue"} rounded-[24px] p-4`}>
        <div className="flex items-center gap-2">
          <span className={`flex size-6 items-center justify-center rounded-full text-white ${estado === "rechazada" ? "bg-magenta" : "bg-brand"}`}>
            <Icon name={estado === "en_revision" ? "clock" : estado === "pagada" ? "check" : "x"} size={14} strokeWidth={2.4} />
          </span>
          <p className="text-[20px] font-bold leading-[1.3] text-navy">{rotulo}</p>
        </div>
        <p className="mt-2 text-[12px] leading-[1.4] text-navy">{subtitulo}</p>
        <p className="text-[12px] leading-[1.4] text-muted">{detalle}</p>
        {estado === "rechazada" && cuota.motivoRechazo && (
          <p className="mt-3 rounded-[14px] bg-white/70 p-3 text-[12px] leading-[1.4] text-navy">
            <span className="font-bold text-magenta">Motivo: </span>
            {cuota.motivoRechazo}
          </p>
        )}
      </section>

      <section className="glass relative mt-3 rounded-[24px] p-4">
        <p className="text-[9px] font-bold uppercase leading-[1.3] text-brand">{cuota.periodo} · Alex García</p>
        <p className="mt-[3px] text-[32px] font-bold leading-[1.3] text-navy">{importe(cuota.importe)}</p>
        <p className="text-[12px] leading-[1.3] text-muted">
          {cuota.medio} · {cuota.fechaPago}
        </p>
        <p className="mt-1 text-[12px] font-semibold leading-[1.3] text-navy">
          Estado: {estado === "en_revision" ? "en revisión" : estado === "pagada" ? "pagada" : "rechazada"}
        </p>
      </section>

      {cuota.comprobante && (
        <section className="glass mt-3 flex items-center gap-3 rounded-[18px] p-[14px]">
          <span className="glass-blue flex size-[34px] items-center justify-center rounded-[12px] text-brand">
            <Icon name="file" size={20} />
          </span>
          <div>
            <p className="text-[13px] font-bold leading-[1.3] text-navy">{cuota.comprobante.nombre}</p>
            <p className="text-[10px] leading-[1.3] text-muted">{cuota.comprobante.detalle}</p>
          </div>
        </section>
      )}

      {estado === "en_revision" && (
        <>
          <h2 className="mt-5 text-[15px] font-bold leading-[1.3] text-navy">Qué sucede ahora</h2>
          <ol className="mt-3 flex flex-col gap-2">
            {["Diego recibe una notificación de tu envío.", "Si acepta, el pago queda registrado.", "Si rechaza, te llegará el motivo para reintentar."].map((t, i) => (
              <li key={t} className="glass flex items-center gap-3 rounded-[18px] px-[14px] py-[11px]">
                <span className="text-[12px] font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[12px] text-navy">{t}</span>
              </li>
            ))}
          </ol>
          <p className="mb-2 mt-4 text-[11px] leading-[1.3] text-muted">Te avisaremos cuando haya una respuesta.</p>
        </>
      )}
    </Screen>
  );
}
