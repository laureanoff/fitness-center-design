# Alcance y estado del producto

## Objetivo

Centralizar la experiencia del alumno y la gestión del gimnasio Fitness Center, con una identidad azul y magenta y superficies translúcidas tipo liquid glass.

## Diseñado

### Alumno
- Inicio personalizado y resumen semanal.
- Rutina con ejercicios, series, repeticiones y cargas.
- Biblioteca de 108 ejercicios explicados, organizada en seis categorías.
- Preferencias para una rutina inteligente: objetivo, nivel, frecuencia, duración, material y limitaciones.
- Propuesta editable, con cambio de ejercicios y guardado personal.
- Calendario de clases y estados de reserva.
- Progreso, actividad semanal y mejores marcas.
- Cronómetro de sesión, vueltas y temporizador de descanso.
- Perfil, profesor asignado, historial de cuotas y envío de comprobantes.
- Alta de alumno, consentimiento y recorrido de verificación de correo.

### Profesor y administración
- Panel general, alumnos y ficha individual.
- Seguimiento de actividad, asistencias y marcas.
- Creación, edición y asignación de rutinas.
- Registro de asistencias.
- Cobros en efectivo por registro manual.
- Aviso de comprobantes recibidos, revisión, aceptación y rechazo con motivo.
- Gestión de invitaciones de profesores solo para administración.

## Interactividad y movimiento

El documento de Figma contiene conexiones nativas para parte de los recorridos, estados de botones y recargas simuladas. Hay movimiento editable en saludos, barras, gráficos, importes, cargas y notificaciones. No debe confundirse esta demostración con un sistema conectado a datos reales.

## No implementado como servicio

| Función | Estado actual | Necesario en producción |
| --- | --- | --- |
| Registro y acceso | Formularios y recorrido de prototipo | Identidad, sesiones y recuperación de cuenta |
| Verificación de correo | Paso simulado y explícito | Envío real, token de un uso y caducidad |
| Roles de equipo | Diseño de invitaciones y separación visual | Autorización comprobada en servidor |
| Rutina inteligente | Preferencias y propuesta de ejemplo | Motor de selección, validaciones y revisión profesional |
| Relojes | Estados visuales de cronómetro y descanso | Medición real del tiempo, pausa, reinicio y persistencia |
| Comprobantes | Formulario y estados de revisión | Almacenamiento privado, validación y permisos |
| Acreditación de cuotas | Estados de aprobación/rechazo | Registro transaccional, auditoría e idempotencia |
| Notificaciones | Avisos y estados del prototipo | Entrega real, lectura y preferencias del usuario |
| Clases y asistencias | Datos de ejemplo | Persistencia, concurrencia, cupos y trazabilidad |

## Datos de ejemplo

Los ejemplos incluyen Alex García, Diego Ruiz y Laura Pérez. Las cuotas de $25.000 y las fechas de 2024 son ilustrativas. No deben utilizarse para facturación real ni asumirse como tarifas oficiales.

## Fuente de verdad

El diseño nativo permanece en Figma: https://www.figma.com/design/JnwnvUa9mgYe5CaQhT2wxE?node-id=0-1 . Los snapshots exportados documentan el estado del diseño, pero no constituyen una copia nativa completa ni una aplicación ejecutable.
