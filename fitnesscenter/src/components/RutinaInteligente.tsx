"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ActionBar, Header, Screen } from "@/components/ui/Screen";
import { SelectorEjercicio } from "@/components/SelectorEjercicio";
import { ALUMNOS } from "@/lib/data";
import { alternativa, ENFOQUES, generarRutina, itemDesdeEjercicio, MATERIALES, NIVELES } from "@/lib/rutinaInteligente";
import { useApp } from "@/lib/store";
import type { Rutina } from "@/lib/types";
import type { Nivel } from "@/lib/exercises";

const OBJETIVOS = ["Fuerza", "Músculo", "Resistencia"] as const;
const FRECUENCIAS = [2, 3, 4, 5];
const MINUTOS = [30, 40, 50, 60, 75];

function sigue<T>(lista: readonly T[], v: T) {
  return lista[(lista.indexOf(v) + 1) % lista.length];
}

export function RutinaInteligente({ rol }: { rol: "alumno" | "profesor" }) {
  const { state, setPreferencias, setPropuesta, guardarRutina } = useApp();
  const router = useRouter();
  const p = state.preferencias;
  const [paso, setPaso] = useState<1 | 2>(1);
  const [alumnoId, setAlumnoId] = useState("alex");
  const [dia, setDia] = useState(0);
  const [notas, setNotas] = useState(false);
  const [selector, setSelector] = useState(false);
  const prop = state.propuesta;
  const alumno = ALUMNOS.find((a) => a.id === alumnoId)!;
  const destino = rol === "alumno" ? "/alumno/rutina" : `/profesor/alumnos/${alumnoId}`;
  const volver = rol === "alumno" ? "/alumno/rutina" : "/profesor";

  const generar = () => {
    setPropuesta(generarRutina(p, rol === "profesor" ? "Diego Ruiz" : "Tú"));
    setDia(0);
    setPaso(2);
  };

  const editar = (fn: (r: Rutina) => Rutina) => prop && setPropuesta(fn(prop));
  const sesion = prop?.sesiones?.[dia];

  const cambiarItem = (uid: string) =>
    editar((r) => ({
      ...r,
      sesiones: r.sesiones?.map((s, i) =>
        i === dia ? { ...s, items: s.items.map((it) => (it.uid === uid ? alternativa(it, s.items.map((x) => x.ejercicioId ?? ""), p.experiencia as Nivel) : it)) } : s,
      ),
    }));

  const guardar = (para: string) => {
    if (!prop) return;
    const final: Rutina = { ...prop, items: prop.sesiones?.[0]?.items ?? prop.items, asignadaPor: para === "alex" && rol === "profesor" ? "Diego Ruiz" : prop.asignadaPor };
    guardarRutina(para, final);
    setPropuesta(null);
    router.push(para === "alex" || rol === "alumno" ? destino : "/profesor/alumnos");
  };

  const etiquetaSup = rol === "alumno" ? "Rutina inteligente" : "Rutina inteligente";

  if (paso === 2 && prop && sesion) {
    return (
      <Screen
        etiqueta={rol === "alumno" ? "Propuesta personalizada" : "Propuesta personalizada"}
        header={<Header atras="x" onAtras={() => setPaso(1)} eyebrow={etiquetaSup} titulo="Hecha para ti" />}
        footer={
          <ActionBar>
            {rol === "alumno" ? (
              <Button onClick={() => guardar("alex")} alto={48}>
                Guardar mi rutina
              </Button>
            ) : (
              <>
                <button type="button" onClick={() => guardar("diego")} className="glass h-12 flex-1 rounded-[18px] text-[13px] font-semibold text-brand">
                  Guardar para mí
                </button>
                <Button onClick={() => guardar(alumnoId)} alto={48} className="flex-[1.3]">
                  Asignar a {alumno.nombre.split(" ")[0]}
                </Button>
              </>
            )}
          </ActionBar>
        }
      >
        <section className="glass relative rounded-[24px] px-4 pb-4 pt-[13px]">
          <p className="text-[10px] font-bold uppercase leading-[1.3] text-magenta">
            {p.objetivo} · {p.experiencia}
          </p>
          <p className="mt-[5px] text-[22px] font-bold leading-[1.3] text-navy">
            {p.frecuencia} días · {p.minutos} min · 8 semanas
          </p>
          <p className="mt-[6px] text-[12px] leading-[1.4] text-muted">Alterna tren superior e inferior para dejar recuperación entre sesiones del mismo grupo.</p>
        </section>

        <div className="mt-3 flex gap-2">
          {prop.sesiones!.map((s, i) => (
            <button key={i} type="button" onClick={() => setDia(i)} className={`h-[44px] flex-1 rounded-[16px] px-3 text-left ${i === dia ? "bg-brand text-white" : "glass text-muted"}`}>
              <span className="block text-[10px] font-bold leading-[1.3]">{s.dia}</span>
              <span className="block text-[10px] leading-[1.3]">{s.foco}</span>
            </button>
          ))}
        </div>

        <h2 className="mt-5 text-[20px] font-bold leading-[1.3] text-navy">
          Sesión {dia + 1} · Tren {sesion.foco === "Core" ? "central" : sesion.foco.toLowerCase()}
        </h2>
        <p className="text-[10px] leading-[1.3] text-muted">Propuesta editable · Cargas iniciales a confirmar</p>
        <ul className="mt-3 flex flex-col gap-2">
          {sesion.items.map((it, i) => (
            <li key={it.uid} className="glass relative h-[49px] rounded-[18px]">
              <span className="absolute left-[11px] top-[16px] text-[12px] font-bold leading-[1.3] text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="absolute left-[43px] top-[6px] text-[13px] font-semibold leading-[1.3] text-navy">{it.nombre}</span>
              <span className="absolute left-[43px] top-[26px] text-[10px] leading-[1.3] text-muted">
                {it.series} × {it.reps} · {it.descanso} s
              </span>
              <button type="button" onClick={() => cambiarItem(it.uid)} className="absolute right-4 top-[16px] text-[11px] font-semibold leading-[1.3] text-brand">
                Cambiar
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setSelector(true)} className="glass-blue mt-3 h-[43px] w-full rounded-[18px] text-left text-[12px] font-semibold text-brand">
          <span className="pl-[18px]">+ Añadir de los 108 ejercicios</span>
        </button>
        <p className="mb-2 mt-4 text-[10px] leading-[1.5] text-muted">
          Puedes cambiar el orden, las series y los descansos.
          <br />
          {rol === "alumno" ? "Si tienes dudas, revisa con tu profesor." : "Guárdala para ti o asígnala si eres profesor."}
        </p>
        {selector && (
          <SelectorEjercicio
            onCerrar={() => setSelector(false)}
            onElegir={(e) => {
              editar((r) => ({ ...r, sesiones: r.sesiones?.map((s, i) => (i === dia ? { ...s, items: [...s.items, itemDesdeEjercicio(e.id)] } : s)) }));
              setSelector(false);
            }}
          />
        )}
      </Screen>
    );
  }

  return (
    <Screen
      etiqueta={rol === "alumno" ? "Alumno" : "Profesor / Admin"}
      header={<Header atras={volver} eyebrow={etiquetaSup} titulo={rol === "alumno" ? "Crea tu rutina" : "Crea una rutina"} />}
      footer={
        <ActionBar>
          <Button onClick={generar} flecha={rol === "alumno"} alto={48}>
            Generar propuesta
          </Button>
        </ActionBar>
      }
    >
      <section className="glass rounded-[24px] px-[14px] py-[11px]">
        <p className="text-[9px] font-bold uppercase leading-[1.3] text-muted">{rol === "alumno" ? "Tu punto de partida" : "Alumno seleccionado"}</p>
        {rol === "alumno" ? (
          <p className="mt-[3px] text-[15px] font-semibold leading-[1.3] text-navy">Alex · Tu próxima mejor versión</p>
        ) : (
          <div className="mt-[3px] flex items-center justify-between">
            <p className="text-[15px] font-semibold leading-[1.3] text-navy">{alumno.nombre}</p>
            <button type="button" onClick={() => setAlumnoId(ALUMNOS[(ALUMNOS.findIndex((a) => a.id === alumnoId) + 1) % ALUMNOS.length].id)} className="text-[11px] font-semibold text-brand">
              Cambiar
            </button>
          </div>
        )}
      </section>

      <div className="mt-[10px] flex items-center justify-between px-[2px] text-[12px] leading-[1.3]">
        <span className="font-bold text-brand">01 Preferencias</span>
        <span className="pr-[6px] font-semibold text-muted">02 Tu propuesta</span>
      </div>

      <section className="glass mt-[10px] rounded-[24px] px-[14px] py-[11px]">
        <p className="text-[9px] font-bold uppercase leading-[1.3] text-muted">¿Qué quieres conseguir?</p>
        <div className="mt-[10px] flex items-center justify-between">
          {OBJETIVOS.map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => setPreferencias({ objetivo: o })}
              className={`h-[34px] rounded-[17px] px-[18px] text-[13px] ${p.objetivo === o ? "bg-brand font-semibold text-white" : "font-medium text-muted"}`}
              style={{ minWidth: o === "Fuerza" ? 94 : undefined }}
            >
              {o}
            </button>
          ))}
        </div>
      </section>

      <section className="glass relative mt-[10px] h-[58px] rounded-[18px] px-[14px] pt-[10px]">
        <p className="text-[9px] font-bold uppercase leading-[1.3] text-muted">Experiencia</p>
        <p className="text-[16px] font-semibold leading-[1.4] text-navy">{p.experiencia}</p>
        <button type="button" onClick={() => setPreferencias({ experiencia: sigue(NIVELES, p.experiencia) })} className="absolute right-[18px] top-[24px] text-[11px] font-semibold text-brand">
          Cambiar
        </button>
      </section>

      <div className="mt-[10px] grid grid-cols-2 gap-3">
        <button type="button" onClick={() => setPreferencias({ frecuencia: sigue(FRECUENCIAS, p.frecuencia) })} className="glass h-[58px] rounded-[18px] px-[14px] pt-[10px] text-left">
          <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">Frecuencia</span>
          <span className="block text-[15px] font-semibold leading-[1.4] text-navy">{p.frecuencia} días / semana</span>
        </button>
        <button type="button" onClick={() => setPreferencias({ minutos: sigue(MINUTOS, p.minutos) })} className="glass h-[58px] rounded-[18px] px-[14px] pt-[10px] text-left">
          <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">Tiempo por sesión</span>
          <span className="block text-[15px] font-semibold leading-[1.4] text-navy">{p.minutos} minutos</span>
        </button>
      </div>

      <section className="glass mt-[10px] rounded-[24px] px-[14px] py-[11px]">
        <button type="button" className="block w-full text-left" onClick={() => setPreferencias({ material: sigue(MATERIALES, p.material as (typeof MATERIALES)[number]) })}>
          <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">Material disponible</span>
          <span className="block text-[15px] font-semibold leading-[1.4] text-navy">{p.material}</span>
        </button>
        <button type="button" className="mt-2 block w-full text-left" onClick={() => setPreferencias({ enfoque: sigue(ENFOQUES, p.enfoque as (typeof ENFOQUES)[number]) })}>
          <span className="block text-[9px] font-bold uppercase leading-[1.3] text-muted">Enfoque</span>
          <span className="block text-[12px] leading-[1.4] text-navy">{p.enfoque}</span>
        </button>
      </section>

      <section className="glass mt-[10px] rounded-[18px] px-[14px] py-[11px]">
        <p className="text-[12px] font-bold leading-[1.3] text-navy">Preferencias o limitaciones</p>
        {notas ? (
          <textarea autoFocus value={p.notas} onChange={(e) => setPreferencias({ notas: e.target.value })} rows={2} placeholder="Ej.: molestia en el hombro derecho" className="mt-1 w-full resize-none bg-transparent text-[12px] outline-none" />
        ) : (
          <button type="button" onClick={() => setNotas(true)} className="mt-[6px] flex items-center gap-1 text-[11px] font-semibold text-brand">
            {p.notas || "Añadir notas para adaptar la propuesta"} <Icon name="plus" size={12} strokeWidth={2.4} />
          </button>
        )}
      </section>

      <p className="mt-4 text-[10px] leading-[1.5] text-muted">
        Se combina objetivo, nivel, tiempo y material para
        <br />
        seleccionar ejercicios de la biblioteca de 108.
      </p>
      <p className="mb-2 mt-3 text-[10px] leading-[1.5] text-muted">{rol === "alumno" ? "Si tienes molestias, consulta antes con el profesor." : "Revisa la técnica y las cargas antes de asignar."}</p>
    </Screen>
  );
}
