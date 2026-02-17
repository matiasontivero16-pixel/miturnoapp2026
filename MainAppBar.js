import React, { useState } from 'react';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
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

// Importar el logo

export default function MainAppBar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();

  const menuOptions = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Clientes', icon: <PeopleIcon />, path: '/clientes' },
    { text: 'Citas', icon: <EventIcon />, path: '/citas' },
    { text: 'Servicios', icon: <ContentCutIcon />, path: '/servicios' },
    { text: 'Estilistas', icon: <ScissorsIcon />, path: '/estilistas' },
    { text: 'Cupones', icon: <LocalOfferIcon />, path: '/cupones' },
    { text: 'Reportes', icon: <BarChartIcon />, path: '/reportes' },
  ];

  const handleDrawerToggle = () => setDrawerOpen(!drawerOpen);
  const handleNavigate = (path) => {
    setDrawerOpen(false);
    navigate(path);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="primary" sx={{ background: 'linear-gradient(90deg, #1976d2 0%, #f48fb1 100%)' }}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </IconButton>
          <img src="/logo.png" alt="Logo" style={{ height: 160, width: 160, objectFit: 'contain', marginRight: 28, borderRadius: 0, background: 'transparent', boxShadow: 'none', padding: 0, marginTop: 0, marginBottom: 0 }} />
          {/* Título removido, solo logo */}
          <Button color="inherit" sx={{ fontWeight: 'bold', fontSize: '1.1em' }}>Cerrar sesión</Button>
        </Toolbar>
      </AppBar>
      <Drawer anchor="left" open={drawerOpen} onClose={handleDrawerToggle}>
        <Box 
          sx={{ 
            width: 250, 
            height: '100%',
            background: 'linear-gradient(135deg, #1976d2 0%, #f48fb1 100%)',
            color: '#fff',
            boxShadow: '0 2px 16px #0005'
          }} 
          role="presentation" 
          onClick={handleDrawerToggle}
        >
          <List>
            {menuOptions.map((option) => (
              <ListItem key={option.text} disablePadding>
                <ListItemButton onClick={() => handleNavigate(option.path)} sx={{ color: '#fff' }}>
                  <ListItemIcon sx={{ color: '#fff' }}>{option.icon}</ListItemIcon>
                  <ListItemText primary={option.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
}
