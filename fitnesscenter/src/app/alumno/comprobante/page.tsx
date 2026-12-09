"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Chip } from "@/components/ui/Button";
import { CampoRotulado, Entrada } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { ActionBar, Header, Screen } from "@/components/ui/Screen";
import { ALUMNO_ACTUAL, importe } from "@/lib/data";
import { useApp } from "@/lib/store";

const MEDIOS = ["Transferencia", "Billetera", "Depósito"];

const tamano = (b: number) => (b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

export default function EnviarComprobante() {
  const { state, enviarComprobante } = useApp();
  const router = useRouter();
  const cuota = state.cuotas.find((c) => c.alumnoId === ALUMNO_ACTUAL && c.estado !== "pagada");
  const input = useRef<HTMLInputElement>(null);
  const [medio, setMedio] = useState("Transferencia");
  const [fecha, setFecha] = useState("2024-06-26");
  const [monto, setMonto] = useState(String(cuota?.importe ?? 25000));
  const [nota, setNota] = useState("");
  const [archivo, setArchivo] = useState<{ nombre: string; detalle: string } | null>(null);
  const [error, setError] = useState("");

  if (!cuota) {
    return (
      <Screen header={<Header atras="/alumno/perfil" eyebrow="Cuotas y comprobantes" titulo="Enviar comprobante" />}>
        <div className="glass mt-4 rounded-[24px] p-5 text-center text-[13px] text-muted">No tienes cuotas pendientes. ¡Todo al día!</div>
      </Screen>
    );
  }

  const elegir = (f: File | undefined) => {
    if (!f) return;
    if (!/(pdf|jpe?g|png)$/i.test(f.name) && !/(pdf|jpeg|png)/.test(f.type)) return setError("Formato no permitido. Usa PDF, JPG o PNG.");
    if (f.size > 10 * 1048576) return setError("El archivo supera los 10 MB.");
    setError("");
    const ext = f.name.split(".").pop()?.toUpperCase() ?? "";
    setArchivo({ nombre: f.name, detalle: `${ext} · ${tamano(f.size)} · 26 jun, 09:40` });
  };

  const enviar = () => {
    if (!archivo) return setError("Adjunta tu comprobante para enviarlo.");
    const [y, m, d] = fecha.split("-");
    enviarComprobante(cuota.id, { medio, fechaPago: `${d}/${m}/${y}`, nota: nota || undefined, comprobante: archivo });
    router.push("/alumno/comprobante/estado");
  };

  return (
    <Screen
      etiqueta="Alumno"
      header={<Header atras="back" eyebrow="Cuotas y comprobantes" titulo="Enviar comprobante" />}
      footer={
        <ActionBar>
          <Button onClick={enviar} alto={48}>
            Enviar a revisión
          </Button>
        </ActionBar>
      }
    >
      <section className="glass relative h-[86px] rounded-[24px] px-4 pt-[13px]">
        <p className="text-[9px] font-bold uppercase leading-[1.3] text-brand">Cuota · {cuota.periodo}</p>
        <p className="mt-[3px] text-[34px] font-bold leading-[1.3] text-navy">{importe(cuota.importe)}</p>
        <p className="absolute bottom-[19px] right-[22px] text-[13px] leading-[1.3] text-muted">Alex García</p>
      </section>

      <h2 className="mt-5 text-[15px] font-bold leading-[1.3] text-navy">Medio de pago</h2>
      <div className="mt-3 flex gap-2">
        {MEDIOS.map((m, i) => (
          <Chip key={m} activo={medio === m} tono="azul" ancho={[110, 108, 92][i]} onClick={() => setMedio(m)} className="!px-0">
            {m}
          </Chip>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <CampoRotulado rotulo="Fecha del pago">
          <Entrada type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className="text-[14px] font-semibold" />
        </CampoRotulado>
        <CampoRotulado rotulo="Importe pagado">
          <Entrada inputMode="numeric" value={importe(Number(monto.replace(/\D/g, "")) || 0)} onChange={(e) => setMonto(e.target.value)} className="text-[14px] font-semibold" />
        </CampoRotulado>
      </div>

      <h2 className="mt-5 text-[15px] font-bold leading-[1.3] text-navy">Comprobante</h2>
      <input ref={input} type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" className="hidden" onChange={(e) => elegir(e.target.files?.[0])} />
      <button type="button" onClick={() => input.current?.click()} className="glass relative mt-3 block h-[88px] w-full rounded-[24px] text-left">
        <span className="glass-blue absolute left-[15px] top-[15px] flex size-[34px] items-center justify-center rounded-[12px] text-brand">
          <Icon name="file" size={20} />
        </span>
        <span className="absolute left-[64px] top-[14px] text-[14px] font-bold leading-[1.3] text-navy">{archivo ? archivo.nombre : "Adjunta tu comprobante"}</span>
        <span className="absolute left-[64px] top-[36px] text-[10px] leading-[1.3] text-muted">{archivo ? archivo.detalle : "Toca para elegir un archivo"}</span>
        <span className="absolute bottom-[10px] right-[18px] text-[11px] font-semibold leading-[1.3] text-brand">{archivo ? "Cambiar" : "Elegir"}</span>
      </button>
      <p className="mt-[10px] text-[10px] leading-[1.3] text-muted">PDF, JPG o PNG · Máximo 10 MB</p>
      {error && (
        <p role="alert" className="mt-1 text-[12px] font-medium text-magenta">
          {error}
        </p>
      )}

      <CampoRotulado rotulo="Nota opcional" className="mt-3">
        <Entrada value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Pago de mi cuota de julio." className="text-[15px]" />
      </CampoRotulado>

      <div className="glass-blue relative mt-4 flex gap-3 rounded-[18px] p-[14px]">
        <Icon name="clock" size={22} className="mt-1 shrink-0 text-brand" />
        <div>
          <p className="text-[12px] font-bold leading-[1.3] text-navy">El profesor revisará tu comprobante.</p>
          <p className="mt-[3px] text-[11px] leading-[1.3] text-muted">Enviar no marca la cuota como pagada.</p>
        </div>
      </div>
      <p className="mb-2 mt-4 text-[10px] leading-[1.4] text-muted">
        Si pagaste en efectivo, no necesitas subir un archivo.
        <br />
        El profesor registra el cobro en recepción.
      </p>
    </Screen>
  );
}
