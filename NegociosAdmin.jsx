import React, { useEffect, useState } from 'react';
import { getNegocios, altaNegocio, bajaNegocio, cambiarPlan, getPagosNegocio, registrarPago } from '../services/negociosService';
import '../modernClientesCitas.css';

function NegociosAdmin() {
  const [negocios, setNegocios] = useState([]);
  const [selected, setSelected] = useState(null);
  const [pagos, setPagos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNegocios();
  }, []);

  const fetchNegocios = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getNegocios();
      setNegocios(res);
    } catch (err) {
      setError('No se pudieron cargar los negocios');
    } finally {
      setLoading(false);
    }
  };

  const verPagos = async (negocio) => {
    setSelected(negocio);
    try {
      const pagos = await getPagosNegocio(negocio.id);
      setPagos(pagos);
    } catch {
      setPagos([]);
    }
  };

  return (
    <>
      <div className="bg-image-clientes-citas" />
      <div className="bg-overlay-clientes-citas" />
      <div className="centered-container-clientes-citas">
        <h1 className="titulo-clientes-citas">Gestión de Negocios</h1>
        {error && <p style={{color:'red',textAlign:'center'}}>{error}</p>}
        <table className="tabla-clientes-citas" style={{marginBottom:32}}>
          <thead>
            <tr><th>ID</th><th>Nombre</th><th>Email</th><th>Plan</th><th>Estado</th><th>Alta</th><th>Vencimiento</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            {negocios.map(n => (
              <tr key={n.id}>
                <td>{n.id}</td>
                <td>{n.nombre}</td>
                <td>{n.email}</td>
                <td>{n.plan}</td>
                <td>{n.estado}</td>
                <td>{n.fecha_alta && n.fecha_alta.substring(0,10)}</td>
                <td>{n.fecha_vencimiento && n.fecha_vencimiento.substring(0,10)}</td>
                <td>
                  <button onClick={() => verPagos(n)} style={{marginRight:6}}>Pagos</button>
                  <button onClick={() => cambiarPlan(n.id, n.plan === 'standard' ? 'premium' : 'standard').then(fetchNegocios)} style={{marginRight:6}}>Cambiar plan</button>
                  <button onClick={() => bajaNegocio(n.id).then(fetchNegocios)}>Baja</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {selected && (
          <div style={{background:'#f5f5f5',padding:24,borderRadius:8}}>
            <h3>Pagos de {selected.nombre}</h3>
            <table style={{width:'100%'}}>
              <thead><tr><th>Monto</th><th>Método</th><th>Fecha</th><th>Estado</th></tr></thead>
              <tbody>
                {pagos.map(p => (
                  <tr key={p.id}><td>${p.monto}</td><td>{p.metodo}</td><td>{p.fecha && p.fecha.substring(0,10)}</td><td>{p.estado}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export default NegociosAdmin;
