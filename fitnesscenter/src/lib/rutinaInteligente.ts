import { EJERCICIOS } from "./exercises";
import type { CategoriaId, Nivel } from "./exercises";
import { nuevoUid } from "./data";
import type { ItemRutina, PreferenciasRutina, Rutina, SesionRutina } from "./types";

export const MATERIALES = ["Barra · Mancuernas · Banco", "Gimnasio completo", "Mancuernas y banco"] as const;
export const ENFOQUES = ["Tren superior + inferior equilibrado", "Más tren superior", "Más tren inferior y glúteos"] as const;
export const NIVELES: Nivel[] = ["Inicial", "Intermedio", "Avanzado"];

type Foco = "Superior" | "Inferior" | "Core";
const POOLS: Record<string, Record<Foco, string[]>> = {
  "Barra · Mancuernas · Banco": {
    Superior: ["001", "013", "055", "064", "068", "006", "057"],
    Inferior: ["019", "041", "027", "037", "033", "026", "025"],
    Core: ["073", "076", "077", "079", "087", "078", "075"],
  },
  "Gimnasio completo": {
    Superior: ["001", "010", "055", "012", "064", "068", "007"],
    Inferior: ["023", "030", "029", "037", "033", "051", "052"],
    Core: ["078", "086", "084", "073", "079", "076", "087"],
  },
  "Mancuernas y banco": {
    Superior: ["002", "013", "055", "064", "071", "006", "057"],
    Inferior: ["019", "026", "027", "042", "034", "038", "025"],
    Core: ["073", "076", "087", "079", "077", "088", "075"],
  },
};

/** Nombres cortos usados en el diseño para la propuesta por defecto. */
const NOMBRE_CORTO: Record<string, string> = { "055": "Press de hombro", "064": "Curl de bíceps", "068": "Extensión de tríceps" };

const ESQUEMAS: Record<PreferenciasRutina["objetivo"], [number, number, number][]> = {
  Fuerza: [[4, 10, 90], [3, 12, 75], [3, 10, 75], [3, 12, 60], [3, 12, 60], [3, 10, 60], [3, 12, 60]],
  Músculo: [[4, 12, 75], [4, 12, 75], [3, 12, 60], [3, 15, 60], [3, 15, 60], [3, 12, 60], [3, 15, 45]],
  Resistencia: [[3, 15, 45], [3, 15, 45], [3, 20, 45], [3, 20, 30], [3, 15, 30], [3, 20, 30], [3, 15, 30]],
};

const CARGA: Record<string, number> = { "001": 20, "013": 12, "055": 8, "064": 6, "068": 10 };

const permitido = (n: Nivel, tope: Nivel) => NIVELES.indexOf(n) <= NIVELES.indexOf(tope);

function crearItem(id: string, idx: number, p: PreferenciasRutina): ItemRutina {
  const ej = EJERCICIOS.find((e) => e.id === id)!;
  const [series, reps, descanso] = ESQUEMAS[p.objetivo][idx % 7];
  const usaCarga = !/colchoneta|peso corporal|pared|sin material/i.test(ej.material);
  return {
    uid: nuevoUid(),
    ejercicioId: id,
    nombre: NOMBRE_CORTO[id] && p.material === MATERIALES[0] ? NOMBRE_CORTO[id] : ej.nombre,
    series,
    reps,
    kg: usaCarga ? (CARGA[id] ?? 10) : null,
    descanso,
  };
}

function focosPara(dias: number, enfoque: string): { dia: string; foco: Foco }[] {
  const base: { dia: string; foco: Foco }[] = {
    2: [{ dia: "Lun", foco: "Superior" as Foco }, { dia: "Jue", foco: "Inferior" as Foco }],
    3: [{ dia: "Lun", foco: "Superior" as Foco }, { dia: "Mié", foco: "Inferior" as Foco }, { dia: "Vie", foco: "Core" as Foco }],
    4: [{ dia: "Lun", foco: "Superior" as Foco }, { dia: "Mar", foco: "Inferior" as Foco }, { dia: "Jue", foco: "Superior" as Foco }, { dia: "Vie", foco: "Inferior" as Foco }],
    5: [{ dia: "Lun", foco: "Superior" as Foco }, { dia: "Mar", foco: "Inferior" as Foco }, { dia: "Mié", foco: "Core" as Foco }, { dia: "Jue", foco: "Superior" as Foco }, { dia: "Vie", foco: "Inferior" as Foco }],
  }[Math.min(5, Math.max(2, dias))]!;
  if (enfoque.includes("superior")) return base.map((b, i) => (i % 2 === 1 && b.foco === "Inferior" && i > 1 ? { ...b, foco: "Superior" as Foco } : b));
  if (enfoque.includes("inferior")) return base.map((b, i) => (i === 3 && b.foco === "Superior" ? { ...b, foco: "Inferior" as Foco } : b));
  return base;
}

export function generarRutina(p: PreferenciasRutina, asignadaPor = "Tú"): Rutina {
  const pool = POOLS[p.material] ?? POOLS[MATERIALES[0]];
  const cantidad = Math.min(7, Math.max(3, Math.round(p.minutos / 10)));
  const sesiones: SesionRutina[] = focosPara(p.frecuencia, p.enfoque).map(({ dia, foco }) => {
    const ids = pool[foco].filter((id) => permitido(EJERCICIOS.find((e) => e.id === id)!.nivel, p.experiencia)).slice(0, cantidad);
    return { dia, foco, items: ids.map((id, i) => crearItem(id, i, p)) };
  });
  return {
    nombre: sesiones[0] ? `Tren ${sesiones[0].foco.toLowerCase() === "core" ? "central" : sesiones[0].foco.toLowerCase()}` : "Mi rutina",
    objetivo: `${p.objetivo} · ${p.frecuencia} días por semana`,
    semana: "01 / 08",
    diasPorSemana: p.frecuencia,
    nivel: p.experiencia.toLowerCase(),
    asignadaPor,
    duracion: p.minutos,
    grupo: p.objetivo,
    items: sesiones[0]?.items ?? [],
    sesiones,
  };
}

/** Sustituye un ejercicio por otro de la misma categoría y nivel permitido. */
export function alternativa(item: ItemRutina, usados: string[], nivel: Nivel): ItemRutina {
  const actual = EJERCICIOS.find((e) => e.id === item.ejercicioId);
  const cat: CategoriaId = actual?.categoria ?? "pecho-espalda";
  const candidatos = EJERCICIOS.filter((e) => e.categoria === cat && permitido(e.nivel, nivel) && !usados.includes(e.id));
  const sig = candidatos.find((e) => e.id > (actual?.id ?? "")) ?? candidatos[0];
  if (!sig) return item;
  return { ...item, ejercicioId: sig.id, nombre: sig.nombre };
}

export function itemDesdeEjercicio(id: string, p?: Partial<ItemRutina>): ItemRutina {
  const ej = EJERCICIOS.find((e) => e.id === id)!;
  return { uid: nuevoUid(), ejercicioId: id, nombre: ej.nombre, series: 3, reps: 12, kg: /colchoneta|peso corporal|pared|sin material/i.test(ej.material) ? null : 10, descanso: 60, ...p };
}
