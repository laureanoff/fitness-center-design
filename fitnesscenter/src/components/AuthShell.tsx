"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Screen } from "@/components/ui/Screen";

/** Estructura común de las pantallas de registro/invitación. */
export function AuthShell({ titulo, subtitulo, volver, onVolver, children }: { titulo: string; subtitulo: string; volver: string; onVolver?: () => void; children: ReactNode }) {
  return (
    <Screen
      header={
        <div className="relative h-[106px] shrink-0 px-6">
          {onVolver ? (
            <button type="button" onClick={onVolver} className="absolute left-6 top-[10px] text-[12px] font-semibold leading-[1.3] text-brand">
              ‹ &nbsp;{volver}
            </button>
          ) : (
            <Link href="/acceso" className="absolute left-6 top-[10px] text-[12px] font-semibold leading-[1.3] text-brand">
              ‹ &nbsp;{volver}
            </Link>
          )}
          <h1 className="absolute left-6 top-[34px] text-[30px] font-bold leading-[1.3] text-navy">{titulo}</h1>
          <p className="absolute left-6 top-[75px] text-[12px] leading-[1.3] text-muted">{subtitulo}</p>
        </div>
      }
    >
      {children}
      <p className="mb-2 mt-5 text-center text-[9px] font-semibold text-muted">Prototipo de acceso · Sin validación real de identidad</p>
    </Screen>
  );
}

export function Campo({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div className="mb-3">
      <p className="mb-[6px] text-[12px] font-semibold leading-[1.3] text-navy">{rotulo}</p>
      {children}
    </div>
  );
}

export const inputCls = "glass-gray h-[45px] w-full rounded-[18px] px-[13px] text-[13px] text-navy outline-none";
