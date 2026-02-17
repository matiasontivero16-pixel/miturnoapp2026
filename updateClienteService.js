import axios from 'axios';

const API_URL = 'http://localhost:4000/api';

export async function updateCliente(clienteId, clienteData, token) {
  const response = await axios.put(
    `${API_URL}/clientes/${clienteId}`,
    clienteData,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
