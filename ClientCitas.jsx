

import React, { useEffect, useState } from 'react';
import { getCitas } from '../services/citasService';
import { getServicios } from '../services/serviciosService';
import { getEstilistas } from '../services/estilistasService';
import { addCita, deleteCita } from '../services/clientCitasService';
import { pagarCita } from '../services/pagosClienteService';
import { Box, Typography, Paper, Button, Alert, MenuItem, TextField, Grid, Chip, Divider, Stack } from '@mui/material';

function ClientCitas() {
  const [citas, setCitas] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [estilistas, setEstilistas] = useState([]);
  const [form, setForm] = useState({ servicio_id: '', estilista_id: '', fecha: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const token = localStorage.getItem('clientToken');

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [citasData, serviciosData, estilistasData] = await Promise.all([
        getCitas(token),
        getServicios(token),
        getEstilistas(token)
      ]);
      setCitas(citasData);
      setServicios(serviciosData);
      setEstilistas(estilistasData);
    } catch (err) {
      setError('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await addCita(form, token);
      setSuccess('Cita creada correctamente');
      setForm({ servicio_id: '', estilista_id: '', fecha: '' });
      fetchData();
    } catch (err) {
      setError('Error al crear cita');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    setSuccess('');
    try {
      await deleteCita(id, token);
      setSuccess('Cita cancelada');
      fetchData();
    } catch (err) {
      setError('Error al cancelar cita');
    }
  };


  const [pagoMsg, setPagoMsg] = useState('');

  const handlePagar = async (citaId) => {
    setPagoMsg('');
    try {
      const res = await pagarCita(citaId, token);
      if (res.url) {
        window.location.href = res.url; // Redirige a Stripe/MercadoPago
      } else {
        setPagoMsg('Pago registrado correctamente');
        fetchData();
      }
    } catch (err) {
      setPagoMsg('Error al iniciar pago');
    }
  };

  if (loading) return <Box sx={{ p: 4 }}><Typography>Cargando...</Typography></Box>;

  return (
    <Box sx={{ p: { xs: 1, md: 4 }, maxWidth: { xs: '100%', md: 700 }, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>Mis Citas</Typography>
      <Paper elevation={3} sx={{ p: { xs: 1, md: 3 }, mb: 4, bgcolor: 'background.paper' }}>
        <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: 16, md: 20 } }}>Agendar nueva cita</Typography>
        <Divider sx={{ mb: 2 }} />
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            select
            label="Servicio"
            name="servicio_id"
            value={form.servicio_id}
            onChange={handleChange}
            required
            fullWidth
            sx={{ fontSize: { xs: 13, md: 15 } }}
          >
            <MenuItem value="">Selecciona un servicio</MenuItem>
            {servicios.map(s => <MenuItem key={s.id} value={s.id}>{s.nombre}</MenuItem>)}
          </TextField>
          <TextField
            select
            label="Estilista"
            name="estilista_id"
            value={form.estilista_id}
            onChange={handleChange}
            required
            fullWidth
            sx={{ fontSize: { xs: 13, md: 15 } }}
          >
            <MenuItem value="">Selecciona un estilista</MenuItem>
            {estilistas.map(e => <MenuItem key={e.id} value={e.id}>{e.nombre}</MenuItem>)}
          </TextField>
          <TextField
            label="Fecha y hora"
            name="fecha"
            type="datetime-local"
            value={form.fecha}
            onChange={handleChange}
            required
            InputLabelProps={{ shrink: true }}
            fullWidth
            sx={{ fontSize: { xs: 13, md: 15 } }}
          />
          <Button type="submit" variant="contained" color="primary" size="large">Agendar</Button>
        </Box>
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mt: 2 }}>{success}</Alert>}
      </Paper>
      <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: 16, md: 20 } }}>Próximas citas</Typography>
      <Divider sx={{ mb: 2 }} />
      {pagoMsg && <Alert severity={pagoMsg.startsWith('Error') ? 'error' : 'success'} sx={{ mb: 2 }}>{pagoMsg}</Alert>}
      {citas.length === 0 ? (
        <Typography color="text.secondary">No tienes citas.</Typography>
      ) : (
        <Stack spacing={2}>
          {citas.map(cita => (
            <Paper key={cita.id} sx={{ p: { xs: 1, md: 2 }, bgcolor: 'background.paper' }}>
              <Grid container alignItems="center" spacing={2}>
                <Grid item xs={12} md={7}>
                  <Typography variant="body1" sx={{ fontSize: { xs: 13, md: 15 } }}>
                    {cita.fecha} - {cita.servicio_nombre} con {cita.estilista_nombre}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={5}>
                  <Stack direction={{ xs: 'column', md: 'row' }} spacing={1}>
                    <Button variant="outlined" color="error" onClick={() => handleDelete(cita.id)}>
                      Cancelar
                    </Button>
                    {cita.pagada ? (
                      <Chip label="Pagada" color="success" />
                    ) : (
                      <Button variant="contained" color="secondary" onClick={() => handlePagar(cita.id)}>
                        Pagar online
                      </Button>
                    )}
                  </Stack>
                </Grid>
              </Grid>
            </Paper>
          ))}
        </Stack>
      )}
    </Box>
  );
}

export default ClientCitas;
