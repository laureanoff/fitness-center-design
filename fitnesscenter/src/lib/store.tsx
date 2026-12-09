"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ALUMNOS,
  ALUMNO_ACTUAL,
  CLASES_INICIALES,
  CUOTAS_INICIALES,
  NOTIFICACIONES_INICIALES,
  PREFERENCIAS_INICIALES,
  RUTINA_ALEX,
} from "./data";
import type { Asistencia, Clase, Cuota, ItemRutina, Notificacion, PreferenciasRutina, Rol, Rutina, Sesion } from "./types";

export interface AppState {
  sesion: Sesion | null;
  clases: Clase[];
  rutinas: Record<string, Rutina | undefined>;
  cuotas: Cuota[];
  asistencias: Record<string, Record<string, Asistencia>>; // fecha -> alumnoId -> estado
  notificaciones: Notificacion[];
  preferencias: PreferenciasRutina;
  propuesta: Rutina | null;
  entrenamientosCompletados: number[]; // días de junio con entrenamiento
  minutosPorDia: Record<number, number>;
  alumnosExtra: string[];
}

const STORAGE_KEY = "fitnesscenter-gym-pilates:v1";

const estadoInicial = (): AppState => ({
  sesion: null,
  clases: CLASES_INICIALES,
  rutinas: { [ALUMNO_ACTUAL]: RUTINA_ALEX, ana: undefined },
  cuotas: CUOTAS_INICIALES,
  asistencias: {
    "2024-06-26": {
      ana: "presente",
      camila: "presente",
      lucia: "presente",
      martin: "presente",
      alex: "ausente",
      bruno: "ausente",
    },
  },
  notificaciones: NOTIFICACIONES_INICIALES,
  preferencias: PREFERENCIAS_INICIALES,
  propuesta: null,
  entrenamientosCompletados: [24, 25],
  minutosPorDia: { 24: 50, 25: 50 },
  alumnosExtra: [],
});

interface Acciones {
  iniciarSesion: (rol: Rol, email: string) => void;
  cerrarSesion: () => void;
  alternarReserva: (claseId: string) => void;
  guardarRutina: (alumnoId: string, rutina: Rutina) => void;
  actualizarItem: (alumnoId: string, uid: string, cambios: Partial<ItemRutina>) => void;
  setPreferencias: (p: Partial<PreferenciasRutina>) => void;
  setPropuesta: (r: Rutina | null) => void;
  enviarComprobante: (cuotaId: string, datos: Pick<Cuota, "medio" | "fechaPago" | "nota" | "comprobante">) => void;
  resolverComprobante: (cuotaId: string, aceptar: boolean, motivo?: string) => void;
  registrarEfectivo: (alumnoId: string, periodo: string, fecha: string) => void;
  marcarAsistencia: (fecha: string, alumnoId: string, estado: Asistencia) => void;
  guardarAsistencias: (fecha: string, valores: Record<string, Asistencia>) => void;
  completarEntrenamiento: (dia: number, minutos: number) => void;
  leerNotificaciones: (rol: Rol) => void;
  agregarAlumno: (nombre: string) => void;
  reiniciarDemo: () => void;
}

interface Ctx extends Acciones {
  state: AppState;
  hidratado: boolean;
}

const AppContext = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(estadoInicial);
  const [hidratado, setHidratado] = useState(false);
  const primera = useRef(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...estadoInicial(), ...JSON.parse(raw) });
    } catch {
      /* almacenamiento no disponible */
    }
    setHidratado(true);
  }, []);

  useEffect(() => {
    if (!hidratado) return;
    if (primera.current) {
      primera.current = false;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignorar */
    }
  }, [state, hidratado]);

  const set = useCallback((fn: (s: AppState) => AppState) => setState(fn), []);

  const acciones = useMemo<Acciones>(
    () => ({
      iniciarSesion: (rol, email) =>
        set((s) => ({
          ...s,
          sesion: { rol, email, nombre: rol === "alumno" ? "Alex García" : "Diego Ruiz" },
        })),
      cerrarSesion: () => set((s) => ({ ...s, sesion: null })),
      alternarReserva: (claseId) =>
        set((s) => ({
          ...s,
          clases: s.clases.map((c) =>
            c.id === claseId
              ? { ...c, reservada: !c.reservada, plazasLibres: c.plazasLibres + (c.reservada ? 1 : -1) }
              : c,
          ),
        })),
      guardarRutina: (alumnoId, rutina) =>
        set((s) => ({ ...s, rutinas: { ...s.rutinas, [alumnoId]: rutina } })),
      actualizarItem: (alumnoId, uid, cambios) =>
        set((s) => {
          const r = s.rutinas[alumnoId];
          if (!r) return s;
          return {
            ...s,
            rutinas: {
              ...s.rutinas,
              [alumnoId]: { ...r, items: r.items.map((i) => (i.uid === uid ? { ...i, ...cambios } : i)) },
            },
          };
        }),
      setPreferencias: (p) => set((s) => ({ ...s, preferencias: { ...s.preferencias, ...p } })),
      setPropuesta: (r) => set((s) => ({ ...s, propuesta: r })),
      enviarComprobante: (cuotaId, datos) =>
        set((s) => ({
          ...s,
          cuotas: s.cuotas.map((c) =>
            c.id === cuotaId
              ? { ...c, ...datos, estado: "en_revision", motivoRechazo: undefined, recibidoEn: "26 jun, 09:40" }
              : c,
          ),
          notificaciones: [
            {
              id: `n-${cuotaId}-${Date.now()}`,
              para: "profesor",
              texto: "Comprobante por revisar",
              detalle: "Alex García · Julio 2024",
              leida: false,
              href: `/profesor/cuotas/${cuotaId}`,
            },
            ...s.notificaciones,
          ],
        })),
      resolverComprobante: (cuotaId, aceptar, motivo) =>
        set((s) => ({
          ...s,
          cuotas: s.cuotas.map((c) =>
            c.id === cuotaId
              ? aceptar
                ? { ...c, estado: "pagada", fechaTexto: "26/06" }
                : { ...c, estado: "rechazada", motivoRechazo: motivo ?? "Revisa el importe y vuelve a enviarlo." }
              : c,
          ),
          notificaciones: [
            {
              id: `n-res-${cuotaId}-${Date.now()}`,
              para: "alumno",
              texto: aceptar ? "Pago aprobado" : "Comprobante rechazado",
              detalle: aceptar ? "Tu cuota de julio quedó registrada" : motivo ?? "Revisa el comprobante y vuelve a enviarlo",
              leida: false,
              href: "/alumno/perfil",
            },
            ...s.notificaciones,
          ],
        })),
      registrarEfectivo: (alumnoId, periodo, fecha) =>
        set((s) => {
          const existe = s.cuotas.find((c) => c.alumnoId === alumnoId && c.periodo === periodo);
          const cuotas: Cuota[] = existe
            ? s.cuotas.map((c) =>
                c === existe ? { ...c, estado: "pagada", medio: "Efectivo", fechaPago: fecha, fechaTexto: fecha.slice(0, 5) } : c,
              )
            : [
                ...s.cuotas,
                {
                  id: `c-${alumnoId}-${periodo}`,
                  alumnoId,
                  periodo,
                  importe: 25000,
                  estado: "pagada",
                  medio: "Efectivo",
                  fechaPago: fecha,
                  fechaTexto: fecha.slice(0, 5),
                },
              ];
          return { ...s, cuotas };
        }),
      marcarAsistencia: (fecha, alumnoId, estado) =>
        set((s) => ({
          ...s,
          asistencias: { ...s.asistencias, [fecha]: { ...(s.asistencias[fecha] ?? {}), [alumnoId]: estado } },
        })),
      guardarAsistencias: (fecha, valores) =>
        set((s) => ({ ...s, asistencias: { ...s.asistencias, [fecha]: valores } })),
      completarEntrenamiento: (dia, minutos) =>
        set((s) => ({
          ...s,
          entrenamientosCompletados: s.entrenamientosCompletados.includes(dia)
            ? s.entrenamientosCompletados
            : [...s.entrenamientosCompletados, dia],
          minutosPorDia: { ...s.minutosPorDia, [dia]: (s.minutosPorDia[dia] ?? 0) + minutos },
        })),
      leerNotificaciones: (rol) =>
        set((s) => ({
          ...s,
          notificaciones: s.notificaciones.map((n) => (n.para === rol ? { ...n, leida: true } : n)),
        })),
      agregarAlumno: (nombre) => set((s) => ({ ...s, alumnosExtra: [...s.alumnosExtra, nombre] })),
      reiniciarDemo: () => set(() => ({ ...estadoInicial() })),
    }),
    [set],
  );

  const value = useMemo<Ctx>(() => ({ state, hidratado, ...acciones }), [state, hidratado, acciones]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp debe usarse dentro de AppProvider");
  return ctx;
}

export function useAlumnos() {
  const { state } = useApp();
  return useMemo(
    () => [
      ...ALUMNOS,
      ...state.alumnosExtra.map((nombre, i) => ({
        id: `nuevo-${i}`,
        nombre,
        numero: String(48 + i).padStart(4, "0"),
        plan: "Plan mensual",
        desde: "junio 2024",
        foco: "Funcional",
        asistenciasSemana: 0,
        tieneRutina: false,
        profesor: "Diego Ruiz",
      })),
    ],
    [state.alumnosExtra],
  );
}
