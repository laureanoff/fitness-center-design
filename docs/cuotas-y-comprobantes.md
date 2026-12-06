# Cuotas y comprobantes

## Pago en efectivo

El alumno abona en recepción. El profesor registra manualmente alumno, período, importe y fecha, con medio **Efectivo**. Esta vía no requiere que el alumno cargue un comprobante.

## Pago por un medio no efectivo

1. El alumno selecciona el período de cuota y el medio de pago: transferencia, billetera o depósito.
2. Informa fecha e importe y adjunta un comprobante PDF, JPG o PNG. La interfaz propone un límite de 10 MB.
3. Puede añadir una nota y enviar a revisión.
4. El envío queda **En revisión**. Enviar un archivo no acredita la cuota ni confirma que se recibió el dinero.
5. El profesor recibe un aviso y abre el comprobante y los datos del envío.
6. Comprueba importe, fecha y destinatario contra el movimiento efectivamente recibido.

## Aprobación

- Aceptar registra el cobro y marca la cuota como pagada.
- El registro conserva alumno, período, importe, medio, fecha del pago, aprobador y vínculo con el comprobante.
- El alumno recibe una notificación de aprobación y ve la cuota en su historial.
- No debe crearse un segundo cobro por volver a pulsar la acción o reprocesar el mismo envío.

## Rechazo

- El profesor debe indicar un motivo y un mensaje claro sobre lo que debe corregirse.
- Rechazar no registra un cobro y la cuota sigue pendiente.
- El alumno recibe una notificación con el motivo.
- Puede reemplazar el archivo y enviarlo nuevamente para revisión.
- El envío original y las decisiones deben conservarse en un historial de auditoría.

## Estados del diseño

`Por pagar → En revisión → Pagada`

`En revisión → Rechazado → Nuevo envío → En revisión`

Los estados de aprobación y rechazo son alternativas de un mismo recorrido, no cobros simultáneos. El ejemplo conserva junio pagado y utiliza julio para la nueva solicitud de Alex.

## Requisitos para producción

Almacenamiento privado de comprobantes, control de acceso por propietario y rol, validación de tipo y tamaño, análisis seguro de adjuntos, comprobación de importes y períodos, transacciones idempotentes, auditoría y notificaciones reales. No confiar en un comprobante como prueba suficiente de ingreso de fondos.

El prototipo no mueve dinero, no sube documentos a un servicio real y no acredita pagos reales.
