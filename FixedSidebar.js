import React from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import EventIcon from '@mui/icons-material/Event';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import ScissorsIcon from '@mui/icons-material/ContentCut';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import BarChartIcon from '@mui/icons-material/BarChart';
import { useNavigate } from 'react-router-dom';

const menuOptions = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Clientes', icon: <PeopleIcon />, path: '/clientes' },
  { text: 'Citas', icon: <EventIcon />, path: '/citas' },
  { text: 'Servicios', icon: <ContentCutIcon />, path: '/servicios' },
  { text: 'Estilistas', icon: <ScissorsIcon />, path: '/estilistas' },
  { text: 'Cupones', icon: <LocalOfferIcon />, path: '/cupones' },
  { text: 'Reportes', icon: <BarChartIcon />, path: '/reportes' },
];

export default function FixedSidebar() {
  const navigate = useNavigate();
  return (
    <Box sx={{
      width: 180,
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      bgcolor: 'primary.main',
      color: '#fff',
      boxShadow: 3,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      pt: 0
    }}>
      <Box sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pt: 3,
        pb: 2,
        borderBottom: '1px solid #ffffff22',
        mb: 2
      }}>
        <img src="/logo.png" alt="Logo" style={{ height: 160, width: 160, objectFit: 'contain', borderRadius: 0, background: 'transparent', boxShadow: 'none', padding: 0, marginTop: 0, marginBottom: 0 }} />
        {/* Título removido, solo logo */}
      </Box>
      <List sx={{ width: '100%' }}>
        {menuOptions.map((option) => (
          <ListItem key={option.text} disablePadding>
            <ListItemButton onClick={() => navigate(option.path)} sx={{ color: '#fff' }}>
              <ListItemIcon sx={{ color: '#fff' }}>{option.icon}</ListItemIcon>
              <ListItemText primary={option.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
