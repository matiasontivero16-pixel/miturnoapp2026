import React, { useState, useEffect } from 'react';

function ServicioEditForm({ servicio, onSave, onCancel }) {
  const [form, setForm] = useState({ nombre: '', descripcion: '', precio: '', duracion: '' });

  useEffect(() => {
    if (servicio) {
      setForm({
        nombre: servicio.nombre || '',
        descripcion: servicio.descripcion || '',
        precio: servicio.precio || '',
        duracion: servicio.duracion || ''
      });
    }
  }, [servicio]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Editar Servicio</h2>
      <label>Nombre:
        <input name="nombre" value={form.nombre} onChange={handleChange} required />
      </label>
      <label>Descripción:
        <input name="descripcion" value={form.descripcion} onChange={handleChange} />
      </label>
      <label>Precio:
        <input name="precio" value={form.precio} onChange={handleChange} required />
      </label>
      <label>Duración:
        <input name="duracion" value={form.duracion} onChange={handleChange} required />
      </label>
      <div style={{marginTop:16}}>
        <button type="submit">Guardar</button>
        <button type="button" onClick={onCancel} style={{marginLeft:8}}>Cancelar</button>
      </div>
    </form>
  );
}

export default ServicioEditForm;
