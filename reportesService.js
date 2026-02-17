import axios from 'axios';

export async function getReportes(token) {
  const response = await axios.get(
    `${process.env.REACT_APP_API_URL}/reportes`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
