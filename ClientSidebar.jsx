import React from 'react';
import { Link } from 'react-router-dom';
import './ClientSidebar.css';

function ClientSidebar() {
  return (
    <nav className="sidebar">
      <h2>👤 Cliente</h2>
      <ul>
        <li><Link to="/cliente/dashboard">🏠 Inicio</Link></li>
        <li><Link to="/cliente/citas">📅 Mis Citas</Link></li>
        <li><Link to="/cliente/puntos">⭐ Mis Puntos</Link></li>
        <li><Link to="/cliente/cupones">🎟️ Mis Cupones</Link></li>
      </ul>
    </nav>
  );
}

export default ClientSidebar;
