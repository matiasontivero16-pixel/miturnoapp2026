
import React, { useEffect, useState } from 'react';
import '../modernClientesCitas.css';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from 'recharts';
import jsPDF from 'jspdf';
import { getReportes } from '../services/reportesService';

function ReportesPage() {
    const exportPDF = () => {
      const doc = new jsPDF();
      doc.text('Reporte MiTurnoApp', 10, 10);
      let y = 20;
      if (data) {
        doc.text('Ventas:', 10, y);
        y += 6;
        data.ventas.forEach(v => {
          doc.text(`${v.mes}: $${parseFloat(v.total).toFixed(2)}`, 10, y);
          y += 6;
        });
        y += 6;
        doc.text('Servicios más solicitados:', 10, y);
        y += 6;
        data.servicios.forEach(s => {
          doc.text(`${s.nombre}: ${s.cantidad}`, 10, y);
          y += 6;
        });
      }
      doc.save('reporte-miturnoapp.pdf');
    };
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [desde, setDesde] = useState('');
  const [hasta, setHasta] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      let res;
      if (desde && hasta) {
        res = await getReportes(token, desde, hasta);
      } else {
        res = await getReportes(token);
      }
      setData(res);
    } catch (err) {
      setError('Error al cargar los reportes');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-image-clientes-citas" />
      <div className="bg-overlay-clientes-citas" />
      <div className="centered-container-clientes-citas">
        <h1 className="titulo-clientes-citas">Reportes</h1>
        <div style={{marginBottom:24, textAlign:'center'}}>
          <label style={{fontWeight:500}}>Desde: <input type="date" value={desde} onChange={e => setDesde(e.target.value)} style={{marginLeft:8}} /></label>
          <label style={{marginLeft:24, fontWeight:500}}>Hasta: <input type="date" value={hasta} onChange={e => setHasta(e.target.value)} style={{marginLeft:8}} /></label>
          <button style={{marginLeft:24, padding:'8px 18px', background:'#3949ab', color:'#fff', border:'none', borderRadius:8, fontWeight:'bold', cursor:'pointer'}} onClick={fetchData}>Filtrar</button>
        </div>
        {loading && <p style={{textAlign:'center', color:'#fff'}}>Cargando...</p>}
        {error && <p style={{color:'red', textAlign:'center'}}>{error}</p>}
        {data && (
          <div>
            <button style={{marginBottom:24, float:'right', padding:'8px 18px', background:'#222', color:'#fff', border:'none', borderRadius:8, fontWeight:'bold', cursor:'pointer'}} onClick={exportPDF}>Exportar PDF</button>
            <div style={{fontWeight:'bold', fontSize:18, margin:'24px 0 8px 0'}}>Ventas</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data.ventas} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#3949ab" name="Total" />
              </BarChart>
            </ResponsiveContainer>
            <div style={{overflowX:'auto'}}>
              <table className="tabla-clientes-citas" style={{width:'100%',minWidth:320,marginTop:12,marginBottom:24}}>
                <thead><tr style={{background:'#e3e6f5'}}><th>Mes</th><th>Total</th></tr></thead>
                <tbody>
                  {data.ventas.map(v => (
                    <tr key={v.mes}><td>{v.mes}</td><td>${parseFloat(v.total).toFixed(2)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{fontWeight:'bold', fontSize:18, margin:'24px 0 8px 0'}}>Servicios más solicitados</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data.servicios} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nombre" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="cantidad" fill="#f48fb1" name="Cantidad" />
              </BarChart>
            </ResponsiveContainer>
            <div style={{overflowX:'auto'}}>
              <table className="tabla-clientes-citas" style={{width:'100%',minWidth:320,marginTop:12,marginBottom:24}}>
                <thead><tr style={{background:'#fbe9f7'}}><th>Servicio</th><th>Cantidad</th></tr></thead>
                <tbody>
                  {data.servicios.map(s => (
                    <tr key={s.nombre}><td>{s.nombre}</td><td>{s.cantidad}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{fontWeight:'bold', fontSize:18, margin:'24px 0 8px 0'}}>Clientes frecuentes</div>
            <table className="tabla-clientes-citas" style={{width:'100%',minWidth:320,marginTop:12,marginBottom:24}}>
              <thead><tr style={{background:'#e0f7fa'}}><th>Cliente</th><th>Cantidad de citas</th></tr></thead>
              <tbody>
                {data.clientes.map(c => (
                  <tr key={c.nombre}><td>{c.nombre}</td><td>{c.cantidad}</td></tr>
                ))}
              </tbody>
            </table>
            <div style={{fontWeight:'bold', fontSize:18, margin:'24px 0 8px 0'}}>Estilistas destacados</div>
            <table className="tabla-clientes-citas" style={{width:'100%',minWidth:320,marginTop:12,marginBottom:24}}>
              <thead><tr style={{background:'#ede7f6'}}><th>Estilista</th><th>Citas</th></tr></thead>
              <tbody>
                {data.estilistas && data.estilistas.map(e => (
                  <tr key={e.nombre}><td>{e.nombre}</td><td>{e.citas}</td></tr>
                ))}
              </tbody>
            </table>
            <div style={{fontWeight:'bold', fontSize:18, margin:'24px 0 8px 0'}}>Fidelización</div>
            <ul style={{background:'#f5f5f5',borderRadius:8,padding:16}}>
              <li>Puntos otorgados: <b>{data.fidelizacion && data.fidelizacion.puntos_otorgados}</b></li>
              <li>Puntos canjeados: <b>{data.fidelizacion && data.fidelizacion.puntos_canjeados}</b></li>
              <li>Referidos: <b>{data.fidelizacion && data.fidelizacion.referidos}</b></li>
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

const cardStyle = {
  background: 'rgba(255,255,255,0.95)',
  borderRadius: 16,
  boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
  padding: '5vw',
  marginBottom: '8vw',
  maxWidth: '98vw',
  margin: '6vw auto',
  boxSizing: 'border-box',
};
const titleStyle = {
  background: 'rgba(0,0,0,0.9)',
  color: 'white',
  padding: '1vw 2vw',
  borderRadius: 8,
  textAlign: 'center',
  fontWeight: 'bold',
};

const sectionTitle = {
  fontWeight: 'bold',
  fontSize: 18,
  margin: '24px 0 8px 0',
};

export default ReportesPage;

