import '../modernClientesCitas.css';
import React, { useEffect, useState } from 'react';
import { getCupones } from '../services/cuponesService';

function CuponesPage() {
  const [cupones, setCupones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCupones = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('token');
        const data = await getCupones(token);
        setCupones(data);
      } catch (err) {
        setError('No se pudieron cargar los cupones');
      } finally {
        setLoading(false);
      }
    };
    fetchCupones();
  }, []);

  return (
    <>
      <div className="bg-image-clientes-citas" />
      <div className="bg-overlay-clientes-citas" />
      <div className="centered-container-clientes-citas">
        <h1 className="titulo-clientes-citas">Mis Cupones</h1>
        {loading && <p style={{color:'#fff'}}>Cargando...</p>}
        {error && <p style={{color:'red'}}>{error}</p>}
        {!loading && !error && (
          <table className="tabla-clientes-citas">
            <thead>
              <tr>
                <th>Código</th>
                <th>Descuento</th>
                <th>Válido hasta</th>
              </tr>
            </thead>
            <tbody>
              {cupones.length === 0 ? (
                <tr><td colSpan="3">No tienes cupones disponibles</td></tr>
              ) : (
                cupones.map(cupon => (
                  <tr key={cupon.id}>
                    <td>{cupon.codigo}</td>
                    <td>{cupon.descuento}%</td>
                    <td>{cupon.valido_hasta ? new Date(cupon.valido_hasta).toLocaleDateString() : '-'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default CuponesPage;
