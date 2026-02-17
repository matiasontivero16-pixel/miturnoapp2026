import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { addCita } from '../services/addCitaService';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const AgendarCitaQR = () => {
  const query = useQuery();
  const [status, setStatus] = useState('pending');
  const [msg, setMsg] = useState('');
  const [sugerencias, setSugerencias] = useState([]);

  useEffect(() => {
    const cliente_id = query.get('cliente');
    const servicio_id = query.get('servicio');
    const estilista_id = query.get('estilista');
    const fecha = query.get('fecha');
    if (!cliente_id || !servicio_id || !estilista_id || !fecha) {
      setStatus('error');
      setMsg('Faltan datos en el enlace QR.');
      return;
    }
    const agendar = async () => {
      try {
        await addCita({ cliente_id, servicio_id, estilista_id, fecha });
        setStatus('ok');
        setMsg('¡Cita agendada correctamente!');
      } catch (err) {
        if (err.response && err.response.status === 409 && err.response.data.sugerencias) {
          setStatus('sugerencias');
          setMsg('El turno ya está reservado. Sugerencias de horarios:');
          setSugerencias(err.response.data.sugerencias);
        } else {
          setStatus('error');
          setMsg('No se pudo agendar la cita.');
        }
      }
    };
    agendar();
    // eslint-disable-next-line
  }, []);

  const reintentar = (nuevaFecha) => {
    setMsg('Reintentando...');
    setSugerencias([]);
    setStatus('pending');
    addCita({
      cliente_id: query.get('cliente'),
      servicio_id: query.get('servicio'),
      estilista_id: query.get('estilista'),
      fecha: nuevaFecha
    })
      .then(() => {
        setStatus('ok');
        setMsg('¡Cita agendada correctamente!');
      })
      .catch(err => {
        if (err.response && err.response.status === 409 && err.response.data.sugerencias) {
          setStatus('sugerencias');
          setMsg('El turno ya está reservado. Sugerencias de horarios:');
          setSugerencias(err.response.data.sugerencias);
        } else {
          setStatus('error');
          setMsg('No se pudo agendar la cita.');
        }
      });
  };

  return (
    <div className="centered-container-clientes-citas" style={{marginTop:40, minHeight:300, textAlign:'center'}}>
      <h2>Agendar cita por QR</h2>
      {status === 'pending' && <p>Procesando...</p>}
      {msg && <p style={{color: status === 'ok' ? 'lightgreen' : status === 'error' ? 'red' : '#fff'}}>{msg}</p>}
      {status === 'sugerencias' && sugerencias.length > 0 && (
        <ul style={{marginTop:12, color:'#fff'}}>
          {sugerencias.map((s, i) => (
            <li key={i} style={{cursor:'pointer', textDecoration:'underline', color:'#90caf9'}}
                onClick={() => reintentar(s)}>
              {new Date(s).toLocaleString()} (Click para agendar)
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AgendarCitaQR;
