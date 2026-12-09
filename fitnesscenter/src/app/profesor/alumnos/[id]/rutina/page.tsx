"use client";

import { notFound, useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ActionBar, Header, Screen } from "@/components/ui/Screen";
import { SelectorEjercicio } from "@/components/SelectorEjercicio";
import { itemDesdeEjercicio } from "@/lib/rutinaInteligente";
import { useAlumnos, useApp } from "@/lib/store";
import type { ItemRutina, Rutina } from "@/lib/types";

const num = (v: string) => Math.max(0, parseInt(v.replace(/\D/g, ""), 10) || 0);

export default function EditarRutina() {
  const { id } = useParams<{ id: string }>();
  const { state, guardarRutina } = useApp();
  const router = useRouter();
  const alumno = useAlumnos().find((a) => a.id === id);
  if (!alumno) notFound();
  const base: Rutina = state.rutinas[alumno.id] ?? { nombre: "Nueva rutina", objetivo: "Fuerza · 3 días por semana", semana: "01 / 08", diasPorSemana: 3, nivel: "inicial", asignadaPor: "Diego Ruiz", duracion: 45, grupo: "Fuerza", items: [] };
  const [draft, setDraft] = useState<Rutina>(base);
  const [selector, setSelector] = useState<null | "nuevo" | string>(null);
  const primero = alumno.nombre.split(" ")[0];

  const cambiar = (uid: string, c: Partial<ItemRutina>) => setDraft((d) => ({ ...d, items: d.items.map((i) => (i.uid === uid ? { ...i, ...c } : i)) }));
  const quitar = (uid: string) => setDraft((d) => ({ ...d, items: d.items.filter((i) => i.uid !== uid) }));

  const campo = (valor: number | null, onChange: (n: number) => void, sufijo: string) => (
    <label className="glass-gray flex h-[26px] flex-1 items-center rounded-[10px] px-[10px] text-[11px] text-navy">
      <input inputMode="numeric" value={valor ?? 0} onChange={(e) => onChange(num(e.target.value))} className="w-7 bg-transparent text-right outline-none" />
      <span className="ml-1">{sufijo}</span>
    </label>
  );

  return (
    <Screen
      etiqueta="Profesor / Admin"
      nav={undefined}
      header={<Header atras="back" eyebrow={alumno.nombre} titulo="Editar rutina" campana={false} />}
      footer={
        <ActionBar>
          <Button
            alto={48}
            check
            izquierda
            onClick={() => {
              guardarRutina(alumno.id, { ...draft, asignadaPor: "Diego Ruiz" });
              router.push(`/profesor/alumnos/${alumno.id}`);
            }}
          >
            Guardar y asignar a {primero}
          </Button>
        </ActionBar>
      }
    >
      <label className="glass block rounded-[18px] px-[14px] py-[10px]">
        <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">Nombre de la rutina</span>
        <input value={draft.nombre} onChange={(e) => setDraft({ ...draft, nombre: e.target.value })} className="mt-[2px] w-full bg-transparent text-[15px] font-medium text-navy outline-none" />
      </label>
      <label className="glass mt-[10px] block rounded-[18px] px-[14px] py-[10px]">
        <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">Objetivo</span>
        <input value={draft.objetivo} onChange={(e) => setDraft({ ...draft, objetivo: e.target.value })} className="mt-[2px] w-full bg-transparent text-[15px] font-medium text-navy outline-none" />
      </label>

      <div className="mt-5 flex items-baseline justify-between">
        <h2 className="text-[20px] font-bold leading-[1.3] text-navy">Ejercicios · {draft.items.length}</h2>
        <p className="text-[10px] text-muted">Series × repeticiones · kg</p>
      </div>

      <ul className="mt-3 flex flex-col gap-2">
        {draft.items.map((it, i) => (
          <li key={it.uid} className="glass relative rounded-[18px] px-[14px] pb-[10px] pt-[10px]">
            <p className="flex items-center text-[13px] font-semibold text-navy">
              <span className="mr-3 w-5 text-[12px] font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>
              {it.nombre}
            </p>
            <div className="absolute right-3 top-[10px] flex items-center gap-3 text-muted">
              <button type="button" aria-label="Cambiar ejercicio" onClick={() => setSelector(it.uid)}>
                <Icon name="pencil" size={16} />
              </button>
              <button type="button" aria-label="Quitar ejercicio" onClick={() => quitar(it.uid)}>
                <Icon name="x" size={16} />
              </button>
            </div>
            <div className="mt-2 flex gap-2 pl-8">
              {campo(it.series, (n) => cambiar(it.uid, { series: n }), "series")}
              {campo(it.reps, (n) => cambiar(it.uid, { reps: n }), "rep.")}
              {campo(it.kg, (n) => cambiar(it.uid, { kg: n }), "kg")}
            </div>
          </li>
        ))}
        {draft.items.length === 0 && <li className="glass rounded-[18px] p-4 text-center text-[12px] text-muted">Aún no hay ejercicios. Añádelos desde la biblioteca.</li>}
      </ul>

      <button type="button" onClick={() => setSelector("nuevo")} className="glass-blue mt-3 flex h-10 w-full items-center gap-3 rounded-[14px] px-3 text-[12px] font-semibold text-brand">
        <Icon name="plus" size={18} strokeWidth={2.2} /> Biblioteca · 108 ejercicios
      </button>

      {selector && (
        <SelectorEjercicio
          onCerrar={() => setSelector(null)}
          onElegir={(e) => {
            if (selector === "nuevo") setDraft((d) => ({ ...d, items: [...d.items, itemDesdeEjercicio(e.id)] }));
            else cambiar(selector, { ejercicioId: e.id, nombre: e.nombre });
            setSelector(null);
          }}
        />
      )}
    </Screen>
  );
}
