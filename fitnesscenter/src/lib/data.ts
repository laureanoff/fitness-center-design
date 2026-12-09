import { EJERCICIOS } from "./exercises";
import type { Alumno, Clase, Cuota, Notificacion, PreferenciasRutina, Rutina } from "./types";

/** El diseño es una demo con fecha fija: miércoles 26 de junio de 2024. */
export const HOY = 26;
export const DIAS_SEMANA = [
  { letra: "L", dia: 24 },
  { letra: "M", dia: 25 },
  { letra: "X", dia: 26 },
  { letra: "J", dia: 27 },
  { letra: "V", dia: 28 },
  { letra: "S", dia: 29 },
  { letra: "D", dia: 30 },
];
export const NOMBRE_DIA: Record<number, string> = {
  24: "Lunes",
  25: "Martes",
  26: "Miércoles",
  27: "Jueves",
  28: "Viernes",
  29: "Sábado",
  30: "Domingo",
};

export const ALUMNO_ACTUAL = "alex";
export const PROFESOR_ACTUAL = "Diego Ruiz";

export const ALUMNOS: Alumno[] = [
  { id: "alex", nombre: "Alex García", numero: "0042", plan: "Plan mensual", desde: "marzo 2024", foco: "Fuerza", asistenciasSemana: 2, tieneRutina: true, profesor: "Diego Ruiz" },
  { id: "ana", nombre: "Ana López", numero: "0043", plan: "Plan mensual", desde: "enero 2024", foco: "Pilates", asistenciasSemana: 3, tieneRutina: true, profesor: "Laura Martín" },
  { id: "bruno", nombre: "Bruno Díaz", numero: "0044", plan: "Plan mensual", desde: "febrero 2024", foco: "Funcional", asistenciasSemana: 1, tieneRutina: true, profesor: "Pablo Gil" },
  { id: "camila", nombre: "Camila Torres", numero: "0045", plan: "Plan mensual", desde: "abril 2024", foco: "Fuerza", asistenciasSemana: 2, tieneRutina: true, profesor: "Diego Ruiz" },
  { id: "lucia", nombre: "Lucía Pérez", numero: "0046", plan: "Plan mensual", desde: "mayo 2024", foco: "Pilates", asistenciasSemana: 0, tieneRutina: false, profesor: "Laura Martín" },
  { id: "martin", nombre: "Martín Rojas", numero: "0047", plan: "Plan mensual", desde: "marzo 2024", foco: "Fuerza", asistenciasSemana: 3, tieneRutina: true, profesor: "Diego Ruiz" },
];

const mk = (dia: number, hora: string, nombre: string, etiqueta: string, categoria: Clase["categoria"], duracion: number, sala: string, profesor: string, plazasLibres: number, reservada = false): Clase => ({
  id: `${dia}-${hora}`,
  dia,
  hora,
  nombre,
  etiqueta,
  categoria,
  duracion,
  sala,
  profesor,
  plazasLibres,
  reservada,
});

export const CLASES_INICIALES: Clase[] = [
  mk(24, "09:00", "Fuerza total", "ENTRENAMIENTO FUNCIONAL", "Fuerza", 50, "Sala 01", "Pablo Gil", 7),
  mk(24, "18:30", "Pilates flow", "MOVILIDAD Y CONTROL", "Mindful", 45, "Sala 02", "Laura Martín", 5, true),
  mk(25, "17:00", "HIIT energy", "ALTA INTENSIDAD", "Cardio", 45, "Sala 01", "Diego Ruiz", 4, true),
  mk(25, "19:00", "Yoga mindful", "RESPIRACIÓN Y EQUILIBRIO", "Mindful", 60, "Sala 02", "Laura Martín", 9),
  mk(26, "17:00", "HIIT energy", "ALTA INTENSIDAD", "Cardio", 45, "Sala 01", "Diego Ruiz", 6),
  mk(26, "18:30", "Pilates flow", "MOVILIDAD Y CONTROL", "Mindful", 45, "Sala 02", "Laura Martín", 4, true),
  mk(26, "19:30", "Fuerza total", "ENTRENAMIENTO FUNCIONAL", "Fuerza", 50, "Sala 01", "Pablo Gil", 8),
  mk(27, "08:30", "Spinning", "CARDIO EN GRUPO", "Cardio", 45, "Sala 03", "Pablo Gil", 10),
  mk(27, "18:30", "Pilates flow", "MOVILIDAD Y CONTROL", "Mindful", 45, "Sala 02", "Laura Martín", 6),
  mk(27, "19:30", "Fuerza total", "ENTRENAMIENTO FUNCIONAL", "Fuerza", 50, "Sala 01", "Pablo Gil", 7),
  mk(28, "17:00", "HIIT energy", "ALTA INTENSIDAD", "Cardio", 45, "Sala 01", "Diego Ruiz", 8),
  mk(28, "18:30", "Pilates flow", "MOVILIDAD Y CONTROL", "Mindful", 45, "Sala 02", "Laura Martín", 3),
  mk(29, "10:00", "Fuerza total", "ENTRENAMIENTO FUNCIONAL", "Fuerza", 50, "Sala 01", "Pablo Gil", 9),
  mk(29, "11:30", "Yoga mindful", "RESPIRACIÓN Y EQUILIBRIO", "Mindful", 60, "Sala 02", "Laura Martín", 10),
  mk(30, "10:00", "Pilates flow", "MOVILIDAD Y CONTROL", "Mindful", 45, "Sala 02", "Laura Martín", 12),
];

const uid = () => Math.random().toString(36).slice(2, 9);
const item = (nombre: string, series: number, reps: number, kg: number | null, descanso: number, ejercicioId?: string) => ({
  uid: uid(),
  nombre,
  series,
  reps,
  kg,
  descanso,
  ejercicioId,
});

export const RUTINA_ALEX: Rutina = {
  nombre: "Tren superior",
  objetivo: "Fuerza · 4 días por semana",
  semana: "03 / 08",
  diasPorSemana: 4,
  nivel: "intermedio",
  asignadaPor: "Diego Ruiz",
  duracion: 50,
  grupo: "Fuerza",
  items: [
    item("Press de banca", 4, 10, 20, 90, "001"),
    item("Remo con mancuerna", 3, 12, 12, 75, "013"),
    item("Press de hombro", 3, 10, 8, 75),
    item("Curl de bíceps", 3, 12, 6, 60),
    item("Extensión de tríceps", 3, 12, 10, 60),
  ],
};

export const CUOTAS_INICIALES: Cuota[] = [
  { id: "c-alex-jul", alumnoId: "alex", periodo: "Julio 2024", importe: 25000, estado: "por_pagar", vencimiento: "10 jul" },
  { id: "c-alex-jun", alumnoId: "alex", periodo: "Junio 2024", importe: 25000, estado: "pagada", medio: "Transferencia", fechaTexto: "05/06", fechaPago: "05/06/2024" },
  { id: "c-alex-may", alumnoId: "alex", periodo: "Mayo 2024", importe: 25000, estado: "pagada", medio: "Pagada", fechaTexto: "03/05", fechaPago: "03/05/2024" },
  { id: "c-alex-abr", alumnoId: "alex", periodo: "Abril 2024", importe: 25000, estado: "pagada", medio: "Pagada", fechaTexto: "04/04", fechaPago: "04/04/2024" },
  { id: "c-ana-jun", alumnoId: "ana", periodo: "Junio 2024", importe: 25000, estado: "pagada", medio: "Efectivo", fechaTexto: "05 jun", fechaPago: "05/06/2024" },
  { id: "c-bruno-jun", alumnoId: "bruno", periodo: "Junio 2024", importe: 25000, estado: "por_pagar", vencimiento: "10 jun" },
  { id: "c-camila-jun", alumnoId: "camila", periodo: "Junio 2024", importe: 25000, estado: "pagada", medio: "Transferencia", fechaTexto: "04 jun", fechaPago: "04/06/2024" },
  { id: "c-lucia-jun", alumnoId: "lucia", periodo: "Junio 2024", importe: 25000, estado: "por_pagar", vencimiento: "10 jun" },
  { id: "c-martin-jun", alumnoId: "martin", periodo: "Junio 2024", importe: 25000, estado: "pagada", medio: "Efectivo", fechaTexto: "06 jun", fechaPago: "06/06/2024" },
];

export const NOTIFICACIONES_INICIALES: Notificacion[] = [
  { id: "n1", para: "alumno", texto: "Reserva confirmada", detalle: "Pilates flow · hoy 18:30", leida: false, href: "/alumno/clases" },
  { id: "n2", para: "alumno", texto: "Tu cuota de julio vence el 10", detalle: "Envía tu comprobante cuando pagues", leida: false, href: "/alumno/comprobante" },
  { id: "n3", para: "profesor", texto: "8 cuotas pendientes", detalle: "Revisar vencimientos de junio", leida: false, href: "/profesor/cuotas" },
];

export const PREFERENCIAS_INICIALES: PreferenciasRutina = {
  objetivo: "Fuerza",
  experiencia: "Intermedio",
  frecuencia: 4,
  minutos: 50,
  material: "Barra · Mancuernas · Banco",
  enfoque: "Tren superior + inferior equilibrado",
  notas: "",
};

export const importe = (n: number) => "$" + n.toLocaleString("es-AR");

export const ejercicioPorId = (id: string) => EJERCICIOS.find((e) => e.id === id);
export const nuevoUid = uid;
