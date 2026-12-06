# Registro, invitaciones y permisos

## Alumno

1. El acceso público permite iniciar el registro de una cuenta de alumno.
2. Se solicitan nombre, correo, contraseña y confirmación.
3. El usuario acepta los términos y la política de privacidad; el consentimiento se inicia desmarcado en un registro nuevo.
4. La cuenta pasa por la verificación de correo.
5. Tras la confirmación, se muestra el estado de cuenta creada y el acceso al inicio del alumno.

El prototipo incluye una acción explícita de **simular correo verificado**. No se envía un correo real ni se comprueba la propiedad de la dirección.

## Profesor

No existe un registro público que permita elegir libremente el rol Profesor o Administrador.

1. Un administrador inicia una invitación para un correo específico.
2. La invitación concede el rol Profesor, sin selector de rol para el destinatario.
3. El enlace previsto es personal, de un solo uso y con una vigencia de 72 horas.
4. La activación mantiene fijo el correo invitado y permite completar el nombre y crear una contraseña.
5. Un enlace inválido, utilizado, revocado o caducado no debe crear una cuenta ni otorgar un rol.
6. El administrador puede revocar invitaciones pendientes.
7. Un profesor ya activo inicia sesión normalmente; no necesita otra invitación en cada acceso.

El ejemplo de Laura activa una cuenta de profesora y llega a su propio inicio, sin el acceso de gestión de invitaciones que corresponde a administración.

## Requisitos de seguridad para producción

Las etiquetas, los botones ocultos y las transiciones del prototipo **no implementan autorización**. Una app real debe comprobar los permisos en el servidor para cada operación.

- El registro público debe asignar únicamente el rol Alumno desde el servidor, ignorando cualquier rol enviado por el cliente.
- Solo un administrador autenticado y autorizado puede crear o revocar invitaciones del equipo.
- Los tokens de invitación deben ser impredecibles, de uso único, almacenarse de forma segura y validarse con fecha de expiración, correo y rol del destinatario.
- La activación debe consumir el token de forma atómica para evitar su reutilización.
- Los intentos fallidos, las revocaciones y los cambios de permisos requieren trazabilidad y límites de uso.
- Los enlaces y tokens reales no deben registrarse en repositorios ni exponerse a otros usuarios.
- No se debe permitir que un profesor eleve su rol a Administrador.

## Limitación actual

El envío de invitaciones, la verificación de correo, la revocación y la autenticación son simulaciones del diseño. No se generan cuentas, correos ni tokens reales.
