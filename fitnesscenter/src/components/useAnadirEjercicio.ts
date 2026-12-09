"use client";

import { useState } from "react";
import { itemDesdeEjercicio } from "@/lib/rutinaInteligente";
import { useApp } from "@/lib/store";
import type { Rutina } from "@/lib/types";

/** Añade un ejercicio de la biblioteca a la rutina de Alex (demo) y muestra un aviso. */
export function useAnadirEjercicio() {
  const { state, guardarRutina } = useApp();
  const [aviso, setAviso] = useState("");
  const anadir = (id: string, nombre: string) => {
    const base: Rutina =
      state.rutinas.alex ??
      ({ nombre: "Mi rutina", objetivo: "Personalizada", semana: "01 / 08", diasPorSemana: 3, nivel: "intermedio", asignadaPor: "Tú", duracion: 45, grupo: "Fuerza", items: [] } as Rutina);
    if (base.items.some((i) => i.ejercicioId === id)) {
      setAviso(`«${nombre}» ya está en tu rutina`);
    } else {
      guardarRutina("alex", { ...base, items: [...base.items, itemDesdeEjercicio(id)] });
      setAviso(`«${nombre}» añadido a la rutina`);
    }
    setTimeout(() => setAviso(""), 2200);
  };
  return { anadir, aviso };
}
