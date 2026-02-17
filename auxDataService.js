import axios from 'axios';

const API_URL = 'http://localhost:4000/api';

export const getEstilistas = async () => {
  const response = await axios.get(`${API_URL}/estilistas`);
  return response.data;
};

export const getServicios = async () => {
  const response = await axios.get(`${API_URL}/servicios`);
  return response.data;
};
