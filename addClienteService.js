import axios from 'axios';

const API_URL = 'http://localhost:4000/api';

export const addCliente = async (cliente) => {
  const response = await axios.post(`${API_URL}/clientes`, cliente);
  return response.data;
};
