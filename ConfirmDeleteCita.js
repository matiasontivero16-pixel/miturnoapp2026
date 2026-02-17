import React from 'react';

function ConfirmDeleteCita({ cliente, fecha, onConfirm, onCancel }) {
  return (
    <div>
      <h2>Eliminar Cita</h2>
      <p>¿Seguro que deseas eliminar la cita de <b>{cliente}</b> para el {fecha}? Esta acción no se puede deshacer.</p>
      <button onClick={onConfirm} style={{background:'#e53935',color:'#fff'}}>Eliminar</button>
      <button onClick={onCancel} style={{marginLeft:8}}>Cancelar</button>
    </div>
  );
}

export default ConfirmDeleteCita;
