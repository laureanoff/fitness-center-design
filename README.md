# Fitness Center

Diseño y prototipo de una app de gimnasio para alumnos, profesores y administración.

> **Estado:** diseño de producto y prototipo de Figma. Este repositorio no contiene una app de producción ni un backend. Las cuentas, los cobros, las invitaciones, las notificaciones, la generación de rutinas y los relojes no son servicios reales.

## Diseño original

[Abrir el diseño completo en Figma](https://www.figma.com/design/JnwnvUa9mgYe5CaQhT2wxE?node-id=0-1)

El documento de Figma sigue siendo la fuente editable y la referencia visual del proyecto. El repositorio reúne el contenido exportado, el catálogo de ejercicios, las referencias de las pantallas, los datos del prototipo y la documentación de los flujos. Los snapshots JSON son una referencia de traspaso, no un archivo nativo `.fig` ni una importación reversible garantizada.

## Contenido

- [`design/screens/`](design/screens/): snapshots del contenido de las pantallas y de su interactividad y movimiento.
- [`design/screen-index.json`](design/screen-index.json): índice de las 45 raíces de diseño: pantallas, estados y conjunto de componentes.
- [`design/tokens.json`](design/tokens.json): colores, tipografía, espaciado y estilo visual de referencia.
- [`data/exercises/`](data/exercises/): 108 ejercicios únicos en seis categorías, con técnica, material, nivel y precauciones.
- [`assets/fitness-center-logo.svg`](assets/fitness-center-logo.svg): logo PNG transparente original, embebido sin redibujarlo ni perder píxeles dentro de un contenedor SVG.
- [`assets/logo-metadata.json`](assets/logo-metadata.json): procedencia y verificación del logo.
- [`docs/producto.md`](docs/producto.md): alcance y estado de implementación.
- [`docs/acceso-y-permisos.md`](docs/acceso-y-permisos.md): registro de alumnos e invitaciones de profesores.
- [`docs/cuotas-y-comprobantes.md`](docs/cuotas-y-comprobantes.md): carga, revisión, aprobación y rechazo de pagos.
- [`docs/movimiento.md`](docs/movimiento.md): criterio de animación y comportamiento del prototipo.

## Perfiles

**Alumno:** inicio, rutina, biblioteca, propuesta de rutina inteligente, clases, progreso, perfil, cuotas y comprobantes.

**Profesor:** seguimiento de alumnos, asistencias, rutinas personalizadas, revisión de comprobantes y registro manual de efectivo.

**Administrador:** además de la gestión del gimnasio, invitaciones personales de profesores, vencimiento y revocación. El rol no se elige libremente durante el registro público.

## Biblioteca

| Categoría | Ejercicios |
| --- | ---: |
| Pecho y espalda | 18 |
| Piernas | 18 |
| Glúteos y cadera | 18 |
| Hombros y brazos | 18 |
| Core | 18 |
| Cardio y movilidad | 18 |
| **Total** | **108** |

Las explicaciones son contenido conceptual de entrenamiento. Deben ser revisadas por profesionales antes de utilizarlas como prescripción individual. No sustituyen una evaluación profesional ni una indicación médica.

## Para evaluar la experiencia

Abre el documento de Figma para ver el diseño visual y ejecutar los recorridos conectados del prototipo. Las animaciones editables se conservan allí. Una captura o un snapshot JSON no reproduce por sí solo el movimiento ni las interacciones nativas.

## Pendiente para una app real

Autenticación, verificación real del correo, autorización en servidor, invitaciones con tokens seguros, persistencia, almacenamiento privado de comprobantes, revisión transaccional de pagos, notificaciones, temporizadores reales y motor de recomendación de rutinas. Consulta [el estado del producto](docs/producto.md).

Todos los nombres, importes, fechas, correos y registros mostrados son ejemplos del diseño. No son cuentas reales ni acreditan cobros.
