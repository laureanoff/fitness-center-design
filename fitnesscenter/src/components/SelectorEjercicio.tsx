"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { CATEGORIAS, EJERCICIOS, type Ejercicio } from "@/lib/exercises";

/** Hoja inferior para elegir un ejercicio de la biblioteca de 108. */
export function SelectorEjercicio({ onElegir, onCerrar }: { onElegir: (e: Ejercicio) => void; onCerrar: () => void }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("todas");
  const lista = useMemo(() => {
    const t = q.trim().toLowerCase();
    return EJERCICIOS.filter((e) => (cat === "todas" || e.categoria === cat) && (!t || `${e.nombre} ${e.musculo}`.toLowerCase().includes(t)));
  }, [q, cat]);
  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end bg-navy/30 backdrop-blur-[2px]" onClick={onCerrar}>
      <div className="flex max-h-[82%] flex-col rounded-t-[28px] bg-[#f3f5fb]/95 p-4 pb-[max(16px,env(safe-area-inset-bottom))] backdrop-blur-xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[18px] font-bold text-navy">Biblioteca · 108 ejercicios</p>
          <button type="button" aria-label="Cerrar" onClick={onCerrar} className="glass flex size-8 items-center justify-center rounded-full text-navy">
            <Icon name="x" size={16} />
          </button>
        </div>
        <label className="glass flex h-11 items-center gap-2 rounded-[18px] px-3">
          <Icon name="search" size={18} className="text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar nombre o músculo…" className="w-full bg-transparent text-[13px] outline-none" />
        </label>
        <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4">
          {[{ id: "todas", nombre: "Todas" }, ...CATEGORIAS].map((c) => (
            <button key={c.id} type="button" onClick={() => setCat(c.id)} className={`h-8 shrink-0 rounded-full px-3 text-[11px] font-semibold ${cat === c.id ? "bg-navy text-white" : "glass text-muted"}`}>
              {c.nombre}
            </button>
          ))}
        </div>
        <ul className="no-scrollbar mt-3 flex flex-col gap-2 overflow-y-auto">
          {lista.map((e) => (
            <li key={e.id}>
              <button type="button" onClick={() => onElegir(e)} className="glass w-full rounded-[18px] px-[14px] py-[10px] text-left">
                <p className="text-[13px] font-semibold text-navy">{e.nombre}</p>
                <p className="text-[10px] text-muted">
                  {e.musculo} · {e.material} · {e.nivel}
                </p>
              </button>
            </li>
          ))}
          {lista.length === 0 && <li className="p-4 text-center text-[12px] text-muted">Sin resultados.</li>}
        </ul>
      </div>
    </div>
  );
}
