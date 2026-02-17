import axios from 'axios';

export async function updateEstilista(estilistaId, estilistaData, token) {
  const response = await axios.put(
    `${process.env.REACT_APP_API_URL}/estilistas/${estilistaId}`,
    estilistaData,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}

export async function deleteEstilista(estilistaId, token) {
  const response = await axios.delete(
    `${process.env.REACT_APP_API_URL}/estilistas/${estilistaId}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
