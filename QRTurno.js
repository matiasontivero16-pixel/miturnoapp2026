import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';

function QRTurno() {
  // URL de la página de turnos
  const url = 'https://miturnoapp.com/turno'; // Cambia por tu dominio real o localhost para pruebas
  return (
    <div style={{textAlign:'center',marginTop:40}}>
      <h3 style={{fontSize:'1.3rem', color:'#fff', fontWeight:'bold', marginBottom:8, textShadow:'0 2px 8px #222'}}>Escanea para pedir tu turno</h3>
      <QRCodeCanvas value={url} size={220} />
      <p style={{marginTop:16}}>{url}</p>
    </div>
  );
}

export default QRTurno;
