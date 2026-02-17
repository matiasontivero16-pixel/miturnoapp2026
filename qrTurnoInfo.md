# Flujo QR para solicitud de turnos

1. El local muestra un QR que dirige a la URL: https://miturnoapp.com/turno
2. El cliente escanea el QR y accede a la interfaz web para pedir turno.
3. El cliente elige:
   - Día
   - Hora
   - Estilista
   - Servicio
4. El sistema verifica disponibilidad y evita superposición de turnos.
5. El cliente recibe confirmación por WhatsApp.
6. 24hs antes, el sistema envía recordatorio y solicita confirmación por WhatsApp.

## Requisitos técnicos
- Generador de QR (ejemplo: npm qrcode)
- Página web responsive para solicitud de turno
- API backend para validar y registrar turnos
- Integración con WhatsApp (ejemplo: Twilio, Meta API)
