
import React, { useEffect, useState } from 'react';
import { getDashboardAdmin } from '../services/dashboardAdminService';
import '../modernClientesCitas.css';

function DashboardAdmin() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('token');
          const res = await getDashboardAdmin(token);
        setMetrics(res);
      } catch (err) {
        setError('No se pudieron cargar las métricas');
      } finally {
        setLoading(false);
      }
    };
    fetchMetrics();
  }, []);

  return (
    <>
      <div className="bg-image-clientes-citas" />
      <div className="bg-overlay-clientes-citas" />
      <div className="centered-container-clientes-citas">
        <h1 className="titulo-clientes-citas">Dashboard Administrativo</h1>
        {loading && <p style={{textAlign:'center', color:'#fff'}}>Cargando...</p>}
        {error && <p style={{color:'red',textAlign:'center'}}>{error}</p>}
        {metrics && (
          <>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:32, flexWrap:'wrap', color:'#222'}}>
              <div><b>Citas agendadas:</b> {metrics.citasAgendadas}</div>
              <div><b>Citas completadas:</b> {metrics.citasCompletadas}</div>
              <div><b>Ingresos totales:</b> ${metrics.ingresosTotales}</div>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:32, flexWrap:'wrap', color:'#222'}}>
              <div><b>Clientes nuevos:</b> {metrics.clientesNuevos}</div>
              <div><b>Clientes recurrentes:</b> {metrics.clientesRecurrentes}</div>
              <div><b>Cupones activos:</b> {metrics.cuponesActivos}</div>
            </div>
            <div style={{marginBottom:32, color:'#222'}}>
              <b>Servicios más solicitados:</b>
              <ul>
                {metrics.serviciosPopulares.map(s => (
                  <li key={s.id}>{s.nombre} ({s.cantidad})</li>
                ))}
              </ul>
            </div>
            <div style={{marginBottom:32, color:'#222'}}>
              <b>Estilistas con más citas:</b>
              <ul>
                {metrics.estilistasTop.map(e => (
                  <li key={e.id}>{e.nombre} ({e.citas})</li>
                ))}
              </ul>
            </div>
            <div style={{textAlign:'center',marginBottom:16}}>
              <button style={{marginRight:12}}>Exportar a Excel</button>
              <button>Ver Reportes</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default DashboardAdmin;
