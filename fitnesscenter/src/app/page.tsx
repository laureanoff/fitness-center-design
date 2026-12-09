"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useApp } from "@/lib/store";

export default function Inicio() {
  const { state, hidratado } = useApp();
  const router = useRouter();
  useEffect(() => {
    if (!hidratado) return;
    router.replace(state.sesion ? (state.sesion.rol === "alumno" ? "/alumno" : "/profesor") : "/acceso");
  }, [hidratado, state.sesion, router]);
  return <div className="flex flex-1 items-center justify-center text-[12px] text-muted">Cargando…</div>;
}
