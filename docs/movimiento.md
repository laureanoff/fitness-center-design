# Movimiento y microinteracciones

## Criterio

Movimiento breve, suave y funcional, sin destellos ni bucles decorativos persistentes. Mantener la lectura, el foco y el contraste de la identidad azul/magenta.

## Comportamientos creados en Figma

- **Saludo:** entrada por palabras con desplazamiento vertical sutil y aparición progresiva, aproximadamente 0,55 s.
- **Encabezado de inicio:** aparición y desplazamiento suave.
- **Barra semanal:** crecimiento horizontal hasta su valor de diseño, aproximadamente 0,85 s.
- **Gráfico de actividad:** crecimiento de las barras desde la base, con un pequeño desfase; final en aproximadamente 0,95 s.
- **Importes y pesos:** aparición y escala sutil hasta el tamaño de reposo. No son contadores numéricos conectados a datos.
- **Notificaciones:** entrada de la tarjeta y oscilación breve de la campana, con retorno a reposo.
- **Botones:** variantes Normal, Hover y Pulsado en azul y magenta. El estado pulsado reduce ligeramente la superficie y oscurece el tono; transición de 100 ms. Hover usa 160 ms.
- **Recarga:** dos estados de actualización de Inicio y Progreso, con contenido atenuado e indicador giratorio. El prototipo regresa automáticamente a la pantalla de origen tras 0,8 s.
- **Navegación:** transiciones breves de disolución en los recorridos conectados.

## Alcance

Parte del movimiento utiliza las animaciones editables de Figma y parte utiliza interacciones y variantes nativas del prototipo. Los snapshots JSON documentan su configuración, pero no la ejecutan fuera de Figma.

No se ha implementado una recarga de datos de servidor, un reloj real, una animación de valores financieros en tiempo real ni un sistema de notificaciones conectado.

## Recomendaciones para la app real

- Respetar las preferencias del sistema de movimiento reducido.
- Evitar animar datos críticos de forma que se interprete un valor incorrecto.
- No depender exclusivamente de movimiento, color o sonido para comunicar un estado.
- Mantener los controles disponibles y evitar bucles de carga sin salida o sin explicación.
- Asociar las animaciones de progreso a operaciones reales; no simular acreditaciones de pagos.
