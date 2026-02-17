

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerClient } from './clientAuthService';
import { Box, TextField, Button, Typography, Paper, Alert } from '@mui/material';

function ClientRegister() {
  const [form, setForm] = useState({ nombre: '', email: '', password: '', referido: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await registerClient(form);
      localStorage.setItem('clientToken', data.token);
      navigate('/cliente/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrar');
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <Paper elevation={4} sx={{ p: 4, minWidth: 340, bgcolor: 'background.paper' }}>
        <Typography variant="h5" gutterBottom>Registro de Cliente</Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Nombre"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            fullWidth
            autoFocus
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Contraseña"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Código de referido (opcional)"
            name="referido"
            value={form.referido}
            onChange={handleChange}
            fullWidth
          />
          <Button type="submit" variant="contained" color="primary" size="large">Registrarse</Button>
        </Box>
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      </Paper>
    </Box>
  );
}

export default ClientRegister;
