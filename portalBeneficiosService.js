// Servicio para obtener beneficios del cliente
export async function getBeneficiosCliente(token) {
  const res = await fetch('/api/beneficios-cliente', {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error('Error al obtener beneficios');
  return await res.json();
}
export async function canjearDescuento(descuentoId, token) {
  const res = await fetch('/api/beneficios-cliente/canjear', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ descuentoId })
  });
  if (!res.ok) throw new Error('Error al canjear descuento');
  return await res.json();
}
