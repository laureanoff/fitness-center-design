"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { Screen } from "@/components/ui/Screen";
import { useApp } from "@/lib/store";
import type { Rol } from "@/lib/types";

export default function Acceso() {
  const { iniciarSesion } = useApp();
  const router = useRouter();
  const [rol, setRol] = useState<Rol>("alumno");
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");
  const [olvido, setOlvido] = useState(false);

  const entrar = () => {
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Escribe un correo electrónico válido.");
    if (clave.length < 4) return setError("La contraseña debe tener al menos 4 caracteres.");
    setError("");
    iniciarSesion(rol, email);
    router.push(rol === "alumno" ? "/alumno" : "/profesor");
  };

  const perfil = (id: Rol, titulo: string, detalle: string) => {
    const activo = rol === id;
    return (
      <button
        type="button"
        onClick={() => setRol(id)}
        aria-pressed={activo}
        className={`relative h-[73px] w-full rounded-[18px] text-left ${activo ? "glass-blue" : "glass-gray"}`}
      >
        <span className={`absolute left-4 top-3 text-[16px] font-bold leading-[1.3] ${activo ? "text-brand" : "text-navy"}`}>{titulo}</span>
        <span className="absolute left-4 top-[39px] text-[12px] leading-[1.3] text-muted">{detalle}</span>
        <span className={`absolute right-[22px] top-[25px] leading-[1.3] ${activo ? "text-[14px] font-bold text-brand" : "text-[17px] font-medium text-muted"}`}>{activo ? "●" : "○"}</span>
      </button>
    );
  };

  return (
    <Screen header={null}>
      <div className="-mx-6 mt-[21px] flex justify-center">
        <Logo />
      </div>
      <h1 className="mt-[22px] text-[30px] font-bold leading-[1.3] text-navy">
        Tu gimnasio,
        <br />
        siempre contigo.
      </h1>
      <p className="mt-[11px] text-[13px] leading-[1.3] text-muted">Entrena, avanza y conecta con tu equipo.</p>
      <p className="mt-[29px] text-[13px] font-semibold leading-[1.3] text-navy">Selecciona tu perfil</p>
      <div className="mt-[13px] flex flex-col gap-3">
        {perfil("alumno", "Alumno", "Mis rutinas, clases y progreso")}
        {perfil("profesor", "Profesor / Admin", "Alumnos, asistencias, rutinas y cuotas")}
      </div>

      <label className="mt-[25px] block text-[12px] font-semibold leading-[1.3] text-navy" htmlFor="email">
        Correo electrónico
      </label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="tu@email.com"
        className="glass-gray mt-[6px] h-[45px] w-full rounded-[18px] px-[13px] text-[13px] text-navy outline-none"
      />
      <label className="mt-4 block text-[12px] font-semibold leading-[1.3] text-navy" htmlFor="clave">
        Contraseña
      </label>
      <input
        id="clave"
        type="password"
        autoComplete="current-password"
        value={clave}
        onChange={(e) => setClave(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && entrar()}
        placeholder="••••••••"
        className="glass-gray mt-[6px] h-[45px] w-full rounded-[18px] px-[13px] text-[14px] font-medium text-navy outline-none"
      />
      <button type="button" onClick={() => setOlvido(true)} className="ml-auto mr-[31px] mt-[13px] block text-[11px] font-semibold leading-[1.3] text-brand">
        ¿Olvidaste tu contraseña?
      </button>
      {olvido && <p className="mt-2 text-[11px] text-muted">Te enviaremos un enlace para restablecerla (envío simulado en este prototipo).</p>}
      {error && (
        <p role="alert" className="mt-2 text-[12px] font-medium text-magenta">
          {error}
        </p>
      )}
      <button type="button" onClick={entrar} className="mt-[18px] h-[49px] w-full rounded-[13px] bg-brand text-[14px] font-semibold text-white">
        Entrar a mi cuenta
      </button>

      <div className="mt-[22px] pb-4 text-center">
        <Link href="/registro" className="block text-[11px] font-semibold leading-[1.3] text-brand">
          Crear cuenta de alumno
        </Link>
        <Link href="/invitacion" className="mt-[5px] block text-[11px] font-semibold leading-[1.3] text-brand">
          Tengo invitación de profesor
        </Link>
        <p className="mt-[5px] text-[9px] font-semibold leading-[1.4] text-muted">
          Sin registro público de profesores.
          <br />
          Si ya tienes cuenta, inicia sesión normalmente.
        </p>
      </div>
    </Screen>
  );
}
