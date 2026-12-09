import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon } from "./Icon";

type Tone = "azul" | "magenta" | "navy" | "cristal" | "rosa";

const TONOS: Record<Tone, string> = {
  azul: "bg-brand text-white",
  magenta: "bg-magenta text-white",
  navy: "bg-navy text-white",
  cristal: "glass text-brand",
  rosa: "bg-tint-pink border border-glass-line text-magenta-dark",
};

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  tono?: Tone;
  flecha?: boolean;
  check?: boolean;
  href?: string;
  radio?: number;
  alto?: number;
  izquierda?: boolean;
  className?: string;
  children: ReactNode;
}

/** Botón principal del diseño (azul / magenta) con flecha opcional. */
export function Button({ tono = "azul", flecha, check, href, radio = 18, alto = 49, izquierda, className = "", children, ...rest }: Props) {
  const cls = `relative flex w-full items-center ${izquierda ? "justify-start pl-4 pr-12" : "justify-center px-[18px]"} text-[13px] font-semibold leading-5 disabled:opacity-50 ${TONOS[tono]} ${className}`;
  const style = { height: alto, borderRadius: radio };
  const contenido = (
    <>
      {children}
      {flecha && <Icon name="arrowRight" size={20} className="absolute right-[14px] top-1/2 -translate-y-1/2" strokeWidth={2} />}
      {check && <Icon name="check" size={20} className="absolute right-[14px] top-1/2 -translate-y-1/2" strokeWidth={2} />}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={cls} style={style}>
        {contenido}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} style={style} {...rest}>
      {contenido}
    </button>
  );
}

export function Chip({ activo, children, onClick, ancho, tono = "navy", className = "" }: { activo?: boolean; children: ReactNode; onClick?: () => void; ancho?: number; tono?: "navy" | "azul"; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={ancho ? { width: ancho } : undefined}
      className={`h-[34px] shrink-0 rounded-[17px] px-[14px] text-[12px] font-semibold ${
        activo ? (tono === "navy" ? "bg-navy text-white" : "bg-brand text-white") : "glass text-muted"
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function Insignia({ tono, children, className = "" }: { tono: "azul" | "rosa"; children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex h-[26px] items-center justify-center rounded-full px-4 text-[11px] font-semibold ${
        tono === "azul" ? "bg-tint-blue text-brand" : "bg-tint-pink text-magenta"
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function Interruptor({ activo, onChange }: { activo: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={activo}
      onClick={() => onChange(!activo)}
      className={`relative h-[28px] w-[50px] rounded-full ${activo ? "bg-brand" : "bg-track"}`}
    >
      <span className={`absolute top-[3px] size-[22px] rounded-full bg-white shadow transition-all ${activo ? "left-[25px]" : "left-[3px]"}`} />
    </button>
  );
}
