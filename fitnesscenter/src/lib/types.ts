export type Rol = "alumno" | "profesor";

export interface Sesion {
  rol: Rol;
  nombre: string;
  email: string;
}

export type CategoriaClase = "Fuerza" | "Cardio" | "Mindful";

export interface Clase {
  id: string;
  dia: number; // 24..30 (junio 2024)
  hora: string;
  nombre: string;
  etiqueta: string;
  categoria: CategoriaClase;
  duracion: number;
  sala: string;
  profesor: string;
  plazasLibres: number;
  reservada: boolean;
}

export interface ItemRutina {
  uid: string;
  ejercicioId?: string;
  nombre: string;
  series: number;
  reps: number;
  kg: number | null;
  descanso: number; // segundos
}

export interface SesionRutina {
  dia: string; // Lun, Mar...
  foco: string; // Superior, Inferior...
  items: ItemRutina[];
}

export interface Rutina {
  nombre: string;
  objetivo: string;
  semana: string; // "03 / 08"
  diasPorSemana: number;
  nivel: string;
  asignadaPor: string;
  duracion: number;
  grupo: string;
  items: ItemRutina[];
  sesiones?: SesionRutina[];
}

export type EstadoCuota = "por_pagar" | "en_revision" | "rechazada" | "pagada";

export interface Cuota {
  id: string;
  alumnoId: string;
  periodo: string;
  importe: number;
  estado: EstadoCuota;
  medio?: string;
  fechaPago?: string; // dd/mm/yyyy
  fechaTexto?: string; // "05/06"
  vencimiento?: string;
  comprobante?: { nombre: string; detalle: string };
  nota?: string;
  motivoRechazo?: string;
  recibidoEn?: string;
}

export interface Alumno {
  id: string;
  nombre: string;
  numero: string;
  plan: string;
  desde: string;
  foco: string;
  asistenciasSemana: number;
  tieneRutina: boolean;
  profesor: string;
}

export type Asistencia = "presente" | "ausente" | null;

export interface PreferenciasRutina {
  objetivo: "Fuerza" | "Músculo" | "Resistencia";
  experiencia: "Inicial" | "Intermedio" | "Avanzado";
  frecuencia: number;
  minutos: number;
  material: string;
  enfoque: string;
  notas: string;
}

export interface Notificacion {
  id: string;
  para: Rol;
  texto: string;
  detalle?: string;
  leida: boolean;
  href?: string;
}
