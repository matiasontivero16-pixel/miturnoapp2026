import React, { useState } from 'react';

function EstilistaForm({ onAdd }) {
  const [form, setForm] = useState({ nombre: '', especialidad: '', horario: '' });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    onAdd(form);
    setForm({ nombre: '', especialidad: '', horario: '' });
  };

  return (
    <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
      <form className="form-admin" onSubmit={handleSubmit} style={{background: 'rgba(20,20,20,0.7)', borderRadius: 12, padding: 24, boxShadow: '0 4px 24px rgba(0,0,0,0.2)', minWidth:320}}>
      <h3 style={{fontSize:'1.3rem', color:'#fff', fontWeight:'bold', marginBottom:8, textShadow:'0 2px 8px #222'}}>Agregar estilista</h3>
      <input
        name="nombre"
        placeholder="Nombre*"
        value={form.nombre}
        onChange={handleChange}
        required
        type="text"
      />
      <input
        name="especialidad"
        placeholder="Especialidad"
        value={form.especialidad}
        onChange={handleChange}
        type="text"
      />
      <input
        name="horario"
        placeholder="Horario"
        value={form.horario}
        onChange={handleChange}
        type="text"
      />
      <button type="submit">Agregar</button>
    </form>
    </div>
  );
}

export default EstilistaForm;
