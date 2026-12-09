"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthShell, Campo, inputCls } from "@/components/AuthShell";
import { Icon } from "@/components/ui/Icon";
import { useApp } from "@/lib/store";

const fuerza = (c: string) => (c.length >= 12 && /[A-Z]/.test(c) && /\d/.test(c) ? "Alta" : c.length >= 8 ? "Media" : "Baja");

export default function Registro() {
  const { iniciarSesion } = useApp();
  const router = useRouter();
  const [paso, setPaso] = useState<1 | 2 | 3>(1);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const [clave2, setClave2] = useState("");
  const [acepto, setAcepto] = useState(false);
  const [error, setError] = useState("");

  const crear = () => {
    if (nombre.trim().length < 3) return setError("Escribe tu nombre completo.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Escribe un correo electrónico válido.");
    if (clave.length < 12 || !/[A-Z]/.test(clave) || !/\d/.test(clave)) return setError("La contraseña necesita 12+ caracteres, una mayúscula y un número.");
    if (clave !== clave2) return setError("Las contraseñas no coinciden.");
    if (!acepto) return setError("Debes aceptar los Términos y la Política de privacidad.");
    setError("");
    setPaso(2);
  };

  if (paso === 2)
    return (
      <AuthShell titulo="Verifica tu correo" subtitulo="Un último paso para empezar a entrenar." volver="Volver" onVolver={() => setPaso(1)}>
        <section className="glass rounded-[24px] p-5">
          <p className="text-[10px] font-bold uppercase text-brand">01 / 02 · Correo pendiente</p>
          <p className="mt-2 text-[22px] font-bold leading-[1.3] text-navy">Revisa tu bandeja</p>
          <p className="mt-2 text-[12px] text-muted">Enviamos un enlace de verificación a</p>
          <p className="text-[13px] font-semibold text-navy">{email}</p>
          <p className="mt-3 text-[12px] leading-[1.5] text-muted">Abre el enlace del correo para confirmar que esta cuenta es tuya.</p>
        </section>
        <button type="button" onClick={() => setPaso(3)} className="mt-4 h-[49px] w-full rounded-[18px] bg-brand text-[14px] font-semibold text-white">
          Simular correo verificado
        </button>
        <button type="button" onClick={() => setPaso(1)} className="mt-3 block w-full text-center text-[12px] font-semibold text-brand">
          Cambiar correo
        </button>
        <p className="mt-3 text-center text-[10px] text-muted">En este prototipo se simula la verificación; no se envía ningún correo.</p>
      </AuthShell>
    );

  if (paso === 3)
    return (
      <AuthShell titulo={`¡Todo listo, ${nombre.split(" ")[0]}!`} subtitulo="Tu correo está verificado. Ya puedes entrar." volver="Volver" onVolver={() => setPaso(2)}>
        <section className="glass-blue flex flex-col items-center rounded-[28px] px-4 py-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-brand text-white">
            <Icon name="check" size={28} strokeWidth={2.6} />
          </span>
          <p className="mt-3 text-[11px] font-bold uppercase text-brand">Cuenta de alumno creada</p>
          <p className="mt-1 text-[20px] font-bold text-navy">{nombre}</p>
          <p className="text-[12px] text-muted">{email}</p>
          <span className="mt-3 rounded-full bg-white/70 px-3 py-1 text-[9px] font-bold uppercase text-brand">Correo verificado</span>
          <p className="mt-3 text-[11px] text-muted">Tu plan, tus clases y tu progreso en un solo lugar.</p>
        </section>
        <button
          type="button"
          onClick={() => {
            iniciarSesion("alumno", email);
            router.push("/alumno");
          }}
          className="mt-4 h-[49px] w-full rounded-[18px] bg-brand text-[14px] font-semibold text-white"
        >
          Ir a mi inicio
        </button>
        <Link href="/acceso" className="mt-3 block text-center text-[12px] font-semibold text-brand">
          Volver a iniciar sesión
        </Link>
      </AuthShell>
    );

  return (
    <AuthShell titulo="Crea tu cuenta" subtitulo="Tu primer paso hacia una mejor versión de ti." volver="Volver">
      <Campo rotulo="Nombre completo">
        <input className={inputCls} value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Alex García" autoComplete="name" />
      </Campo>
      <Campo rotulo="Correo electrónico">
        <input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="alex.garcia@email.com" autoComplete="email" />
      </Campo>
      <Campo rotulo="Contraseña">
        <input className={inputCls} type="password" value={clave} onChange={(e) => setClave(e.target.value)} placeholder="••••••••••••" autoComplete="new-password" />
      </Campo>
      <Campo rotulo="Confirmar contraseña">
        <input className={inputCls} type="password" value={clave2} onChange={(e) => setClave2(e.target.value)} placeholder="••••••••••••" autoComplete="new-password" />
      </Campo>
      <p className="-mt-1 text-[10px] text-muted">Fuerza: {fuerza(clave).toLowerCase()} · 12+ caracteres, mayúsculas y números</p>
      <label className="mt-3 flex items-start gap-2 text-[11px] text-muted">
        <input type="checkbox" checked={acepto} onChange={(e) => setAcepto(e.target.checked)} className="mt-[2px] accent-[#315b9a]" />
        Acepto los Términos y la Política de privacidad.
      </label>
      <p className="mt-2 text-[10px] text-muted">Cuenta de alumno · El correo debe verificarse.</p>
      {error && (
        <p role="alert" className="mt-2 text-[12px] font-medium text-magenta">
          {error}
        </p>
      )}
      <button type="button" onClick={crear} className="mt-3 h-[49px] w-full rounded-[18px] bg-brand text-[14px] font-semibold text-white">
        Crear cuenta de alumno
      </button>
      <Link href="/acceso" className="mt-3 block text-center text-[12px] font-semibold text-brand">
        Ya tengo cuenta · Iniciar sesión
      </Link>
      <p className="mt-2 text-center text-[10px] text-muted">No hay registro público de profesores. Su acceso es por invitación.</p>
    </AuthShell>
  );
}
