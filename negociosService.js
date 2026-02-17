// Servicios para gestión de negocios y pagos
export async function getNegocios() {
  const res = await fetch('/api/negocios');
  if (!res.ok) throw new Error('Error al obtener negocios');
  return await res.json();
}

export async function altaNegocio(data) {
  const res = await fetch('/api/negocios', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Error al dar de alta negocio');
  return await res.json();
}

export async function bajaNegocio(id) {
  const res = await fetch(`/api/negocios/${id}/baja`, { method: 'PUT' });
  if (!res.ok) throw new Error('Error al dar de baja negocio');
  return await res.json();
}

export async function cambiarPlan(id, plan) {
  const res = await fetch(`/api/negocios/${id}/plan`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ plan })
  });
  if (!res.ok) throw new Error('Error al cambiar plan');
  return await res.json();
}

export async function getPagosNegocio(id) {
  const res = await fetch(`/api/negocios/${id}/pagos`);
  if (!res.ok) throw new Error('Error al obtener pagos');
  return await res.json();
}

export async function registrarPago(id, data) {
  const res = await fetch(`/api/negocios/${id}/pagos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Error al registrar pago');
  return await res.json();
}
