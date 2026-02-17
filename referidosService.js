import axios from 'axios';

export async function getCodigoReferido(token) {
  const response = await axios.get(
    `${process.env.REACT_APP_API_URL}/clientes/codigo-referido`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
}
