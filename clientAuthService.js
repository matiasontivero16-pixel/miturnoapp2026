import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const registerClient = async (data) => {
  const res = await axios.post(`${API_URL}/clientes/register`, data);
  return res.data;
};

export const loginClient = async (data) => {
  const res = await axios.post(`${API_URL}/clientes/login`, data);
  return res.data;
};
