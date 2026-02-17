import React, { useEffect, useState } from 'react';
import { getBeneficiosCliente, canjearDescuento } from '../services/portalBeneficiosService';

function PortalBeneficiosCliente() {
  const [beneficios, setBeneficios] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [canjeando, setCanjeando] = useState(false);

  const fetchBeneficios = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const res = await getBeneficiosCliente(token);
      setBeneficios(res);
    } catch (err) {
      setError('No se pudieron cargar los beneficios');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBeneficios();
  }, []);

  const handleCanjear = async (descuentoId) => {
    setCanjeando(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await canjearDescuento(descuentoId, token);
      await fetchBeneficios();
    } catch (err) {
      setError('No se pudo canjear el descuento');
    } finally {
      setCanjeando(false);
    }
  };

  return (
    <div style={{maxWidth:400,margin:'40px auto',background:'#fff',borderRadius:12,padding:24,boxShadow:'0 4px 24px rgba(0,0,0,0.1)'}}>
      <h2 style={{textAlign:'center'}}>Mis Beneficios</h2>
      {loading && <p style={{textAlign:'center'}}>Cargando...</p>}
      {error && <p style={{color:'red',textAlign:'center'}}>{error}</p>}
      {beneficios && (
        <>
          <div style={{marginBottom:24}}>
            <b>Puntos acumulados:</b> {beneficios.puntos}
          </div>
          <div style={{marginBottom:24}}>
            <b>Descuentos disponibles:</b>
            <ul>
              {beneficios.descuentos.map(d => (
                <li key={d.id} style={{color: d.canjeado ? '#aaa' : '#3949ab'}}>
                  {d.descripcion} {d.canjeado ? '(Canjeado)' : (
                    <button style={{marginLeft:8}} disabled={canjeando} onClick={() => handleCanjear(d.id)}>
                      {canjeando ? 'Canjeando...' : 'Canjear'}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <b>Referidos:</b> {beneficios.referidos}
          </div>
        </>
      )}
    </div>
  );
}

export default PortalBeneficiosCliente;
