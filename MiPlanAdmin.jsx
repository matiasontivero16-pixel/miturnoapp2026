import React, { useEffect, useState } from 'react';
import { Box, Typography, Card, CardContent, Button, Alert, Divider, CircularProgress } from '@mui/material';
import { getMiPlan, upgradePlan } from '../services/planService';
import axios from 'axios';
import '../modernClientesCitas.css';

function MiPlanAdmin() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [upgradeMsg, setUpgradeMsg] = useState('');

  useEffect(() => {
    const fetchPlan = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('adminToken');
        const data = await getMiPlan(token);
        setPlan(data);
      } catch (err) {
        setError('Error al cargar el plan');
      } finally {
        setLoading(false);
      }
    };
    fetchPlan();
  }, []);

  // Integración Stripe Checkout
  const handleUpgrade = async (nuevoPlan) => {
    setUpgradeMsg('');
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      // Solicita la sesión de pago Stripe
      const res = await axios.post('/api/stripe/checkout', { plan: nuevoPlan }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.url) {
        window.location.href = res.data.url;
      } else {
        setUpgradeMsg('No se pudo iniciar el pago');
      }
    } catch (err) {
      setUpgradeMsg('Error al iniciar el pago');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="bg-image-clientes-citas" style={{minHeight:'100vh'}}><CircularProgress /></div>;
  if (error) return (
    <>
      <div className="bg-image-clientes-citas" />
      <div className="bg-overlay-clientes-citas" />
      <div className="centered-container-clientes-citas">
        <Alert severity="error">{error}</Alert>
      </div>
    </>
  );

  return (
    <>
      <div className="bg-image-clientes-citas" />
      <div className="bg-overlay-clientes-citas" />
      <div className="centered-container-clientes-citas">
        <Typography className="titulo-clientes-citas" variant="h5" gutterBottom>Mi Plan</Typography>
        <Divider sx={{ mb: 2 }} />
        <Card sx={{ bgcolor: 'background.paper', mb: 2 }}>
          <CardContent>
            <Typography variant="h6">Plan actual: {plan.plan}</Typography>
            <Typography variant="body2" color="text.secondary">Expira: {plan.fecha_expiracion}</Typography>
            <Typography variant="body2" color={plan.estado_pago === 'expirado' ? 'error' : 'success'}>
              Estado: {plan.estado_pago}
            </Typography>
          </CardContent>
        </Card>
        {plan.plan === 'trial' && (
          <Alert severity="info" sx={{ mb: 2 }}>
            Tu prueba gratuita expira el {plan.fecha_expiracion}. ¡Actualiza para no perder acceso!
          </Alert>
        )}
        {plan.estado_pago === 'expirado' && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Tu plan ha expirado. Actualiza para continuar usando la plataforma.
          </Alert>
        )}
        <Box sx={{ display: 'flex', gap: 2 }}>
          {plan.plan !== 'premium' && (
            <Button variant="contained" color="secondary" onClick={() => handleUpgrade('premium')}>Actualizar a Premium</Button>
          )}
          {plan.plan !== 'standard' && (
            <Button variant="outlined" color="primary" onClick={() => handleUpgrade('standard')}>Cambiar a Standard</Button>
          )}
        </Box>
        {upgradeMsg && <Alert severity={upgradeMsg.startsWith('Error') ? 'error' : 'success'} sx={{ mt: 2 }}>{upgradeMsg}</Alert>}
      </div>
    </>
  );
}

export default MiPlanAdmin;
