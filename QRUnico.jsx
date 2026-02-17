import React, { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

const QRUnico = () => {
  const url = 'http://localhost:3000/agendar-cita';
  const qrRef = useRef();

  const handleDownload = () => {
    const canvas = qrRef.current.querySelector('canvas');
    const urlImg = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = urlImg;
    a.download = 'qr-agendar-cita.png';
    a.click();
  };

  return (
    <div style={{textAlign:'center',marginTop:40}}>
      <h2>QR Único para Agendar Citas</h2>
      <div style={{margin:'24px auto'}} ref={qrRef}>
        <QRCodeCanvas value={url} size={220} />
      </div>
      <button onClick={handleDownload} style={{marginBottom:16, padding:'8px 24px', background:'#3949ab', color:'#fff', border:'none', borderRadius:8, fontWeight:'bold', cursor:'pointer'}}>Descargar QR</button>
      <div>
        <b>Enlace universal:</b>
        <div style={{wordBreak:'break-all',margin:'8px auto',maxWidth:400}}>{url}</div>
        <p style={{marginTop:16, color:'#90caf9'}}>
          Escanea este QR para agendar una cita desde cualquier dispositivo.<br/>
          El usuario completará sus datos en la web.
        </p>
      </div>
    </div>
  );
};

export default QRUnico;
