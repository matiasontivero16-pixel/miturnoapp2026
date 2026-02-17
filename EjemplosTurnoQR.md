# Ejemplos de flujo y mensajes para turnos QR

## 1. Mensaje de confirmación por WhatsApp

"Hola {nombre}, tu turno para {servicio} con {estilista} el día {fecha} a las {hora} ha sido confirmado. ¡Te esperamos!"

## 2. Mensaje de recordatorio 24hs antes

"Recordatorio: Mañana tienes tu turno para {servicio} con {estilista} a las {hora}. Por favor responde 'SI' para confirmar o 'NO' para cancelar."

## 3. Mensaje de cancelación

"Tu turno para {servicio} ha sido cancelado. Si deseas reprogramar, escanea el QR nuevamente."

---

## 4. Ejemplo de prueba de la funcionalidad

- Abre la página /turno (TurnoQRPage.js) en el navegador.
- Completa los campos y solicita el turno.
- Simula la confirmación en pantalla.
- Para probar WhatsApp, configura las credenciales de Twilio y usa el servicio whatsappService.js en el backend.
- Puedes hacer una petición POST al endpoint de turnos y verificar que se envía el mensaje.

### Ejemplo de petición POST (con fetch):

```js
fetch('http://localhost:4000/api/turnos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    servicio_id: 1,
    estilista_id: 2,
    fecha: '2026-02-04',
    hora: '15:00',
    telefono: '+5491122334455',
    nombre: 'Matias'
  })
})
```

Esto debería crear el turno y disparar el mensaje de WhatsApp si está configurado.
