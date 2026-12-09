"use client";

import { useEffect, useState } from "react";

/**
 * Logo "Fitness Center · Gym-Pilates".
 * Coloca el PNG exportado de Figma en /public/logo.png (144 × 94). Mientras no exista,
 * se muestra una réplica tipográfica del logo.
 */
export function Logo({ className = "" }: { className?: string }) {
  const [imagen, setImagen] = useState(false);
  useEffect(() => {
    const probe = new window.Image();
    probe.onload = () => setImagen(true);
    probe.src = "/logo.png";
  }, []);
  if (imagen) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/logo.png" alt="Fitness Center Gym-Pilates" className={`h-[94px] w-[144px] object-contain ${className}`} />;
  }
  return (
    <div className={`relative flex h-[94px] w-[144px] flex-col items-center justify-center ${className}`} role="img" aria-label="Fitness Center Gym-Pilates">
      <svg className="absolute left-0 top-[36px]" width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden>
        <circle cx="17" cy="17" r="14" stroke="#2c4e91" strokeWidth="3" />
        <circle cx="17" cy="17" r="8" stroke="#c84285" strokeWidth="2.5" />
        <circle cx="17" cy="17" r="3" fill="#2c4e91" />
      </svg>
      <span className="block translate-x-[18px] text-[34px] font-black uppercase leading-[0.95] tracking-[-0.02em] text-[#2c4e91]" style={{ transform: "translateX(18px) scaleX(0.82)" }}>
        Fitness
      </span>
      <span className="translate-x-[8px] text-[10px] font-extrabold uppercase tracking-[0.04em] text-[#a82e6c]">Gym-Pilates</span>
      <span className="block translate-x-[18px] text-[34px] font-black uppercase leading-[0.95] tracking-[-0.02em] text-[#2c4e91]" style={{ transform: "translateX(18px) scaleX(0.82)" }}>
        Center
      </span>
    </div>
  );
}
