"use client";

import { notFound, useParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ActionBar, Header, Screen } from "@/components/ui/Screen";
import { importe } from "@/lib/data";
import { useAlumnos, useApp } from "@/lib/store";

export default function Registrado() {
  const { id } = useParams<{ id: string }>();
  const { state } = useApp();
  const alumnos = useAlumnos();
  const cuota = state.cuotas.find((c) => c.id === id);
  if (!cuota) notFound();
  const alumno = alumnos.find((a) => a.id === cuota.alumnoId);
  return (
    <Screen
      etiqueta="Profesor / Admin"
      header={<Header atras="/profesor/cuotas" eyebrow="Cuotas y comprobantes" titulo="Pago registrado" />}
      footer={
        <ActionBar>
          <Button href="/profesor/cuotas" alto={48}>
            Volver a cuotas
          </Button>
        </ActionBar>
      }
    >
      <section className="glass-blue flex flex-col items-center rounded-[28px] px-4 py-7 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-brand text-white">
          <Icon name="check" size={28} strokeWidth={2.6} />
        </span>
        <p className="mt-4 text-[22px] font-bold leading-[1.3] text-navy">Cobro registrado</p>
        <p className="mt-1 text-[12px] text-muted">
          {alumno?.nombre} · {cuota.periodo}
        </p>
        <p className="mt-3 text-[32px] font-bold text-brand">{importe(cuota.importe)}</p>
        <p className="mt-2 text-[11px] text-muted">{alumno?.nombre.split(" ")[0]} recibió una notificación de pago aprobado.</p>
      </section>
    </Screen>
  );
}
