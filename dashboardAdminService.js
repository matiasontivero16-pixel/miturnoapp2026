// Servicio para obtener métricas del panel administrativo
export async function getDashboardAdmin(token) {
  const res = await fetch('/api/dashboard-admin', {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error('Error al obtener métricas');
  return await res.json();
}
