

import React, { useEffect, useState } from 'react';
import { getCupones } from '../services/cuponesService';
import { Box, Typography, Card, CardContent, Chip, Button, Alert, Divider, Stack } from '@mui/material';

function ClientCupones() {
  const [cupones, setCupones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    const fetchCupones = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('clientToken');
        const data = await getCupones(token);
        setCupones(data);
      } catch (err) {
        setError('Error al cargar cupones');
      } finally {
        setLoading(false);
      }
    };
    fetchCupones();
  }, []);

  const handleCopy = (codigo) => {
    navigator.clipboard.writeText(codigo);
    setCopied(codigo);
    setTimeout(() => setCopied(null), 1500);
  };

  const isVigente = (valido_hasta) => {
    return new Date(valido_hasta) >= new Date();
  };

  if (loading) return <Box sx={{ p: 4 }}><Typography>Cargando...</Typography></Box>;
  if (error) return <Box sx={{ p: 4 }}><Alert severity="error">{error}</Alert></Box>;

  return (
    <Box sx={{ p: { xs: 1, md: 4 }, maxWidth: 500, mx: 'auto' }}>
      <Typography variant="h5" gutterBottom>Mis Cupones</Typography>
      <Divider sx={{ mb: 2 }} />
      {cupones.length === 0 ? (
        <Alert severity="info">No tienes cupones.</Alert>
      ) : (
        <Stack spacing={2}>
          {cupones.map(cupon => (
            <Card key={cupon.id} sx={{ bgcolor: 'background.paper' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                  <Chip label={cupon.codigo} color="primary" sx={{ fontWeight: 'bold', fontSize: 18 }} />
                  <Chip label={`${cupon.descuento}%`} color="success" />
                  {isVigente(cupon.valido_hasta)
                    ? <Chip label="Vigente" color="success" />
                    : <Chip label="Vencido" color="default" />}
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Válido hasta: {cupon.valido_hasta}
                </Typography>
                <Button
                  variant="outlined"
                  color={copied === cupon.codigo ? "success" : "primary"}
                  onClick={() => handleCopy(cupon.codigo)}
                  size="small"
                >
                  {copied === cupon.codigo ? '¡Copiado!' : 'Copiar código'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Box>
  );
}

export default ClientCupones;
