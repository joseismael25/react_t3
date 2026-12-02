import { useState } from 'react';
import { AppBar, Avatar, Box, Button, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded';
import ShoppingBagRoundedIcon from '@mui/icons-material/ShoppingBagRounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const iconFor = label => {
  const value = label.toLowerCase();
  if (value.includes('moto')) return <TwoWheelerRoundedIcon />;
  if (value.includes('venta') || value.includes('compra')) return <ShoppingBagRoundedIcon />;
  if (value.includes('usuario')) return <PeopleAltRoundedIcon />;
  return <DashboardRoundedIcon />;
};

export default function Sidebar({ items = [], children }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const width = 264;

  const content = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#101722', color: 'white' }}>
      <Toolbar sx={{ minHeight: '76px !important', px: 2.5, gap: 1.2 }}>
        <Box sx={{ width: 40, height: 40, borderRadius: 2.5, display: 'grid', placeItems: 'center', bgcolor: 'secondary.main' }}><TwoWheelerRoundedIcon /></Box>
        <Box><Typography fontWeight={900} letterSpacing="-0.03em">MOTO STORE</Typography><Typography variant="caption" sx={{ color: '#AAB4C2' }}>PANEL DE GESTIÓN</Typography></Box>
      </Toolbar>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />
      <Typography variant="overline" sx={{ px: 3, pt: 3, pb: 1, color: '#8D99A9', letterSpacing: '0.14em' }}>MENÚ PRINCIPAL</Typography>
      <List sx={{ px: 1.5, flexGrow: 1 }}>
        {items.map(item => {
          const selected = location.pathname === item.to && (item.label === 'Inicio' || items.filter(x => x.to === item.to).length === 1);
          return <ListItemButton key={item.label} component={RouterLink} to={item.to} onClick={() => setMobileOpen(false)} selected={selected} sx={{ mb: 0.5, borderRadius: 2.5, color: selected ? 'white' : '#B9C2CE', '&.Mui-selected': { bgcolor: 'rgba(249,115,22,0.18)', color: 'white' }, '&.Mui-selected .MuiListItemIcon-root': { color: '#FDBA74' }, '&:hover': { bgcolor: 'rgba(255,255,255,0.07)' } }}>
            <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{iconFor(item.label)}</ListItemIcon><ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 700, fontSize: 14 }} />
          </ListItemButton>;
        })}
      </List>
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, p: 1.5, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.07)' }}>
          <Avatar sx={{ bgcolor: 'secondary.main', width: 36, height: 36 }}>{user?.nombre?.charAt(0) || 'U'}</Avatar>
          <Box sx={{ minWidth: 0, flexGrow: 1 }}><Typography variant="body2" fontWeight={800} noWrap>{user?.nombre || 'Usuario'}</Typography><Typography variant="caption" sx={{ color: '#AAB4C2', textTransform: 'capitalize' }}>{user?.rol || 'Cuenta'}</Typography></Box>
        </Box>
        <Button fullWidth color="inherit" startIcon={<LogoutRoundedIcon />} onClick={() => { logout(); nav('/login'); }} sx={{ mt: 1.5, justifyContent: 'flex-start', color: '#FCA5A5' }} aria-label="Cerrar sesión">Cerrar sesión</Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="fixed" elevation={0} sx={{ zIndex: t => t.zIndex.drawer + 1, bgcolor: 'rgba(255,255,255,0.94)', color: 'text.primary', borderBottom: '1px solid', borderColor: 'divider', backdropFilter: 'blur(12px)' }}>
        <Toolbar sx={{ minHeight: '72px !important' }}>
          <IconButton edge="start" onClick={() => setMobileOpen(true)} sx={{ mr: 1, display: { sm: 'none' } }} aria-label="Abrir menú"><MenuRoundedIcon /></IconButton>
          <Typography fontWeight={850} sx={{ flexGrow: 1 }}>Panel de control</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>Bienvenido, {user?.nombre}</Typography>
        </Toolbar>
      </AppBar>
      <Drawer variant="permanent" sx={{ width, flexShrink: 0, display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { width, boxSizing: 'border-box', border: 0 } }}>{content}</Drawer>
      <Drawer variant="temporary" open={mobileOpen} onClose={() => setMobileOpen(false)} ModalProps={{ keepMounted: true }} sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { width, boxSizing: 'border-box', border: 0 } }}>{content}</Drawer>
      <Box component="main" sx={{ flexGrow: 1, minWidth: 0, p: { xs: 2, sm: 3, lg: 4 }, mt: '72px', ml: { sm: `${width}px` } }}>{children}</Box>
    </Box>
  );
}
