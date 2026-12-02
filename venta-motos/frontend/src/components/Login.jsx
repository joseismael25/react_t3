import { useState } from 'react';
import { Alert, Box, Button, Card, CardContent, Container, IconButton, InputAdornment, Link, Stack, TextField, Typography } from '@mui/material';
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from './AuthContext';
import { homeFor } from './ProtectedRoute';

export default function Login() {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  async function submit(event) {
    event.preventDefault(); setError(''); setBusy(true);
    try {
      const data = await api('/auth/login', { method: 'POST', body: JSON.stringify({ correo, password }) });
      login(data); nav(homeFor(data.user.rol));
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, bgcolor: '#F5F6F8' }}>
      <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column', justifyContent: 'space-between', p: 6, color: 'white', bgcolor: '#101722', backgroundImage: 'radial-gradient(circle at 75% 25%, rgba(249,115,22,0.25), transparent 35%)' }}>
        <Stack direction="row" alignItems="center" spacing={1}><TwoWheelerRoundedIcon color="secondary" fontSize="large"/><Typography variant="h5" fontWeight={900}>MOTO STORE</Typography></Stack>
        <Box><Typography variant="overline" color="secondary.light" letterSpacing="0.18em" fontWeight={900}>BIENVENIDO DE NUEVO</Typography><Typography variant="h2" sx={{ mt: 2, maxWidth: 560, fontSize: '3.5rem' }}>Tu camino empieza aquí.</Typography><Typography sx={{ mt: 2, color: '#B9C2CE', maxWidth: 460, lineHeight: 1.8 }}>Accede a tu cuenta para descubrir modelos, gestionar tus compras y seguir disfrutando de Moto Store.</Typography><TwoWheelerRoundedIcon sx={{ mt: 5, fontSize: 190, color: 'rgba(249,115,22,0.85)' }}/></Box>
        <Typography variant="caption" color="#98A2B3">© {new Date().getFullYear()} Moto Store</Typography>
      </Box>
      <Container maxWidth="sm" sx={{ display: 'grid', placeItems: 'center', py: 5 }}>
        <Card sx={{ width: '100%', maxWidth: 460, borderRadius: 5 }}>
          <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
            <Button component={RouterLink} to="/" color="inherit" startIcon={<ArrowBackRoundedIcon />} sx={{ mb: 3, px: 0 }}>Volver a la tienda</Button>
            <Typography variant="overline" color="secondary.main" fontWeight={900} letterSpacing="0.14em">ACCESO A TU CUENTA</Typography>
            <Typography component="h1" variant="h4" sx={{ mt: 1 }}>Iniciar sesión</Typography>
            <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>Ingresa tus datos para continuar.</Typography>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            <Box component="form" onSubmit={submit} noValidate>
              <TextField fullWidth label="Correo electrónico" type="email" value={correo} onChange={e => setCorreo(e.target.value)} margin="normal" required autoComplete="email" inputProps={{ 'aria-label': 'Correo electrónico' }} />
              <TextField fullWidth label="Contraseña" type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} margin="normal" required autoComplete="current-password" inputProps={{ 'aria-label': 'Contraseña' }} InputProps={{ endAdornment: <InputAdornment position="end"><IconButton aria-label={show ? 'Ocultar contraseña' : 'Mostrar contraseña'} onClick={() => setShow(v => !v)} edge="end">{show ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment> }} />
              <Box textAlign="right" mt={1}><Link component={RouterLink} to="/forgot-password" underline="hover">¿Olvidaste tu contraseña?</Link></Box>
              <Button fullWidth type="submit" variant="contained" color="secondary" size="large" sx={{ mt: 3, py: 1.4 }} disabled={busy} aria-label="Iniciar sesión">{busy ? 'Ingresando...' : 'Iniciar sesión'}</Button>
            </Box>
            <Typography textAlign="center" mt={3} color="text.secondary">¿No tienes cuenta? <Link component={RouterLink} to="/register" fontWeight={800} underline="hover">Regístrate</Link></Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
