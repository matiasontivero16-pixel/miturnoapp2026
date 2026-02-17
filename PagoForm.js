import React, { useState } from 'react';

function PagoForm({ citaId, monto, onPagar }) {
  const [metodo, setMetodo] = useState('efectivo');
  const [cupon, setCupon] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    onPagar({ cita_id: citaId, metodo, monto, cupon_codigo: cupon });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registrar Pago</h2>
      <div>
        <label>Monto: <b>${monto}</b></label>
      </div>
      <div>
        <label>Método:
          <select value={metodo} onChange={e => setMetodo(e.target.value)}>
            <option value="efectivo">Efectivo</option>
            <option value="tarjeta">Tarjeta</option>
            <option value="mp">MercadoPago</option>
          </select>
        </label>
      </div>
      <div>
        <label>Cupón de descuento:
          <input value={cupon} onChange={e => setCupon(e.target.value)} placeholder="Código de cupón" />
        </label>
      </div>
      <button type="submit">Pagar</button>
    </form>
  );
}

export default PagoForm;
