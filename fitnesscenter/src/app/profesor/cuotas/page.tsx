"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Selector } from "@/components/ui/Field";
import { Header, Screen } from "@/components/ui/Screen";
import { Toast } from "@/components/Toast";
import { importe } from "@/lib/data";
import { useAlumnos, useApp } from "@/lib/store";

export default function Cuotas() {
  const { state, registrarEfectivo } = useApp();
  const alumnos = useAlumnos();
  const [todas, setTodas] = useState(false);
  const [alumnoId, setAlumnoId] = useState("bruno");
  const [fecha, setFecha] = useState("2024-06-26");
  const [aviso, setAviso] = useState("");

  const enRevision = state.cuotas.filter((c) => c.estado === "en_revision");
  const junio = state.cuotas.filter((c) => c.periodo === "Junio 2024");
  const pendientes = 5 + state.cuotas.filter((c) => c.estado !== "pagada").length;
  const alDia = 120 - pendientes;
  const nombre = (id: string) => alumnos.find((a) => a.id === id)?.nombre ?? id;
  const filas = todas ? junio : junio.slice(0, 3);

  return (
    <Screen etiqueta="Profesor / Admin" nav={{ rol: "profesor", activo: "/profesor/cuotas" }} header={<Header rol="profesor" eyebrow="Junio 2024" titulo="Cuotas" />}>
      {enRevision.length > 0 && (
        <Link href={`/profesor/cuotas/${enRevision[0].id}`} className="glass mb-2 flex h-[26px] w-[216px] items-center rounded-full bg-white/80 px-[11px] text-[10px] font-bold text-magenta">
          Comprobantes por revisar · {enRevision.length} →
        </Link>
      )}
      <div className="mb-[18px] flex gap-2">
        <span className="flex h-[26px] items-center rounded-full bg-brand px-[10px] text-[10px] font-semibold text-white">Junio 2024</span>
        <span className="flex h-[26px] items-center rounded-full bg-tint-blue px-[14px] text-[10px] font-semibold text-brand">{alDia} al día</span>
        <span className="flex h-[26px] flex-1 items-center rounded-full bg-tint-pink px-[14px] text-[10px] font-semibold text-magenta">{pendientes} pendientes</span>
      </div>

      <div className="flex items-baseline justify-between">
        <h2 className="text-[20px] font-bold leading-[1.3] text-navy">Cuotas del mes</h2>
        <button type="button" onClick={() => setTodas((x) => !x)} className="pr-1 text-[11px] font-semibold text-brand">
          {todas ? "Ver menos" : "Ver todas"}
        </button>
      </div>
      <ul className="mt-3 flex flex-col gap-[6px]">
        {filas.map((c) => (
          <li key={c.id} className="glass relative h-[52px] rounded-[18px] px-[14px] pt-[7px]">
            <p className="text-[14px] font-bold leading-[1.3] text-navy">{nombre(c.alumnoId)}</p>
            <p className="text-[10px] leading-[1.3] text-muted">
              {importe(c.importe)} · {c.estado === "pagada" ? `${c.fechaTexto} · ${c.medio}` : `Venció el ${c.vencimiento}`}
            </p>
            <span className={`absolute right-[14px] top-[12px] flex h-[26px] w-[74px] items-center justify-center rounded-full text-[10px] font-bold ${c.estado === "pagada" ? "bg-tint-blue text-brand" : "bg-tint-pink text-magenta"}`}>
              {c.estado === "pagada" ? "Pagada" : "Pendiente"}
            </span>
          </li>
        ))}
      </ul>

      <h2 className="mt-[22px] text-[22px] font-bold leading-[1.3] text-navy">Registrar efectivo</h2>
      <p className="text-[11px] leading-[1.3] text-muted">Solo efectivo. Los comprobantes se revisan por separado.</p>

      <label className="glass mt-3 block rounded-[18px] px-[14px] py-[10px]">
        <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">Alumno</span>
        <div className="mt-[3px] text-[15px] font-semibold text-navy">
          <Selector valor={alumnoId} opciones={alumnos.map((a) => ({ v: a.id, l: a.nombre }))} onChange={setAlumnoId} />
        </div>
      </label>
      <div className="mt-[10px] grid grid-cols-2 gap-3">
        {[["Período", "Junio 2024"], ["Importe", "$25.000"]].map(([r, v]) => (
          <div key={r} className="glass rounded-[18px] px-[14px] py-[10px]">
            <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">{r}</span>
            <div className="mt-[3px] flex items-center justify-between text-[14px] font-semibold text-navy">
              {v}
              <Icon name="chevronDown" size={16} className="text-muted" />
            </div>
          </div>
        ))}
        <div className="glass rounded-[18px] px-[14px] py-[10px]">
          <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">Medio · manual</span>
          <div className="mt-[3px] flex items-center justify-between text-[14px] font-semibold text-navy">
            Efectivo
            <Icon name="chevronDown" size={16} className="text-muted" />
          </div>
        </div>
        <label className="glass rounded-[18px] px-[14px] py-[10px]">
          <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">Fecha de cobro</span>
          <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className="mt-[3px] w-full bg-transparent text-[13px] font-semibold text-navy outline-none" />
        </label>
      </div>
      <p className="glass-blue mt-3 rounded-[18px] px-[14px] py-[11px] text-[11px] text-brand">Al registrar, la cuota quedará marcada como pagada.</p>
      <button
        type="button"
        onClick={() => {
          const [y, m, d] = fecha.split("-");
          registrarEfectivo(alumnoId, "Junio 2024", `${d}/${m}/${y}`);
          setAviso(`Cobro registrado · ${nombre(alumnoId)}`);
          setTimeout(() => setAviso(""), 2200);
        }}
        className="relative mt-3 flex h-12 w-full items-center rounded-[18px] bg-brand pl-4 text-[14px] font-semibold text-white"
      >
        Registrar efectivo
        <Icon name="check" size={20} className="absolute right-4" strokeWidth={2.2} />
      </button>
      <p className="mb-2 mt-2 text-[9px] text-muted">Importes ilustrativos</p>
      <Toast texto={aviso} />
    </Screen>
  );
}
