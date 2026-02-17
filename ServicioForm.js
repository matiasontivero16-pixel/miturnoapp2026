import React, { useState } from 'react';

function ServicioForm({ onAdd }) {
  const [form, setForm] = useState({ nombre: '', descripcion: '', precio: '', duracion: '' });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    onAdd(form);
    setForm({ nombre: '', descripcion: '', precio: '', duracion: '' });
  };

  return (
    <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
      <form className="form-admin" onSubmit={handleSubmit} style={{background: 'rgba(20,20,20,0.7)', borderRadius: 12, padding: 24, boxShadow: '0 4px 24px rgba(0,0,0,0.2)', minWidth:320}}>
      <h3 style={{fontSize:'1.3rem', color:'#fff', fontWeight:'bold', marginBottom:8, textShadow:'0 2px 8px #222'}}>Agregar servicio</h3>
      <input
        name="nombre"
        placeholder="Nombre*"
        value={form.nombre}
        onChange={handleChange}
        required
        type="text"
      />
      <input
        name="descripcion"
        placeholder="Descripción"
        value={form.descripcion}
        onChange={handleChange}
        type="text"
      />
      <input
        name="precio"
        placeholder="Precio*"
        value={form.precio}
        onChange={handleChange}
        required
        type="number"
      />
      <input
        name="duracion"
        placeholder="Duración*"
        value={form.duracion}
        onChange={handleChange}
        required
        type="text"
      />
      <button type="submit">Agregar</button>
    </form>
    </div>
  );
}

export default ServicioForm;
