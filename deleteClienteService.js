import axios from 'axios';

const API_URL = 'http://localhost:4000/api';

export async function deleteCliente(clienteId, token) {
  const response = await axios.delete(
    `${API_URL}/clientes/${clienteId}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
