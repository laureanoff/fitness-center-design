"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useApp } from "@/lib/store";
import type { Rol } from "@/lib/types";

/** Protege un grupo de rutas: redirige a /acceso si no hay sesión del rol indicado. */
export function RequireRole({ rol, children }: { rol: Rol; children: ReactNode }) {
  const { state, hidratado } = useApp();
  const router = useRouter();
  const ok = state.sesion?.rol === rol;
  useEffect(() => {
    if (hidratado && !ok) router.replace("/acceso");
  }, [hidratado, ok, router]);
  if (!hidratado || !ok) return <div className="flex flex-1 items-center justify-center text-[12px] text-muted">Cargando…</div>;
  return <>{children}</>;
}
