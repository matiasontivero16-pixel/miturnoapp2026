import axios from 'axios';

const API_URL = 'http://localhost:4000/api';

export const getClientes = async (token) => {
  const response = await axios.get(`${API_URL}/clientes`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};
