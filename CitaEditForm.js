import React, { useState, useEffect } from 'react';

function CitaEditForm({ cita, clientes, estilistas, servicios, onSave, onCancel }) {
  const [form, setForm] = useState({ cliente_id: '', estilista_id: '', servicio_id: '', fecha: '', estado: '' });

  useEffect(() => {
    if (cita) {
      setForm({
        cliente_id: cita.cliente_id || '',
        estilista_id: cita.estilista_id || '',
        servicio_id: cita.servicio_id || '',
        fecha: cita.fecha || '',
        estado: cita.estado || ''
      });
    }
  }, [cita]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Editar Cita</h2>
      <label>Cliente:
        <select name="cliente_id" value={form.cliente_id} onChange={handleChange} required>
          <option value="">Seleccionar</option>
          {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
        </select>
      </label>
      <label>Estilista:
        <select name="estilista_id" value={form.estilista_id} onChange={handleChange} required>
          <option value="">Seleccionar</option>
          {estilistas.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
        </select>
      </label>
      <label>Servicio:
        <select name="servicio_id" value={form.servicio_id} onChange={handleChange} required>
          <option value="">Seleccionar</option>
          {servicios.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
        </select>
      </label>
      <label>Fecha:
        <input name="fecha" type="datetime-local" value={form.fecha} onChange={handleChange} required />
      </label>
      <label>Estado:
        <input name="estado" value={form.estado} onChange={handleChange} />
      </label>
      <div style={{marginTop:16}}>
        <button type="submit">Guardar</button>
        <button type="button" onClick={onCancel} style={{marginLeft:8}}>Cancelar</button>
      </div>
    </form>
  );
}

export default CitaEditForm;
