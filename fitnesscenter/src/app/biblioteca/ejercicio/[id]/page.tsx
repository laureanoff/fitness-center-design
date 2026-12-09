"use client";

import { notFound, useParams } from "next/navigation";
import { ActionBar, Header, Screen } from "@/components/ui/Screen";
import { Toast } from "@/components/Toast";
import { useAnadirEjercicio } from "@/components/useAnadirEjercicio";
import { EJERCICIOS } from "@/lib/exercises";

export default function Detalle() {
  const { id } = useParams<{ id: string }>();
  const { anadir, aviso } = useAnadirEjercicio();
  const e = EJERCICIOS.find((x) => x.id === id);
  if (!e) notFound();
  const press = e.id === "001";
  return (
    <Screen
      header={<Header atras="back" campana={false} eyebrow={`Guía del ejercicio · ${e.id} / 108`} titulo={e.nombre.length > 22 ? e.nombre.slice(0, 22) + "…" : e.nombre} />}
      footer={
        <ActionBar>
          <div className="min-w-0 flex-1 pl-1 text-[11px] font-semibold leading-[1.3] text-navy">3 × 8–12 rep. · Descanso 90 s</div>
          <button type="button" onClick={() => anadir(e.id, e.nombre)} className="h-12 shrink-0 rounded-[18px] bg-brand px-5 text-[13px] font-semibold text-white">
            Añadir a mi rutina +
          </button>
        </ActionBar>
      }
    >
      {e.nombre.length > 22 && <h2 className="-mt-2 mb-3 text-[18px] font-bold leading-[1.3] text-navy">{e.nombre}</h2>}
      <section className="glass rounded-[24px] p-4">
        <p className="text-[14px] font-semibold leading-[1.3] text-navy">
          {e.musculo} · {e.material} · {e.nivel}
        </p>
        {press && <p className="mt-1 text-[11px] leading-[1.3] text-muted">Secundarios: tríceps y deltoides anterior</p>}
      </section>
      <h2 className="mt-5 text-[18px] font-bold leading-[1.3] text-navy">Cómo se hace</h2>
      <ol className="glass mt-3 flex flex-col gap-2 rounded-[24px] p-4">
        {e.pasos.map((p, i) => (
          <li key={i} className="text-[12px] leading-[1.5] text-navy">
            {i + 1}. {p}
          </li>
        ))}
      </ol>
      {press && (
        <section className="glass-blue mt-3 rounded-[18px] p-[14px]">
          <p className="text-[12px] font-bold text-navy">Respira con control</p>
          <p className="text-[11px] leading-[1.4] text-muted">Inhala al bajar; exhala al empujar la barra.</p>
        </section>
      )}
      <section className="glass-pink mt-3 rounded-[18px] p-[14px]">
        <p className="text-[12px] font-bold text-navy">{press ? "Evita estos errores" : "Cuida la técnica"}</p>
        <p className="text-[11px] leading-[1.4] text-muted">{e.cuidado}</p>
      </section>
      <p className="mb-2 mt-4 text-[10px] leading-[1.4] text-muted">Biblioteca compartida · Alumno y profesor. La técnica va primero. Ajusta con tu profesor.</p>
      <Toast texto={aviso} />
    </Screen>
  );
}
