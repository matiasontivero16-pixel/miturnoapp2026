import axios from 'axios';

export async function getResenas(token, params = {}) {
  const response = await axios.get(
    `${process.env.REACT_APP_API_URL}/resenas`,
    { headers: { Authorization: `Bearer ${token}` }, params }
  );
  return response.data;
}

export async function addResena(resena, token) {
  const response = await axios.post(
    `${process.env.REACT_APP_API_URL}/resenas`,
    resena,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
