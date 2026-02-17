import React, { useState, useEffect } from 'react';

function ClienteEditForm({ cliente, onSave, onCancel }) {
  const [form, setForm] = useState({ nombre: '', telefono: '', email: '' });

  useEffect(() => {
    if (cliente) {
      setForm({
        nombre: cliente.nombre || '',
        telefono: cliente.telefono || '',
        email: cliente.email || ''
      });
    }
  }, [cliente]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div style={{display:'flex',justifyContent:'center',alignItems:'center',minHeight:'80vh'}}>
      <form className="form-admin" onSubmit={handleSubmit} style={{background: 'rgba(20,20,20,0.7)', borderRadius: 12, padding: 24, boxShadow: '0 4px 24px rgba(0,0,0,0.2)', minWidth:320}}>
      <h2 style={{ color: '#222' }}>Editar Cliente</h2>
      <input
        name="nombre"
        placeholder="Nombre*"
        value={form.nombre}
        onChange={handleChange}
        required
        type="text"
        style={{ color: '#111', background: '#fff' }}
      />
      <input
        name="telefono"
        placeholder="Teléfono*"
        value={form.telefono}
        onChange={handleChange}
        type="tel"
        style={{ color: '#111', background: '#fff' }}
      />
      <input
        name="email"
        placeholder="Email (opcional)"
        value={form.email}
        onChange={handleChange}
        type="email"
        style={{ color: '#111', background: '#fff' }}
      />
      <div style={{marginTop:16}}>
        <button type="submit" style={{
          fontSize: '1.15rem',
          padding: '10px 24px',
          borderRadius: 5,
          background: '#1a237e',
          color: '#fff',
          border: 'none',
          fontWeight: 'bold',
          cursor: 'pointer',
          marginRight: 8
        }}>Guardar</button>
        <button type="button" onClick={onCancel} style={{marginLeft:8}}>Cancelar</button>
      </div>
    </form>
    </div>
  );
}

export default ClienteEditForm;
