import axios from 'axios';

export async function getDashboard(token) {
  const response = await axios.get(
    `${process.env.REACT_APP_API_URL}/dashboard`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
