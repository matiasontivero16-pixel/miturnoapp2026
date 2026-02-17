import axios from 'axios';

export async function deleteCita(citaId, token) {
  const response = await axios.delete(
    `${process.env.REACT_APP_API_URL}/citas/${citaId}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
