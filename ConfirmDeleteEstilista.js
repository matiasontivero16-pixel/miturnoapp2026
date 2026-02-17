import React from 'react';

function ConfirmDeleteEstilista({ nombre, onConfirm, onCancel }) {
  return (
    <div>
      <h2>Eliminar Estilista</h2>
      <p>¿Seguro que deseas eliminar a <b>{nombre}</b>? Esta acción no se puede deshacer.</p>
      <button onClick={onConfirm} style={{background:'#e53935',color:'#fff'}}>Eliminar</button>
      <button onClick={onCancel} style={{marginLeft:8}}>Cancelar</button>
    </div>
  );
}

export default ConfirmDeleteEstilista;
