

import React, { useState } from 'react';
import { addCita } from '../services/addCitaService';


function CitaForm({ clientes, estilistas, servicios }) {
  const [clienteId, setClienteId] = useState('');
  const [estilistaId, setEstilistaId] = useState('');
  const [servicioId, setServicioId] = useState('');
  const [fecha, setFecha] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [sugerencias, setSugerencias] = useState([]);

  // Permite reintentar automáticamente al hacer clic en una sugerencia
  const handleSubmit = async (e, fechaSugerida = null) => {
    if (e) e.preventDefault();
    setSugerencias([]);
    const fechaIntento = fechaSugerida || fecha;
    if (!clienteId || !estilistaId || !servicioId || !fechaIntento) {
      setError('Todos los campos son obligatorios');
      setSuccess(null);
      return;
    }
    setError(null);
    try {
      await addCita({ cliente_id: clienteId, estilista_id: estilistaId, servicio_id: servicioId, fecha: fechaIntento });
      setSuccess('Cita agendada correctamente');
      setClienteId('');
      setEstilistaId('');
      setServicioId('');
      setFecha('');
    } catch (err) {
      if (err.response && err.response.status === 409 && err.response.data.sugerencias) {
        setError('El turno ya está reservado. Sugerencias de horarios:');
        setSugerencias(err.response.data.sugerencias);
      } else {
        setError('No se pudo agendar la cita');
      }
      setSuccess(null);
    }
  };

  return (
    <div style={{display:'flex',justifyContent:'center',width:'100%'}}>
      <form className="form-admin" onSubmit={handleSubmit} style={{background: 'rgba(20,20,20,0.7)', borderRadius: 12, padding: 24, boxShadow: '0 4px 24px rgba(0,0,0,0.2)', minWidth:320}}>
      <h3 style={{fontSize:'1.3rem', color:'#fff', fontWeight:'bold', marginBottom:8, textShadow:'0 2px 8px #222'}}>Agendar cita</h3>
      <select
        value={clienteId}
        onChange={e => setClienteId(e.target.value)}
        required
        style={{ fontSize: '1.25rem', padding: '14px 18px', margin: '0 10px 18px 0', borderRadius: 10, border: '1.5px solid #b0bec5', minWidth: 220, boxSizing: 'border-box', background:'#f7f9fa', marginBottom: 18 }}
      >
        <option value="">Seleccionar cliente</option>
        {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
      </select>
      <select
        value={estilistaId}
        onChange={e => setEstilistaId(e.target.value)}
        required
        style={{ fontSize: '1.25rem', padding: '14px 18px', margin: '0 10px 18px 0', borderRadius: 10, border: '1.5px solid #b0bec5', minWidth: 220, boxSizing: 'border-box', background:'#f7f9fa', marginBottom: 18 }}
      >
        <option value="">Seleccionar estilista</option>
        {estilistas.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
      </select>
      <select
        value={servicioId}
        onChange={e => setServicioId(e.target.value)}
        required
        style={{ fontSize: '1.25rem', padding: '14px 18px', margin: '0 10px 18px 0', borderRadius: 10, border: '1.5px solid #b0bec5', minWidth: 220, boxSizing: 'border-box', background:'#f7f9fa', marginBottom: 18 }}
      >
        <option value="">Seleccionar servicio</option>
        {servicios.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
      </select>
      <input
        type="datetime-local"
        value={fecha}
        onChange={e => setFecha(e.target.value)}
        required
        style={{ fontSize: '1.25rem', padding: '14px 18px', margin: '0 10px 18px 0', borderRadius: 10, border: '1.5px solid #b0bec5', minWidth: 220, boxSizing: 'border-box', background:'#f7f9fa', marginBottom: 18 }}
      />
      <button type="submit" style={{ fontSize: '1.25rem', padding: '14px 32px', borderRadius: 10, background: 'linear-gradient(90deg, #3949ab 60%, #1a237e 100%)', color: '#fff', border: 'none', fontWeight: 'bold', cursor: 'pointer', transition: 'background 0.2s, transform 0.15s, box-shadow 0.15s', boxShadow: '0 2px 8px rgba(57,73,171,0.10)', marginTop: 10 }}>Guardar cita</button>
      {error && <p style={{color:'red'}}>{error}</p>}
      {sugerencias.length > 0 && (
        <div style={{marginTop:8, color:'#fff'}}>
          <ul style={{paddingLeft:18}}>
            {sugerencias.map((s, i) => (
              <li key={i} style={{cursor:'pointer', textDecoration:'underline', color:'#90caf9'}}
                  onClick={() => {
                    setFecha(s.slice(0,16));
                    handleSubmit(null, s);
                  }}
              >{new Date(s).toLocaleString()} (Click para agendar)</li>
            ))}
          </ul>
        </div>
      )}
    </form>
    </div>
  );
}

export default CitaForm;
