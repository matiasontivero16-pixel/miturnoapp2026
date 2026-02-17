import axios from 'axios';

const API_URL = 'http://localhost:4000';

export const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/api/auth/login`, { email, password });
  return response.data;
};
