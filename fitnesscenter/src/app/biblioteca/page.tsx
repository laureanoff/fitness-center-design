"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Header, Screen } from "@/components/ui/Screen";
import { CATEGORIAS, EJERCICIOS } from "@/lib/exercises";
import { useApp } from "@/lib/store";

export default function Biblioteca() {
  const { state } = useApp();
  const [q, setQ] = useState("");
  const [material, setMaterial] = useState("todos");
  const [nivel, setNivel] = useState("todos");
  const rol = state.sesion?.rol ?? "alumno";
  const materiales = useMemo(() => ["todos", ...Array.from(new Set(EJERCICIOS.map((e) => e.material.split(/ y | o /)[0]))).sort()], []);
  const filtrando = q.trim() !== "" || material !== "todos" || nivel !== "todos";
  const lista = EJERCICIOS.filter((e) => {
    const t = q.trim().toLowerCase();
    return (!t || `${e.nombre} ${e.musculo}`.toLowerCase().includes(t)) && (material === "todos" || e.material.startsWith(material)) && (nivel === "todos" || e.nivel === nivel);
  });

  return (
    <Screen
      header={<Header campana={false} eyebrow="108 ejercicios · para ambos perfiles" titulo="Biblioteca" />}
      nav={rol === "profesor" ? { rol: "profesor", activo: "/profesor/alumnos" } : { rol: "alumno", activo: "/alumno/rutina" }}
    >
      <section className="relative h-[75px] rounded-[24px] bg-brand">
        <span className="absolute left-4 top-[16px] text-[34px] font-bold leading-[1.3] text-white">108</span>
        <span className="absolute left-[102px] top-[16px] text-[16px] font-bold leading-[1.3] text-white">ejercicios explicados</span>
        <span className="absolute left-[102px] top-[41px] text-[10px] leading-[1.3] text-[#dae4f6]">6 categorías · Técnica y precauciones</span>
      </section>

      <label className="glass mt-[14px] flex h-[45px] items-center rounded-[22px] px-4">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar nombre o músculo…" className="w-full bg-transparent text-[13px] outline-none" />
        <Icon name="search" size={18} className="text-muted" />
      </label>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <label className="glass flex h-[34px] items-center rounded-[17px] px-[14px] text-[11px] font-semibold text-brand">
          Material:&nbsp;
          <select value={material} onChange={(e) => setMaterial(e.target.value)} className="min-w-0 flex-1 appearance-none bg-transparent outline-none">
            {materiales.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <Icon name="chevronDown" size={12} />
        </label>
        <label className="glass flex h-[34px] items-center rounded-[17px] px-[14px] text-[11px] font-semibold text-brand">
          Nivel:&nbsp;
          <select value={nivel} onChange={(e) => setNivel(e.target.value)} className="min-w-0 flex-1 appearance-none bg-transparent outline-none">
            {["todos", "Inicial", "Intermedio"].map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <Icon name="chevronDown" size={12} />
        </label>
      </div>

      {filtrando ? (
        <ul className="mt-3 flex flex-col gap-2">
          {lista.map((e) => (
            <li key={e.id}>
              <Link href={`/biblioteca/ejercicio/${e.id}`} className="glass block rounded-[18px] px-[14px] py-[10px]">
                <p className="text-[13px] font-semibold text-navy">{e.nombre}</p>
                <p className="text-[10px] text-muted">
                  {e.musculo} · {e.material} · {e.nivel}
                </p>
              </Link>
            </li>
          ))}
          {lista.length === 0 && <li className="p-4 text-center text-[12px] text-muted">Sin resultados.</li>}
        </ul>
      ) : (
        <>
          <ul className="mt-3 flex flex-col gap-[10px]">
            {CATEGORIAS.map((c) => (
              <li key={c.id}>
                <Link href={`/biblioteca/${c.id}`} className="glass flex h-[45px] items-center justify-between rounded-[18px] px-4">
                  <span className="text-[15px] font-semibold text-navy">{c.nombre}</span>
                  <span className="flex items-center gap-1 text-[12px] font-bold text-brand">
                    {EJERCICIOS.filter((e) => e.categoria === c.id).length} <Icon name="arrowRight" size={14} strokeWidth={2.2} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={rol === "profesor" ? "/profesor/rutina-inteligente" : "/alumno/rutina-inteligente"} className="mt-[22px] flex h-14 items-center rounded-[24px] bg-brand px-4 text-[15px] font-semibold text-white">
            Crear mi rutina inteligente →
          </Link>
          <p className="mt-3 text-[11px] leading-[1.3] text-muted">Explora, combina y adapta a tu nivel.</p>
          <section className="glass mt-6 rounded-[18px] px-[14px] py-[11px]">
            <p className="text-[11px] font-bold leading-[1.3] text-brand">Biblioteca compartida · Alumno y profesor</p>
            <p className="text-[11px] leading-[1.3] text-muted">La técnica va primero. Ajusta con tu profesor.</p>
          </section>
        </>
      )}
    </Screen>
  );
}
