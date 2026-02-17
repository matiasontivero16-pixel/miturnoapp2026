import React, { useState } from 'react';

function ClienteForm({ onAdd }) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !telefono.trim()) {
      setError('Nombre y teléfono son obligatorios');
      return;
    }
    setError(null);
    onAdd({ nombre, telefono, email });
    setNombre('');
    setTelefono('');
    setEmail('');
  };

  return (
    <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
      <form className="form-agregar-cliente" onSubmit={handleSubmit} style={{background: 'rgba(20,20,20,0.7)', borderRadius: 12, padding: 24, boxShadow: '0 4px 24px rgba(0,0,0,0.2)', minWidth:320}}>
      <h3 style={{fontSize:'1.3rem', color:'#fff', fontWeight:'bold', marginBottom:8, textShadow:'0 2px 8px #222'}}>Agregar cliente</h3>
      <input
        type="text"
        placeholder="Nombre*"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        required
      />
      <input
        type="tel"
        placeholder="Teléfono*"
        value={telefono}
        onChange={e => setTelefono(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email (opcional)"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <button type="submit" style={{
        background: '#3949ab',
        color: '#fff',
        fontSize: '1.25rem',
        padding: '14px 24px',
        borderRadius: 10,
        border: 'none',
        fontWeight: 'bold',
        cursor: 'pointer'
      }}>Guardar</button>
      {error && <p style={{color:'red'}}>{error}</p>}
    </form>
    </div>
  );
}

export default ClienteForm;
