"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useApp } from "@/lib/store";
import type { Rol } from "@/lib/types";
import { Icon, type IconName } from "./Icon";

/* ───────── Marco de teléfono (390 × 884 en escritorio, pantalla completa en móvil) ───────── */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh items-center justify-center sm:p-6" style={{ background: "linear-gradient(135deg,#dfe7f6,#efe6f1 55%,#e3ebf8)" }}>
      <div className="bg-fc relative flex h-dvh w-full max-w-[390px] flex-col overflow-hidden sm:h-[884px] sm:rounded-[44px] sm:shadow-[0_30px_80px_rgba(49,91,154,0.22),0_0_0_1px_rgba(255,255,255,0.7)]">
        {children}
      </div>
    </div>
  );
}

export function StatusBar({ etiqueta }: { etiqueta?: string }) {
  return (
    <div className="relative hidden h-11 shrink-0 text-[13px] leading-[1.3] text-navy sm:block">
      <span className="absolute left-6 top-[14px] font-semibold">9:41</span>
      {etiqueta && (
        <span className="absolute left-1/2 top-[14px] -translate-x-1/2 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.02em] text-brand" style={{ top: 16 }}>
          {etiqueta}
        </span>
      )}
      <span className="absolute left-[314px] top-[14px] whitespace-pre font-bold">{"•••  ▰"}</span>
    </div>
  );
}

/* ───────── Notificaciones ───────── */
function Campana({ rol }: { rol: Rol }) {
  const { state, leerNotificaciones } = useApp();
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);
  const lista = state.notificaciones.filter((n) => n.para === rol);
  const sinLeer = lista.filter((n) => !n.leida).length;
  return (
    <>
      <button
        type="button"
        aria-label="Notificaciones"
        onClick={() => setAbierto(true)}
        className="glass relative flex size-11 items-center justify-center rounded-[18px] text-navy"
      >
        <Icon name="bell" />
        {sinLeer > 0 && rol === "profesor" && (
          <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-magenta text-[9px] font-bold text-white">{sinLeer}</span>
        )}
      </button>
      {abierto && (
        <div className="absolute inset-0 z-50 flex flex-col bg-navy/25 backdrop-blur-[2px]" onClick={() => setAbierto(false)}>
          <div className="glass mx-4 mt-16 rounded-[24px] bg-white/90 p-4 backdrop-blur-xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[16px] font-bold text-navy">Notificaciones</p>
              <button type="button" className="text-[11px] font-semibold text-brand" onClick={() => leerNotificaciones(rol)}>
                Marcar leídas
              </button>
            </div>
            <div className="flex max-h-[60dvh] flex-col gap-2 overflow-y-auto no-scrollbar">
              {lista.length === 0 && <p className="py-4 text-center text-[12px] text-muted">No tienes notificaciones.</p>}
              {lista.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    setAbierto(false);
                    leerNotificaciones(rol);
                    if (n.href) router.push(n.href);
                  }}
                  className={`rounded-[18px] p-3 text-left ${n.leida ? "bg-tint-gray" : "bg-tint-pink"}`}
                >
                  <p className="text-[13px] font-semibold text-navy">{n.texto}</p>
                  {n.detalle && <p className="mt-0.5 text-[11px] text-muted">{n.detalle}</p>}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ───────── Cabecera ───────── */
interface HeaderProps {
  eyebrow: string;
  titulo: string;
  rol?: Rol;
  campana?: boolean;
  actualizar?: boolean;
  onActualizar?: () => void;
  atras?: string;
  onAtras?: () => void;
  derecha?: ReactNode;
  subtitulo?: ReactNode;
}

export function Header({ eyebrow, titulo, rol = "alumno", campana = true, actualizar, onActualizar, atras, onAtras, derecha, subtitulo }: HeaderProps) {
  const router = useRouter();
  if (atras) {
    return (
      <div className="relative h-[106px] shrink-0 px-6">
        <div className="absolute inset-x-6 top-2 flex items-center justify-between">
          <div className="flex items-center gap-[14px]">
            <button type="button" aria-label="Volver" onClick={() => (onAtras ? onAtras() : atras === "back" ? router.back() : router.push(atras))} className="glass flex size-10 items-center justify-center rounded-full text-brand">
              <Icon name="arrowLeft" size={20} strokeWidth={2} />
            </button>
            <p className="text-[10px] font-bold uppercase leading-[1.3] text-brand">{eyebrow}</p>
          </div>
          {derecha}
        </div>
        <h1 className="absolute left-6 top-[54px] text-[30px] font-bold leading-[1.3] text-navy">{titulo}</h1>
      </div>
    );
  }
  return (
    <div className="relative h-[106px] shrink-0 px-6">
      <p className="absolute left-6 top-3 text-[10px] font-bold uppercase leading-[1.3] text-muted">{eyebrow}</p>
      <h1 className="absolute left-6 top-[34px] text-[32px] font-bold leading-[1.3] text-navy">{titulo}</h1>
      {subtitulo}
      <div className="absolute right-6 top-[30px] flex items-center gap-[6px]">
        {actualizar && (
          <button type="button" aria-label="Actualizar" onClick={onActualizar} className="flex size-10 items-center justify-center rounded-full bg-white/70 text-brand">
            <Icon name="refresh" size={20} />
          </button>
        )}
        {campana && <Campana rol={rol} />}
      </div>
    </div>
  );
}

/* ───────── Navegación inferior ───────── */
const NAV: Record<Rol, { href: string; label: string; icon: IconName }[]> = {
  alumno: [
    { href: "/alumno", label: "Inicio", icon: "home" },
    { href: "/alumno/rutina", label: "Rutina", icon: "rutina" },
    { href: "/alumno/clases", label: "Clases", icon: "clases" },
    { href: "/alumno/progreso", label: "Progreso", icon: "progreso" },
    { href: "/alumno/perfil", label: "Perfil", icon: "perfil" },
  ],
  profesor: [
    { href: "/profesor", label: "Panel", icon: "home" },
    { href: "/profesor/alumnos", label: "Alumnos", icon: "users" },
    { href: "/profesor/asistencias", label: "Asistencias", icon: "clases" },
    { href: "/profesor/cuotas", label: "Cuotas", icon: "wallet" },
  ],
};

export function BottomNav({ rol, activo }: { rol: Rol; activo: string }) {
  const items = NAV[rol];
  const alumno = rol === "alumno";
  return (
    <nav className="relative z-10 shrink-0 rounded-t-[26px] border-t border-line bg-white/60 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl sm:h-[88px] sm:pb-0">
      <ul className={`grid h-[68px] ${alumno ? "grid-cols-5" : "grid-cols-4"}`}>
        {items.map((it) => {
          const on = it.href === activo;
          return (
            <li key={it.href} className="relative">
              <Link href={it.href} className="flex h-full flex-col items-center pt-[9px]">
                <span
                  className={`flex h-[34px] w-[52px] items-center justify-center rounded-[17px] ${
                    on ? `border border-glass-line shadow-glass-sm ${alumno ? "bg-tint-pink text-magenta" : "bg-tint-blue text-brand"}` : "text-navy"
                  }`}
                >
                  <Icon name={it.icon} />
                </span>
                <span className={`mt-[3px] text-[10px] leading-[1.3] ${on ? `font-bold ${alumno ? "text-magenta" : "text-brand"}` : "font-medium text-muted"}`}>{it.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mx-auto mt-[10px] hidden h-1 w-[130px] rounded-sm bg-navy sm:block" />
    </nav>
  );
}

/* ───────── Barra de acción inferior ───────── */
export function ActionBar({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-10 shrink-0 px-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:pb-[18px]">
      <div className="glass flex items-center gap-3 rounded-[26px] bg-white/70 p-3 backdrop-blur-xl">{children}</div>
    </div>
  );
}

/* ───────── Pantalla ───────── */
interface ScreenProps {
  header: ReactNode;
  children: ReactNode;
  nav?: { rol: Rol; activo: string };
  footer?: ReactNode;
  etiqueta?: string;
  /** Desplazamiento del contenido (por defecto sí). */
  scroll?: boolean;
}

export function Screen({ header, children, nav, footer, etiqueta, scroll = true }: ScreenProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col pt-[env(safe-area-inset-top)] sm:pt-0">
      <StatusBar etiqueta={etiqueta} />
      {header}
      <div className={`min-h-0 flex-1 ${scroll ? "overflow-y-auto no-scrollbar" : ""}`}>
        <div className="px-6 pb-6">{children}</div>
      </div>
      {footer}
      {nav && <BottomNav rol={nav.rol} activo={nav.activo} />}
    </div>
  );
}
