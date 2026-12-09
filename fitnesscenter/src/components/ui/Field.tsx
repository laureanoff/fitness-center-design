import type { InputHTMLAttributes, ReactNode } from "react";
import { Icon } from "./Icon";

/** Campo con etiqueta pequeña en mayúsculas (estilo "NOMBRE DE LA RUTINA"). */
export function CampoRotulado({ rotulo, children, className = "", tono = "glass" }: { rotulo: string; children: ReactNode; className?: string; tono?: "glass" | "blue" }) {
  return (
    <label className={`${tono === "glass" ? "glass" : "glass-blue"} block rounded-[18px] px-[14px] py-[10px] ${className}`}>
      <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">{rotulo}</span>
      <div className="mt-[3px] text-[15px] font-medium text-navy">{children}</div>
    </label>
  );
}

export function Entrada({ className = "", ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...rest} className={`w-full bg-transparent outline-none placeholder:text-muted ${className}`} />;
}

export function Selector({ valor, opciones, onChange }: { valor: string; opciones: (string | { v: string; l: string })[]; onChange: (v: string) => void }) {
  return (
    <div className="relative flex items-center">
      <select value={valor} onChange={(e) => onChange(e.target.value)} className="w-full cursor-pointer appearance-none bg-transparent pr-6 outline-none">
        {opciones.map((o) => {
          const v = typeof o === "string" ? o : o.v;
          return (
            <option key={v} value={v}>
              {typeof o === "string" ? o : o.l}
            </option>
          );
        })}
      </select>
      <Icon name="chevronDown" size={16} className="pointer-events-none absolute right-0 text-muted" />
    </div>
  );
}
