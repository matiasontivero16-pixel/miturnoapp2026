import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

const QRGenerador = () => {
  const [cliente, setCliente] = useState('1');
  const [servicio, setServicio] = useState('2');
  const [estilista, setEstilista] = useState('3');
  const [fecha, setFecha] = useState('2026-02-16T15:00');

  const url = `http://localhost:3000/agendar-cita?cliente=${cliente}&servicio=${servicio}&estilista=${estilista}&fecha=${fecha}`;

  return (
    <div style={{textAlign:'center',marginTop:40}}>
      <h2>Generar QR para agendar cita</h2>
      <div style={{margin:'24px auto'}}>
        <QRCodeCanvas value={url} size={220} />
      </div>
      <div style={{marginBottom:16}}>
        <input value={cliente} onChange={e=>setCliente(e.target.value)} placeholder="Cliente ID" style={{margin:4}} />
        <input value={servicio} onChange={e=>setServicio(e.target.value)} placeholder="Servicio ID" style={{margin:4}} />
        <input value={estilista} onChange={e=>setEstilista(e.target.value)} placeholder="Estilista ID" style={{margin:4}} />
        <input value={fecha} onChange={e=>setFecha(e.target.value)} type="datetime-local" style={{margin:4}} />
      </div>
      <div>
        <b>Enlace generado:</b>
        <div style={{wordBreak:'break-all',margin:'8px auto',maxWidth:400}}>{url}</div>
      </div>
    </div>
  );
};

export default QRGenerador;
