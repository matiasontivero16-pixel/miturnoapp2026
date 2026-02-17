import React, { useEffect, useState } from 'react';
import { getTurnosQR, generarQR } from '../services/turnosQRService';
import '../modernClientesCitas.css';

function TurnosQRAdmin() {
  const [turnos, setTurnos] = useState([]);
  const [qrUrl, setQrUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTurnos = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('token');
        const res = await getTurnosQR(token);
        setTurnos(res);
        const qr = await generarQR(token);
        setQrUrl(qr.url);
      } catch (err) {
        setError('No se pudieron cargar los turnos QR');
      } finally {
        setLoading(false);
      }
    };
    fetchTurnos();
  }, []);

  return (
    <>
      <div className="bg-image-clientes-citas" />
      <div className="bg-overlay-clientes-citas" />
      <div className="centered-container-clientes-citas">
        <h1 className="titulo-clientes-citas">Gestión de Turnos QR</h1>
        {error && <p style={{color:'red',textAlign:'center'}}>{error}</p>}
        <div style={{textAlign:'center',marginBottom:24}}>
          <b>QR para clientes:</b><br/>
          {qrUrl && <img src={qrUrl} alt="QR Turnos" style={{margin:'16px auto',display:'block',maxWidth:200}} />}
          <button onClick={() => window.open(qrUrl, '_blank')}>Descargar QR</button>
        </div>
        <h3>Turnos solicitados por QR</h3>
        {loading ? <p style={{color:'#fff'}}>Cargando...</p> : (
          <table className="tabla-clientes-citas" style={{marginTop:16}}>
            <thead>
              <tr><th>Cliente</th><th>Fecha</th><th>Estilista</th><th>Servicio</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {turnos.map(t => (
                <tr key={t.id}>
                  <td>{t.cliente}</td>
                  <td>{t.fecha}</td>
                  <td>{t.estilista}</td>
                  <td>{t.servicio}</td>
                  <td>{t.estado}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default TurnosQRAdmin;
