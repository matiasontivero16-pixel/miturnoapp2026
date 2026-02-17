import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';

export const addCita = async (cita, token) => {
  const response = await axios.post(`${API_URL}/citas`, cita, {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
  return response.data;
};
