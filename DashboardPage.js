

import React, { useEffect, useState } from 'react';
import { getDashboard } from '../services/dashboardService';
import { Box, Typography, Card, CardContent, Grid, Alert, Divider } from '@mui/material';
import '../modernClientesCitas.css';

function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('token');
        const res = await getDashboard(token);
        setData(res);
      } catch (err) {
        setError('No se pudieron cargar las métricas');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <div className="bg-image-clientes-citas" />
      <div className="bg-overlay-clientes-citas" />
      <div className="centered-container-clientes-citas">
        <h1 className="titulo-clientes-citas">Dashboard</h1>
        <Divider sx={{ mb: 2 }} />
        {loading && <Typography style={{color:'#fff'}}>Cargando...</Typography>}
        {error && <Alert severity="error">{error}</Alert>}
        {data && (
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ bgcolor: 'background.paper', boxShadow: 3, minWidth: 0 }}>
                <CardContent>
                  <Typography variant="h6" color="primary" gutterBottom sx={{ fontSize: { xs: 16, md: 20 } }}>💰 Ventas</Typography>
                  <Typography variant="h4" sx={{ fontSize: { xs: 22, md: 32 } }}>${data.ventas.toFixed(2)}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ bgcolor: 'background.paper', boxShadow: 3, minWidth: 0 }}>
                <CardContent>
                  <Typography variant="h6" color="primary" gutterBottom sx={{ fontSize: { xs: 16, md: 20 } }}>📅 Citas (hoy)</Typography>
                  <Typography variant="h4" sx={{ fontSize: { xs: 22, md: 32 } }}>{data.citas}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ bgcolor: 'background.paper', boxShadow: 3, minWidth: 0 }}>
                <CardContent>
                  <Typography variant="h6" color="primary" gutterBottom sx={{ fontSize: { xs: 16, md: 20 } }}>👤 Clientes</Typography>
                  <Typography variant="h4" sx={{ fontSize: { xs: 22, md: 32 } }}>{data.clientes}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ bgcolor: 'background.paper', boxShadow: 3, minWidth: 0 }}>
                <CardContent>
                  <Typography variant="h6" color="primary" gutterBottom sx={{ fontSize: { xs: 16, md: 20 } }}>✂️ Estilistas</Typography>
                  <Typography variant="h4" sx={{ fontSize: { xs: 22, md: 32 } }}>{data.estilistas}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
      </div>
    </>
  );
}

export default DashboardPage;
