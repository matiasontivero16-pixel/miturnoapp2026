import React, { useState, useEffect } from 'react';

function EstilistaEditForm({ estilista, onSave, onCancel }) {
  const [form, setForm] = useState({ nombre: '', especialidad: '', horario: '' });

  useEffect(() => {
    if (estilista) {
      setForm({
        nombre: estilista.nombre || '',
        especialidad: estilista.especialidad || '',
        horario: estilista.horario || ''
      });
    }
  }, [estilista]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Editar Estilista</h2>
      <label>Nombre:
        <input name="nombre" value={form.nombre} onChange={handleChange} required />
      </label>
      <label>Especialidad:
        <input name="especialidad" value={form.especialidad} onChange={handleChange} />
      </label>
      <label>Horario:
        <input name="horario" value={form.horario} onChange={handleChange} />
      </label>
      <div style={{marginTop:16}}>
        <button type="submit">Guardar</button>
        <button type="button" onClick={onCancel} style={{marginLeft:8}}>Cancelar</button>
      </div>
    </form>
  );
}

export default EstilistaEditForm;
