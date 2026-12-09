"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthShell, Campo, inputCls } from "@/components/AuthShell";
import { Icon } from "@/components/ui/Icon";
import { useApp } from "@/lib/store";

export default function Invitacion() {
  const { iniciarSesion } = useApp();
  const router = useRouter();
  const [caducada, setCaducada] = useState(false);
  const [nombre, setNombre] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");

  if (caducada)
    return (
      <AuthShell titulo="Este enlace no es válido" subtitulo="No se ha creado ninguna cuenta ni asignado un rol." volver="Volver" onVolver={() => setCaducada(false)}>
        <section className="glass-pink flex flex-col items-center rounded-[28px] px-4 py-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-magenta text-[26px] font-bold text-white">!</span>
          <p className="mt-3 text-[18px] font-bold leading-[1.3] text-navy">
            Invitación caducada
            <br />o revocada
          </p>
          <p className="mt-2 text-[11px] leading-[1.5] text-muted">También puede haber sido utilizada o no corresponder a esta cuenta.</p>
          <p className="mt-2 text-[11px] leading-[1.5] text-muted">Solicita al administrador un nuevo enlace personal.</p>
        </section>
        <Link href="/acceso" className="mt-4 flex h-[49px] items-center justify-center rounded-[18px] bg-brand text-[14px] font-semibold text-white">
          Volver al inicio de sesión
        </Link>
        <p className="mt-3 text-center text-[10px] text-muted">Los profesores con una cuenta activa pueden iniciar sesión normalmente.</p>
      </AuthShell>
    );

  return (
    <AuthShell titulo="Activa tu cuenta" subtitulo="Acceso exclusivo con invitación del gimnasio." volver="Volver">
      <section className="glass-blue rounded-[24px] p-4">
        <p className="text-[10px] font-bold uppercase text-brand">Invitación válida · Uso personal</p>
        <p className="mt-1 text-[16px] font-bold text-navy">Invitado por Fitness Center</p>
        <p className="mt-2 text-[10px] text-muted">Correo del destinatario · no editable</p>
        <p className="text-[13px] font-semibold text-navy">laura.perez@email.com</p>
        <p className="mt-2 text-[10px] text-muted">Rol otorgado por el administrador: Profesor</p>
      </section>
      <div className="mt-4">
        <Campo rotulo="Nombre completo">
          <input className={inputCls} value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Laura Pérez" />
        </Campo>
        <Campo rotulo="Crea tu contraseña">
          <input className={inputCls} type="password" value={clave} onChange={(e) => setClave(e.target.value)} placeholder="••••••••••••" autoComplete="new-password" />
        </Campo>
      </div>
      <p className="-mt-1 text-[10px] text-muted">Alta · 12+ caracteres, mayúsculas y número.</p>
      <p className="mt-2 text-[10px] text-muted">Enlace de un solo uso · Caduca en 72 horas. No puede reutilizarse.</p>
      {error && (
        <p role="alert" className="mt-2 text-[12px] font-medium text-magenta">
          {error}
        </p>
      )}
      <button
        type="button"
        onClick={() => {
          if (nombre.trim().length < 3) return setError("Escribe tu nombre completo.");
          if (clave.length < 12 || !/[A-Z]/.test(clave) || !/\d/.test(clave)) return setError("La contraseña necesita 12+ caracteres, una mayúscula y un número.");
          iniciarSesion("profesor", "laura.perez@email.com");
          router.push("/profesor");
        }}
        className="mt-3 flex h-[49px] w-full items-center justify-center gap-2 rounded-[18px] bg-brand text-[14px] font-semibold text-white"
      >
        Activar cuenta de profesor <Icon name="arrowRight" size={18} />
      </button>
      <button type="button" onClick={() => setCaducada(true)} className="mt-3 block w-full text-center text-[12px] font-semibold text-brand">
        Ver estado de invitación caducada
      </button>
      <Link href="/acceso" className="mt-2 block text-center text-[11px] text-muted">
        ¿Ya eres profesor? Inicia sesión normalmente.
      </Link>
    </AuthShell>
  );
}
