import axios from 'axios';

export async function enviarRecordatorio(telefono, mensaje, token) {
  const response = await axios.get(
    `${process.env.REACT_APP_API_URL}/whatsapp`,
    { headers: { Authorization: `Bearer ${token}` }, params: { telefono, mensaje } }
  );
  return response.data;
}
