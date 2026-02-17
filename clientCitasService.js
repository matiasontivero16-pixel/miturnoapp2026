import axios from 'axios';

export async function addCita(cita, token) {
  const response = await axios.post(
    `${process.env.REACT_APP_API_URL}/citas`,
    cita,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}

export async function deleteCita(id, token) {
  const response = await axios.delete(
    `${process.env.REACT_APP_API_URL}/citas/${id}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
