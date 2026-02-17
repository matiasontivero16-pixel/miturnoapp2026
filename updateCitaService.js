import axios from 'axios';

export async function updateCita(citaId, citaData, token) {
  const response = await axios.put(
    `${process.env.REACT_APP_API_URL}/citas/${citaId}`,
    citaData,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
