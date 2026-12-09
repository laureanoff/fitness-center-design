"use client";

import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Selector } from "@/components/ui/Field";
import { ActionBar, Header, Screen } from "@/components/ui/Screen";
import { importe } from "@/lib/data";
import { useAlumnos, useApp } from "@/lib/store";

const MOTIVOS: Record<string, string> = {
  "Comprobante ilegible": "No se leen el importe y la fecha del pago. Envía una imagen nítida o el PDF original.",
  "Importe incorrecto": "El importe del comprobante no coincide con la cuota. Revisa el monto y vuelve a enviarlo.",
  "Fecha no coincide": "La fecha del comprobante no coincide con el pago declarado. Verifica y vuelve a enviarlo.",
  "Otro motivo": "",
};

export default function Rechazar() {
  const { id } = useParams<{ id: string }>();
  const { state, resolverComprobante } = useApp();
  const router = useRouter();
  const alumnos = useAlumnos();
  const cuota = state.cuotas.find((c) => c.id === id);
  if (!cuota) notFound();
  const alumno = alumnos.find((a) => a.id === cuota.alumnoId);
  const [motivo, setMotivo] = useState("Comprobante ilegible");
  const [mensaje, setMensaje] = useState(MOTIVOS["Comprobante ilegible"]);
  const [error, setError] = useState("");
  const primero = alumno?.nombre.split(" ")[0] ?? "";

  return (
    <Screen
      etiqueta="Profesor / Admin"
      header={<Header atras="back" eyebrow="Cuotas y comprobantes" titulo="Rechazar pago" />}
      footer={
        <ActionBar>
          <Button
            tono="magenta"
            alto={48}
            onClick={() => {
              if (mensaje.trim().length < 5) return setError("Explica qué debe corregir para volver a enviarlo.");
              resolverComprobante(cuota.id, false, `${motivo}. ${mensaje}`);
              router.push("/profesor/cuotas");
            }}
          >
            Rechazar y avisar
          </Button>
        </ActionBar>
      }
    >
      <section className="glass rounded-[24px] px-4 py-[13px]">
        <p className="text-[16px] font-bold leading-[1.3] text-navy">
          {alumno?.nombre} · {cuota.periodo}
        </p>
        <p className="text-[11px] text-muted">
          {importe(cuota.importe)} · {cuota.medio}
        </p>
      </section>

      <h2 className="mt-5 text-[18px] font-bold leading-[1.3] text-navy">Motivo de rechazo</h2>
      <p className="text-[10px] text-muted">Obligatorio · Se enviará al alumno</p>

      <label className="glass mt-3 block rounded-[18px] px-[14px] py-[10px]">
        <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">Motivo</span>
        <div className="mt-[3px] text-[15px] font-semibold text-navy">
          <Selector
            valor={motivo}
            opciones={Object.keys(MOTIVOS)}
            onChange={(v) => {
              setMotivo(v);
              setMensaje(MOTIVOS[v]);
            }}
          />
        </div>
      </label>
      <label className="glass mt-[10px] block rounded-[18px] px-[14px] py-[10px]">
        <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">Mensaje para {primero}</span>
        <textarea value={mensaje} onChange={(e) => setMensaje(e.target.value)} rows={3} placeholder="Explica qué debe corregir para volver a enviarlo." className="mt-1 w-full resize-none bg-transparent text-[12px] leading-[1.5] text-navy outline-none" />
      </label>
      {error && (
        <p role="alert" className="mt-2 text-[12px] font-medium text-magenta">
          {error}
        </p>
      )}

      <section className="glass-pink mt-3 rounded-[18px] px-[14px] py-3">
        <p className="text-[12px] font-bold text-navy">{primero} recibirá una notificación</p>
        <p className="mt-1 text-[11px] leading-[1.5] text-muted">
          La cuota seguirá por pagar.
          <br />
          No se registrará ningún cobro.
          <br />
          Podrá subir un comprobante nuevo.
        </p>
      </section>
      <Link href={`/profesor/cuotas/${cuota.id}`} className="mt-4 block text-center text-[12px] font-semibold text-brand">
        Volver a la revisión sin rechazar
      </Link>
      <p className="mb-2 mt-2 text-center text-[10px] text-muted">El envío original quedará en el historial de revisión.</p>
    </Screen>
  );
}
