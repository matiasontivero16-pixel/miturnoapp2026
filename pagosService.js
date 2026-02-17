import axios from 'axios';

export async function registrarPago(pago, token) {
  const response = await axios.post(
    `${process.env.REACT_APP_API_URL}/pagos`,
    pago,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
