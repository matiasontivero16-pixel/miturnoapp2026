import ReportesPage from './pages/ReportesPage';
import QRTurno from './components/QRTurno';
import PortalBeneficiosCliente from './client/PortalBeneficiosCliente';
import DashboardAdmin from './admin/DashboardAdmin';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import FixedSidebar from './components/FixedSidebar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ClientesPage from './pages/ClientesPage';
import CitasPage from './pages/CitasPage';
import ServiciosPage from './pages/ServiciosPage';
import EstilistasPage from './pages/EstilistasPage';
import CuponesPage from './pages/CuponesPage';
import AgendarCitaQR from './pages/AgendarCitaQR';
import QRGenerador from './pages/QRGenerador';
import QRUnico from './pages/QRUnico';
// Portal cliente
import ClientLogin from './client/ClientLogin';
import ClientRegister from './client/ClientRegister';
import ClientDashboard from './client/ClientDashboard';
import ClientSidebar from './client/ClientSidebar';
import ClientCitas from './client/ClientCitas';
import ClientPuntos from './client/ClientPuntos';
import ClientCupones from './client/ClientCupones';
import ClientProtectedRoute from './client/ClientProtectedRoute';

// Material UI theme
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#90caf9' },
    secondary: { main: '#f48fb1' },
    background: { default: '#121212', paper: '#1e1e1e' },
  },
});

function App() {
  return (
    <Router>
      <Routes>
          {/* Rutas del portal de clientes */}
          <Route path="/cliente/login" element={<ClientLogin />} />
          <Route path="/cliente/registro" element={<ClientRegister />} />
          <Route path="/cliente/*" element={
            <ClientProtectedRoute>
              <div style={{ display: 'flex' }}>
                <ClientSidebar />
                <div style={{ marginLeft: 180, flex: 1, padding: 24 }}>
                  <Routes>
                    <Route path="dashboard" element={<ClientDashboard />} />
                    <Route path="beneficios" element={<PortalBeneficiosCliente />} />
                    <Route path="citas" element={<ClientCitas />} />
                    <Route path="puntos" element={<ClientPuntos />} />
                    <Route path="cupones" element={<ClientCupones />} />
                  </Routes>
                </div>
              </div>
            </ClientProtectedRoute>
          } />

          {/* Ruta para ver el QR de turnos */}
          <Route path="qr" element={<QRTurno />} />
          <Route path="qr-unico" element={<QRUnico />} />
          {/* Rutas administrativas */}
          <Route path="/*" element={
            <div style={{ minHeight: '100vh' }}>
              <div style={{ display: 'flex', minHeight: '100vh' }}>
                <FixedSidebar />
                <div style={{ flex: 1, marginLeft: 180, maxWidth: 1200, margin: '40px auto 0 auto', padding: 24 }}>
                  <Routes>
                    <Route path="login" element={<LoginPage />} />
                    <Route path="dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
                    <Route path="panel-admin" element={<ProtectedRoute><DashboardAdmin /></ProtectedRoute>} />
                    <Route path="clientes" element={<ProtectedRoute><ClientesPage /></ProtectedRoute>} />
                    <Route path="citas" element={<ProtectedRoute><CitasPage /></ProtectedRoute>} />
                    <Route path="servicios" element={<ProtectedRoute><ServiciosPage /></ProtectedRoute>} />
                    <Route path="estilistas" element={<ProtectedRoute><EstilistasPage /></ProtectedRoute>} />
                    <Route path="cupones" element={<ProtectedRoute><CuponesPage /></ProtectedRoute>} />
                    <Route path="reportes" element={<ProtectedRoute><ReportesPage /></ProtectedRoute>} />
                    <Route path="agendar-cita" element={<AgendarCitaQR />} />
                    <Route path="generar-qr" element={<QRGenerador />} />
                    <Route path="*" element={<Navigate to="/login" />} />
                  </Routes>
                </div>
              </div>
            </div>
          } />
        </Routes>
      </Router>
  );
}

export default App;
