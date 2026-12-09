"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Interruptor } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ActionBar, Header, Screen } from "@/components/ui/Screen";
import { HOY } from "@/lib/data";
import { cronometro, lap, mmss } from "@/lib/format";
import { useApp } from "@/lib/store";

type Modo = "temporizador" | "cronometro";
interface Vuelta {
  n: number;
  etiqueta: string;
  ms: number;
}

function pitido(vibrar: boolean) {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
    o.start();
    o.stop(ctx.currentTime + 0.6);
  } catch {
    /* sin audio */
  }
  if (vibrar && "vibrate" in navigator) navigator.vibrate?.([200, 100, 200]);
}

const TOTALES = [30, 45, 60, 75, 90, 120];

export default function Entrenamiento() {
  const { state, completarEntrenamiento } = useApp();
  const router = useRouter();
  const rutina = state.rutinas.alex;
  const items = rutina?.items ?? [];

  const [modo, setModo] = useState<Modo>("temporizador");
  const [ej, setEj] = useState(0);
  const [serie, setSerie] = useState(1);
  const actual = items[ej];

  /* Temporizador de descanso */
  const [total, setTotal] = useState(actual?.descanso ?? 90);
  const [restante, setRestante] = useState(actual?.descanso ?? 90);
  const [corriendo, setCorriendo] = useState(true);
  const [aviso, setAviso] = useState(true);
  const finRef = useRef<number | null>(null);

  /* Cronómetro */
  const [msCrono, setMsCrono] = useState(0);
  const [crCorriendo, setCrCorriendo] = useState(true);
  const [vueltas, setVueltas] = useState<Vuelta[]>([]);
  const acumulado = useRef(0);
  const inicio = useRef<number | null>(null);

  /* Tiempo total de la sesión (para registrar minutos) */
  const sesionInicio = useRef(Date.now());

  useEffect(() => {
    if (!corriendo || restante <= 0) return;
    finRef.current = Date.now() + restante * 1000;
    const id = setInterval(() => {
      const r = Math.max(0, Math.ceil(((finRef.current ?? 0) - Date.now()) / 1000));
      setRestante(r);
      if (r === 0) {
        clearInterval(id);
        if (aviso) pitido(true);
      }
    }, 200);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [corriendo, total, ej, serie, aviso, restante === 0]);

  useEffect(() => {
    if (!crCorriendo) return;
    inicio.current = performance.now();
    const id = setInterval(() => {
      setMsCrono(acumulado.current + (performance.now() - (inicio.current ?? 0)));
    }, 30);
    return () => {
      clearInterval(id);
      acumulado.current += performance.now() - (inicio.current ?? 0);
    };
  }, [crCorriendo]);

  const reiniciar = useCallback(() => {
    if (modo === "temporizador") {
      setRestante(total);
      setCorriendo(true);
    } else {
      acumulado.current = 0;
      inicio.current = performance.now();
      setMsCrono(0);
      setVueltas([]);
      setCrCorriendo(true);
    }
  }, [modo, total]);

  const continuar = () => {
    if (!actual) return;
    let nEj = ej;
    let nSerie = serie + 1;
    if (nSerie > actual.series) {
      nEj = ej + 1;
      nSerie = 1;
    }
    if (nEj >= items.length) {
      const minutos = Math.max(1, Math.round((Date.now() - sesionInicio.current) / 60000));
      completarEntrenamiento(HOY, minutos);
      router.push("/alumno/progreso");
      return;
    }
    setEj(nEj);
    setSerie(nSerie);
    const d = items[nEj].descanso;
    setTotal(d);
    setRestante(d);
    setCorriendo(true);
  };

  const marcarVuelta = () =>
    setVueltas((v) => [{ n: v.length + 1, etiqueta: `${actual?.nombre ?? "Serie"} · Serie ${serie}`, ms: msCrono }, ...v]);

  const ajustar = (s: number) => {
    const n = Math.max(0, restante + s);
    setRestante(n);
    setTotal((t) => Math.max(t, n));
  };

  const editarTotal = () => {
    const i = TOTALES.indexOf(total);
    const nuevo = TOTALES[(i + 1) % TOTALES.length];
    setTotal(nuevo);
    setRestante(nuevo);
  };

  const [mm, cs] = cronometro(msCrono);
  const R = 107;
  const C = 2 * Math.PI * R;
  const fraccion = total > 0 ? restante / total : 0;
  const ultima = items.length > 0 && ej === items.length - 1 && serie === (actual?.series ?? 1);

  return (
    <Screen
      etiqueta="Sesión en curso"
      header={
        <Header
          atras="/alumno/rutina"
          eyebrow={rutina?.nombre ?? "Entrenamiento"}
          titulo={modo === "temporizador" ? "Tu descanso" : "Cronómetro"}
          derecha={
            <button type="button" onClick={reiniciar} className="text-[11px] font-semibold text-brand">
              Reiniciar
            </button>
          }
        />
      }
      footer={
        <ActionBar>
          {modo === "temporizador" ? (
            <Button onClick={continuar} alto={48}>
              {ultima ? "Terminar entrenamiento" : "Continuar ahora"}
            </Button>
          ) : (
            <>
              <button type="button" onClick={marcarVuelta} className="glass h-12 flex-1 rounded-[24px] text-[13px] font-semibold text-brand">
                Marcar vuelta
              </button>
              <button type="button" onClick={() => setCrCorriendo((x) => !x)} className="flex h-12 flex-[1.3] items-center justify-center gap-3 rounded-[24px] bg-brand text-[13px] font-semibold text-white">
                {crCorriendo ? <span className="text-[14px] tracking-[0.2em]">||</span> : <Icon name="arrowRight" size={16} />}
                {crCorriendo ? "Pausar" : "Reanudar"}
              </button>
            </>
          )}
        </ActionBar>
      }
    >
      <div className="glass flex h-10 rounded-[20px] p-[3px]">
        {(["temporizador", "cronometro"] as Modo[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setModo(m)}
            className={`flex-1 rounded-[17px] text-[12px] font-semibold ${modo === m ? "bg-brand text-white" : "text-muted"}`}
          >
            {m === "temporizador" ? "Temporizador" : "Cronómetro"}
          </button>
        ))}
      </div>

      {modo === "temporizador" ? (
        <>
          <section className="glass relative mt-[18px] h-[304px] rounded-[28px]">
            <svg viewBox="0 0 240 240" className="absolute left-1/2 top-[18px] size-[228px] -translate-x-1/2" aria-hidden>
              <circle cx="120" cy="120" r={R} fill="none" stroke="#e1e6f0" strokeWidth="7" />
              <circle
                cx="120"
                cy="120"
                r={R}
                fill="none"
                stroke="#c84285"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={`${C * fraccion} ${C}`}
                transform="rotate(90 120 120) scale(1 -1) translate(0 -240)"
                style={{ transition: "stroke-dasharray 0.3s linear" }}
              />
            </svg>
            <div className="absolute inset-x-0 top-[18px] flex h-[228px] flex-col items-center justify-center">
              <p className="text-[9px] font-bold uppercase leading-[1.3] text-muted">{restante === 0 ? "¡Descanso terminado!" : "Descanso restante"}</p>
              <p className="mt-[6px] text-[50px] font-medium leading-none tracking-[-0.01em] text-navy">{mmss(restante)}</p>
              <p className="mt-[10px] text-[11px] font-semibold leading-[1.3] text-brand">
                Total {mmss(total)} ·{" "}
                <button type="button" onClick={editarTotal} className="underline-offset-2 hover:underline">
                  Editar
                </button>
              </p>
            </div>
            <p className="absolute inset-x-0 bottom-[13px] text-center text-[11px] leading-[1.3] text-muted">Respira. Prepárate para la próxima serie.</p>
          </section>

          <section className="glass mt-4 h-[87px] rounded-[24px] px-[15px] pt-[13px]">
            <p className="text-[9px] font-bold uppercase leading-[1.3] text-brand">
              A continuación · Serie {Math.min(serie + 1 > (actual?.series ?? 1) ? 1 : serie + 1, actual?.series ?? 1)} de {actual?.series ?? 1}
            </p>
            <p className="mt-[5px] text-[20px] font-bold leading-[1.3] text-navy">
              {serie + 1 > (actual?.series ?? 1) ? (items[ej + 1]?.nombre ?? "¡Último esfuerzo!") : actual?.nombre}
            </p>
            <p className="text-[11px] leading-[1.3] text-muted">
              {(serie + 1 > (actual?.series ?? 1) ? items[ej + 1] : actual)?.reps ?? 0} repeticiones · {(serie + 1 > (actual?.series ?? 1) ? items[ej + 1] : actual)?.kg ?? 0} kg
            </p>
          </section>

          <div className="mt-4 grid grid-cols-[1fr_1.15fr_1fr] gap-3">
            <button type="button" onClick={() => ajustar(-15)} className="glass h-12 rounded-[24px] text-[13px] font-semibold text-brand">
              −15 s
            </button>
            <button type="button" onClick={() => setCorriendo((x) => !x)} className="flex h-12 items-center justify-center gap-3 rounded-[24px] bg-brand text-[13px] font-semibold text-white">
              {corriendo ? <span className="text-[14px] tracking-[0.2em]">||</span> : <Icon name="arrowRight" size={16} />}
              {corriendo ? "Pausar" : "Seguir"}
            </button>
            <button type="button" onClick={() => ajustar(15)} className="glass h-12 rounded-[24px] text-[13px] font-semibold text-brand">
              +15 s
            </button>
          </div>

          <div className="glass mt-3 flex h-[62px] items-center gap-3 rounded-[24px] px-4">
            <Icon name="bell" size={22} className="text-brand" />
            <div className="flex-1">
              <p className="text-[12px] font-bold leading-[1.3] text-navy">Aviso al terminar</p>
              <p className="text-[10px] leading-[1.3] text-muted">{aviso ? "Sonido y vibración activados" : "Avisos desactivados"}</p>
            </div>
            <Interruptor activo={aviso} onChange={setAviso} />
          </div>
        </>
      ) : (
        <>
          <section className="glass relative mt-[18px] h-[190px] rounded-[28px] text-center">
            <p className="pt-[27px] text-[9px] font-bold uppercase leading-[1.3] text-muted">Tiempo de entrenamiento</p>
            <p className="mt-[8px] text-[78px] font-medium leading-none tracking-[-0.02em] text-navy tabular-nums">{mm}</p>
            <p className="-mt-1 text-[22px] font-semibold leading-none text-magenta tabular-nums">.{cs}</p>
            <p className="absolute inset-x-0 bottom-[13px] text-[11px] leading-[1.3] text-muted">Cronometra tu sesión o una serie.</p>
          </section>

          <div className="mt-[22px] flex items-baseline justify-between">
            <h2 className="text-[20px] font-bold leading-[1.3] text-navy">Vueltas de la sesión</h2>
            <p className="text-[10px] leading-[1.3] text-muted">{vueltas.length} registradas</p>
          </div>
          <ul className="mt-3 flex flex-col gap-2">
            {vueltas.length === 0 && <li className="glass rounded-[18px] p-4 text-center text-[12px] text-muted">Toca «Marcar vuelta» para registrar una serie.</li>}
            {vueltas.map((v) => (
              <li key={v.n} className="glass relative h-[57px] rounded-[18px]">
                <span className="absolute left-[14px] top-[19px] text-[12px] font-bold leading-[1.3] text-brand">{String(v.n).padStart(2, "0")}</span>
                <span className="absolute left-[44px] top-[10px] text-[11px] font-semibold leading-[1.3] text-navy">{v.etiqueta}</span>
                <span className="absolute right-[18px] top-[18px] text-[17px] font-medium leading-[1.3] text-navy tabular-nums">{lap(v.ms)}</span>
              </li>
            ))}
          </ul>
          <section className="glass mt-4 h-[62px] rounded-[18px] px-[14px] pt-[12px]">
            <p className="text-[12px] font-bold leading-[1.3] text-navy">Un modo para cada momento</p>
            <p className="text-[10px] leading-[1.3] text-muted">Cambia a temporizador para contar tus descansos.</p>
          </section>
        </>
      )}
    </Screen>
  );
}
