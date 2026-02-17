import axios from 'axios';

const API_URL = 'http://localhost:4000/api';

export const getCitas = async () => {
  const response = await axios.get(`${API_URL}/citas`);
  return response.data;
};
