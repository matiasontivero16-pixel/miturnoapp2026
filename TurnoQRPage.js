import React, { useState } from 'react';

// Simulación de datos
const servicios = [
  { id: 1, nombre: 'Corte de pelo' },
  { id: 2, nombre: 'Barba' },
  { id: 3, nombre: 'Color' }
];
const estilistas = [
  { id: 1, nombre: 'Juan' },
  { id: 2, nombre: 'Pedro' }
];

function TurnoQRPage() {
  const [form, setForm] = useState({ servicio: '', estilista: '', fecha: '', hora: '' });
  const [confirmado, setConfirmado] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.servicio || !form.estilista || !form.fecha || !form.hora) {
      setError('Todos los campos son obligatorios');
      return;
    }
    setError('');
    try {
      // Simulación de teléfono y nombre
      const telefono = prompt('Ingrese su número de WhatsApp (ej: +5491122334455):');
      const nombre = prompt('Ingrese su nombre:');
      const res = await fetch('http://localhost:4000/api/turnos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          servicio_id: form.servicio,
          estilista_id: form.estilista,
          fecha: form.fecha,
          hora: form.hora,
          telefono,
          nombre
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al registrar turno');
      setConfirmado(true);
    } catch (err) {
      setError(err.message);
    }
  };

  if (confirmado) {
    return <div style={{textAlign:'center',marginTop:40}}><h2>¡Turno solicitado!</h2><p>Recibirás la confirmación por WhatsApp.</p></div>;
  }

  return (
    <div style={{maxWidth:400,margin:'40px auto',background:'#fff',borderRadius:12,padding:24,boxShadow:'0 4px 24px rgba(0,0,0,0.1)'}}>
      <h2 style={{textAlign:'center'}}>Solicitar turno</h2>
      <form onSubmit={handleSubmit}>
        <label>Servicio:<br/>
          <select name="servicio" value={form.servicio} onChange={handleChange} required>
            <option value="">Seleccionar</option>
            {servicios.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
          </select>
        </label>
        <br/>
        <label>Estilista:<br/>
          <select name="estilista" value={form.estilista} onChange={handleChange} required>
            <option value="">Seleccionar</option>
            {estilistas.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
          </select>
        </label>
        <br/>
        <label>Día:<br/>
          <input type="date" name="fecha" value={form.fecha} onChange={handleChange} required />
        </label>
        <br/>
        <label>Hora:<br/>
          <input type="time" name="hora" value={form.hora} onChange={handleChange} required />
        </label>
        <br/>
        <button type="submit" style={{marginTop:16,padding:'10px 24px',background:'#3949ab',color:'#fff',border:'none',borderRadius:8,fontWeight:'bold'}}>Solicitar turno</button>
        {error && <p style={{color:'red'}}>{error}</p>}
      </form>
    </div>
  );
}

export default TurnoQRPage;
