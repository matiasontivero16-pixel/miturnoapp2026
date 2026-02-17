import React, { useState } from 'react';

function ResenaForm({ citaId, onSubmit }) {
  const [calificacion, setCalificacion] = useState(5);
  const [comentario, setComentario] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit({ cita_id: citaId, calificacion, comentario });
    setCalificacion(5);
    setComentario('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Dejar Reseña</h2>
      <label>Calificación:
        <select value={calificacion} onChange={e => setCalificacion(Number(e.target.value))}>
          {[5,4,3,2,1].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </label>
      <label>Comentario:
        <textarea value={comentario} onChange={e => setComentario(e.target.value)} />
      </label>
      <button type="submit">Enviar</button>
    </form>
  );
}

export default ResenaForm;
