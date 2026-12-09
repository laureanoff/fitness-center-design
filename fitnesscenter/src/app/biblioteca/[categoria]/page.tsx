"use client";

import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { Header, Screen } from "@/components/ui/Screen";
import { Toast } from "@/components/Toast";
import { useAnadirEjercicio } from "@/components/useAnadirEjercicio";
import { CATEGORIAS, EJERCICIOS } from "@/lib/exercises";
import { useApp } from "@/lib/store";

export default function Categoria() {
  const { categoria } = useParams<{ categoria: string }>();
  const { state } = useApp();
  const { anadir, aviso } = useAnadirEjercicio();
  const idx = CATEGORIAS.findIndex((c) => c.id === categoria);
  if (idx < 0) notFound();
  const cat = CATEGORIAS[idx];
  const lista = EJERCICIOS.filter((e) => e.categoria === cat.id);
  const rol = state.sesion?.rol ?? "alumno";
  return (
    <Screen
      nav={rol === "profesor" ? { rol: "profesor", activo: "/profesor/alumnos" } : { rol: "alumno", activo: "/alumno/rutina" }}
      header={<Header atras="/biblioteca" campana={false} eyebrow={`Catálogo ${String(idx + 1).padStart(2, "0")} · ${lista.length} ejercicios`} titulo={cat.nombre} />}
    >
      <ul className="flex flex-col gap-3">
        {lista.map((e) => (
          <li key={e.id} className="glass rounded-[24px] p-4">
            <p className="text-[9px] font-bold uppercase leading-[1.3] text-brand">
              {e.id} · {cat.nombre}
            </p>
            <Link href={`/biblioteca/ejercicio/${e.id}`} className="mt-1 block text-[18px] font-bold leading-[1.3] text-navy">
              {e.nombre}
            </Link>
            <p className="text-[11px] leading-[1.3] text-muted">
              {e.musculo} · {e.material} · {e.nivel}
            </p>
            <ol className="mt-2 flex flex-col gap-1">
              {e.pasos.map((p, i) => (
                <li key={i} className="text-[11px] leading-[1.4] text-navy">
                  {i + 1}. {p}
                </li>
              ))}
            </ol>
            <p className="mt-2 rounded-[12px] bg-tint-pink px-3 py-2 text-[10px] leading-[1.4] text-navy">
              <span className="font-bold text-magenta-dark">Cuida la técnica: </span>
              {e.cuidado}
            </p>
            <button type="button" onClick={() => anadir(e.id, e.nombre)} className="mt-3 text-[12px] font-semibold text-brand">
              Añadir a rutina +
            </button>
          </li>
        ))}
      </ul>
      <Toast texto={aviso} />
    </Screen>
  );
}
