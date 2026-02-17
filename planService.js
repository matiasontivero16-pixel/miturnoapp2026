// Servicio para gestión de plan del negocio (admin)
import axios from 'axios';

export async function getMiPlan(token) {
  const res = await axios.get('/api/negocios/mi-plan', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
}

export async function upgradePlan(nuevoPlan, token) {
  const res = await axios.post('/api/negocios/upgrade-plan', { plan: nuevoPlan }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
}
