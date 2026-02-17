import React from 'react';

function ConfirmDelete({ nombre, onConfirm, onCancel }) {
  return (
    <div>
      <h2 style={{ color: '#222' }}>Eliminar Cliente</h2>
      <p style={{ color: '#222' }}>¿Seguro que deseas eliminar a <b>{nombre}</b>? Esta acción no se puede deshacer.</p>
      <button onClick={onConfirm} style={{background:'#e53935',color:'#fff'}}>Eliminar</button>
      <button onClick={onCancel} style={{marginLeft:8}}>Cancelar</button>
    </div>
  );
}

export default ConfirmDelete;
