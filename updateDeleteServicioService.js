import axios from 'axios';

export async function updateServicio(servicioId, servicioData, token) {
  const response = await axios.put(
    `${process.env.REACT_APP_API_URL}/servicios/${servicioId}`,
    servicioData,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}

export async function deleteServicio(servicioId, token) {
  const response = await axios.delete(
    `${process.env.REACT_APP_API_URL}/servicios/${servicioId}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
