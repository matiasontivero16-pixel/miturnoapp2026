

import React, { useEffect, useState } from 'react';
import { getCitas } from '../services/citasService';
import { getCupones } from '../services/cuponesService';
import { getPuntos } from '../services/puntosService';
import { getCodigoReferido } from '../services/referidosService';
import { Box, Typography, Card, CardContent, Grid, Chip, Divider, Tooltip, IconButton } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

function ClientDashboard() {
  const [citas, setCitas] = useState([]);
  const [cupones, setCupones] = useState([]);
  const [puntos, setPuntos] = useState(0);
  const [codigoReferido, setCodigoReferido] = useState('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError('');
      const token = localStorage.getItem('clientToken');
      try {
        const citasData = await getCitas(token);
        setCitas(citasData);
        const cuponesData = await getCupones(token);
        setCupones(cuponesData);
        const puntosData = await getPuntos(token);
        setPuntos(puntosData.puntos || 0);
        const codData = await getCodigoReferido(token);
        setCodigoReferido(codData.codigo);
      } catch (err) {
        setError('Error al cargar datos');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(codigoReferido);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (loading) return <Box sx={{ p: 4 }}><Typography>Cargando...</Typography></Box>;
  if (error) return <Box sx={{ p: 4 }}><Typography color="error">{error}</Typography></Box>;

  return (
    <Box sx={{ p: { xs: 1, md: 4 }, maxWidth: { xs: '100%', md: 1100 }, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>Panel del Cliente</Typography>
      <Card sx={{ mb: 3, bgcolor: 'background.paper', p: { xs: 1, md: 2 } }}>
        <CardContent>
          <Grid container alignItems="center" spacing={2}>
            <Grid item xs={12} sm={4} md={3}>
              <Chip label={`Tu código: ${codigoReferido}`} color="primary" sx={{ fontSize: { xs: 14, md: 16 } }} />
            </Grid>
            <Grid item xs={12} sm={2} md={1}>
              <Tooltip title={copied ? '¡Copiado!' : 'Copiar'}>
                <IconButton color="primary" onClick={handleCopy} size="small">
                  <ContentCopyIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Grid>
            <Grid item xs={12} sm={6} md={8}>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: 13, md: 15 } }}>
                Invita amigos y ambos ganan puntos extra
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Card sx={{ bgcolor: 'background.paper', minWidth: 0 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: 16, md: 20 } }}>Mis Citas</Typography>
              <Divider sx={{ mb: 1 }} />
              {citas.length === 0 ? (
                <Typography color="text.secondary">No tienes citas.</Typography>
              ) : (
                <Box component="ul" sx={{ pl: 2, m: 0 }}>
                  {citas.map((cita) => (
                    <li key={cita.id}>
                      <Typography variant="body2" sx={{ fontSize: { xs: 13, md: 15 } }}>
                        {cita.fecha} - {cita.servicio_nombre} con {cita.estilista_nombre}
                      </Typography>
                    </li>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'background.paper', mb: 2, minWidth: 0 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: 16, md: 20 } }}>Mis Puntos</Typography>
              <Divider sx={{ mb: 1 }} />
              <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold', fontSize: { xs: 22, md: 32 } }}>{puntos}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: 13, md: 15 } }}>puntos acumulados</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'background.paper', minWidth: 0 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: 16, md: 20 } }}>Mis Cupones</Typography>
              <Divider sx={{ mb: 1 }} />
              {cupones.length === 0 ? (
                <Typography color="text.secondary">No tienes cupones.</Typography>
              ) : (
                <Box component="ul" sx={{ pl: 2, m: 0 }}>
                  {cupones.map((cupon) => (
                    <li key={cupon.id}>
                      <Typography variant="body2" sx={{ fontSize: { xs: 13, md: 15 } }}>
                        {cupon.codigo} - {cupon.descuento}% válido hasta {cupon.valido_hasta}
                      </Typography>
                    </li>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default ClientDashboard;
