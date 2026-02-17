

import React, { useEffect, useState } from 'react';
import { getPuntos } from '../services/puntosService';
import { Box, Typography, Card, CardContent, Alert, Divider, Chip } from '@mui/material';

function ClientPuntos() {
  const [puntos, setPuntos] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPuntos = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('clientToken');
        const data = await getPuntos(token);
        setPuntos(data.puntos || 0);
      } catch (err) {
        setError('Error al cargar puntos');
      } finally {
        setLoading(false);
      }
    };
    fetchPuntos();
  }, []);

  if (loading) return <Box sx={{ p: 4 }}><Typography>Cargando...</Typography></Box>;
  if (error) return <Box sx={{ p: 4 }}><Alert severity="error">{error}</Alert></Box>;

  // Ejemplo: 100 puntos = $10 de descuento
  const valorDescuento = (puntos / 100) * 10;

  return (
    <Box sx={{ p: { xs: 1, md: 4 }, maxWidth: 400, mx: 'auto' }}>
      <Card sx={{ bgcolor: 'background.paper', p: 3 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>Mis Puntos</Typography>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Typography variant="h3" color="primary" sx={{ fontWeight: 'bold' }}>{puntos}</Typography>
            <Chip label="puntos" color="primary" />
          </Box>
          <Typography variant="body1" gutterBottom>¡Acumula puntos con cada cita y canjéalos por descuentos!</Typography>
          <Typography variant="body2" color="text.secondary">
            Equivalente: <b>${valorDescuento.toFixed(2)} de descuento</b> (100 puntos = $10)
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}

export default ClientPuntos;
