"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthShell, Campo, inputCls } from "@/components/AuthShell";
import { Icon } from "@/components/ui/Icon";

export default function Invitar() {
  const [email, setEmail] = useState("");
  const [enviada, setEnviada] = useState<string | null>(null);
  const [revocada, setRevocada] = useState(false);
  const [error, setError] = useState("");

  if (enviada)
    return (
      <AuthShell titulo="Invitación enviada" subtitulo="El próximo paso lo da la persona invitada." volver="Volver" onVolver={() => setEnviada(null)}>
        <section className="glass-blue flex flex-col items-center rounded-[28px] px-4 py-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-brand text-white">
            <Icon name="check" size={28} strokeWidth={2.6} />
          </span>
          <p className="mt-3 text-[18px] font-bold text-navy">Lista para {enviada.split("@")[0].split(".")[0].replace(/^./, (c) => c.toUpperCase())}</p>
          <p className="text-[12px] text-muted">{enviada}</p>
          <p className="mt-2 text-[11px] text-navy">Rol otorgado: Profesor</p>
          <p className="mt-2 text-[10px] text-muted">Enlace personal de un solo uso. Caduca en 72 horas.</p>
          <p className="mt-1 text-[10px] text-muted">Envío simulado · No se genera ni envía un token real.</p>
        </section>
        <Link href="/profesor" className="mt-4 flex h-[49px] items-center justify-center rounded-[18px] bg-brand text-[14px] font-semibold text-white">
          Volver a Equipo
        </Link>
      </AuthShell>
    );

  return (
    <AuthShell titulo="Invitar profesor" subtitulo="Gestiona el acceso del equipo del gimnasio." volver="Panel" onVolver={() => history.back()}>
      <p className="mb-2 text-[10px] font-bold uppercase text-brand">Solo administrador</p>
      <Campo rotulo="Correo específico del profesor">
        <input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="laura.perez@email.com" />
      </Campo>
      <div className="glass-blue rounded-[18px] px-[14px] py-3">
        <p className="text-[9px] font-bold uppercase text-muted">Rol fijo</p>
        <p className="text-[14px] font-semibold text-navy">Profesor</p>
        <p className="mt-1 text-[10px] text-muted">El destinatario no puede modificar el correo ni el rol.</p>
      </div>
      <p className="mt-3 text-[11px] text-muted">Enlace personal · Un solo uso · Caducidad: 72 horas</p>
      {error && (
        <p role="alert" className="mt-2 text-[12px] font-medium text-magenta">
          {error}
        </p>
      )}
      <button
        type="button"
        onClick={() => (/^\S+@\S+\.\S+$/.test(email) ? (setError(""), setEnviada(email)) : setError("Escribe un correo electrónico válido."))}
        className="mt-3 h-[49px] w-full rounded-[18px] bg-brand text-[14px] font-semibold text-white"
      >
        Enviar invitación
      </button>
      <h2 className="mt-6 text-[18px] font-bold text-navy">Invitaciones del equipo</h2>
      {!revocada ? (
        <section className="glass mt-3 rounded-[18px] px-[14px] py-3">
          <p className="text-[13px] font-semibold text-navy">marta.ruiz@email.com</p>
          <p className="text-[10px] text-muted">Profesor · Pendiente · 48 h restantes</p>
          <button type="button" onClick={() => setRevocada(true)} className="mt-2 text-[11px] font-semibold text-magenta">
            Revocar invitación
          </button>
        </section>
      ) : (
        <p className="glass mt-3 rounded-[18px] p-3 text-center text-[11px] text-muted">Invitación revocada.</p>
      )}
      <p className="mt-3 text-[10px] text-muted">Solo un administrador puede invitar o revocar.</p>
    </AuthShell>
  );
}
