import axios from 'axios';

export async function getCupones(token) {
  const response = await axios.get(
    `${process.env.REACT_APP_API_URL}/cupones`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
