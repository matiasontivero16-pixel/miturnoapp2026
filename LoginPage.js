import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import { login } from '../services/authService';

function LoginPage() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async ({ email, password }) => {
    setLoading(true);
    setError(null);
    try {
      const data = await login(email, password);
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
    } catch (err) {
      setError('Credenciales incorrectas o error de conexión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div style={{ background: 'rgba(20,20,20,0.7)', borderRadius: 12, padding: 32, boxShadow: '0 4px 24px rgba(0,0,0,0.2)' }}>
        <LoginForm onLogin={handleLogin} />
        {loading && <p style={{color:'white'}}>Iniciando sesión...</p>}
        {error && <p style={{color:'red'}}>{error}</p>}
      </div>
    </div>
  );
}

export default LoginPage;
