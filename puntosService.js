import axios from 'axios';

export async function getPuntos(token) {
  const response = await axios.get(
    `${process.env.REACT_APP_API_URL}/puntos`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
