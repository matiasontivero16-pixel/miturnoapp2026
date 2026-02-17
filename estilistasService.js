import axios from 'axios';

export async function getEstilistas(token) {
  const response = await axios.get(
    `${process.env.REACT_APP_API_URL}/estilistas`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}

export async function addEstilista(estilista, token) {
  const response = await axios.post(
    `${process.env.REACT_APP_API_URL}/estilistas`,
    estilista,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
