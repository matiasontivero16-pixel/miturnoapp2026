import axios from 'axios';

export async function getServicios(token) {
  const response = await axios.get(
    `${process.env.REACT_APP_API_URL}/servicios`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}

export async function addServicio(servicio, token) {
  const response = await axios.post(
    `${process.env.REACT_APP_API_URL}/servicios`,
    servicio,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
