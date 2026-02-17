import axios from 'axios';

export async function pagarCita(citaId, token) {
  // Simulación: en real, aquí se llamaría a un endpoint que inicia el pago (ej: Stripe Checkout Session)
  const response = await axios.post(
    `${process.env.REACT_APP_API_URL}/pagos/checkout`,
    { citaId },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
