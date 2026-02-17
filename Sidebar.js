
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };
  const handleToggle = () => setOpen(!open);

  return (
    <>
      <button className="sidebar-hamburger" onClick={handleToggle}>
        <span>☰</span>
      </button>
      <nav className={`sidebar${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
        <h2 style={{
          fontSize: '2.1em',
          fontWeight: 'bold',
          color: '#ff9800',
          letterSpacing: '2px',
          marginBottom: '32px',
          textShadow: '0 2px 8px #0008'
        }}>💈 MiTurnApp</h2>
        <ul style={{padding: 0, margin: 0}}>
          <li><Link className="sidebar-link" to="/login">🔑 Login</Link></li>
          <li className="sidebar-section">Gestión</li>
          <li><Link className="sidebar-link" to="/dashboard">📊 Dashboard</Link></li>
          <li><Link className="sidebar-link" to="/clientes">👤 Clientes</Link></li>
          <li><Link className="sidebar-link" to="/citas">📅 Citas</Link></li>
          <li><Link className="sidebar-link" to="/servicios">💇‍♂️ Servicios</Link></li>
          <li><Link className="sidebar-link" to="/estilistas">✂️ Estilistas</Link></li>
          <li><Link className="sidebar-link" to="/cupones">🎟️ Cupones</Link></li>
          <li><Link className="sidebar-link" to="/reportes">📈 Reportes</Link></li>
          <li className="sidebar-section">Cuenta</li>
          <li><Link className="sidebar-link" to="/admin/mi-plan">💳 Mi Plan</Link></li>
        </ul>
        <button className="logout-btn" onClick={handleLogout}>Cerrar sesión</button>
      </nav>
      {open && <div className="sidebar-backdrop" onClick={handleToggle}></div>}
    </>
  );
}

export default Sidebar;
