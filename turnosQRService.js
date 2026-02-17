// Servicio para turnos QR
export async function getTurnosQR(token) {
  const res = await fetch('/api/turnos?origen=qr', {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error('Error al obtener turnos QR');
  return await res.json();
}

export async function generarQR(token) {
  const res = await fetch('/api/turnos/qr', {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error('Error al generar QR');
  return await res.json();
}
