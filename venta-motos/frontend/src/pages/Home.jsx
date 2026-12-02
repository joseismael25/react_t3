import { useEffect, useState } from 'react';
import {
  AppBar, Box, Button, Card, CardContent, CardMedia, Chip, Container,
  Grid, Stack, Toolbar, Typography, Skeleton
} from '@mui/material';
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import LocalShippingRoundedIcon from '@mui/icons-material/LocalShippingRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const money = value => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Number(value || 0));

export default function Home() {
  const navigate = useNavigate();
  const [motos, setMotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api('/motos')
      .then(data => { if (active) setMotos(Array.isArray(data) ? data.slice(0, 3) : []); })
      .catch(() => { if (active) setMotos([]); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', overflow: 'hidden' }}>
      <AppBar position="sticky" elevation={0} color="inherit" sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'rgba(255,255,255,0.94)' }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: { xs: 66, md: 78 }, gap: 2 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1 }}>
              <Box sx={{ width: 42, height: 42, borderRadius: 2.5, display: 'grid', placeItems: 'center', bgcolor: 'secondary.main', color: 'white' }}>
                <TwoWheelerRoundedIcon />
              </Box>
              <Box>
                <Typography fontWeight={900} letterSpacing="-0.04em" lineHeight={1}>MOTO<Box component="span" sx={{ color: 'secondary.main' }}>STORE</Box></Typography>
                <Typography variant="caption" color="text.secondary" letterSpacing="0.12em">ENCUENTRA TU CAMINO</Typography>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <Button component={RouterLink} to="/login" color="inherit" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>Iniciar sesión</Button>
              <Button component={RouterLink} to="/register" variant="contained" color="secondary">Crear cuenta</Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Box sx={{ bgcolor: '#101722', color: 'white', position: 'relative', isolation: 'isolate' }}>
        <Box aria-hidden="true" sx={{ position: 'absolute', zIndex: -1, width: 520, height: 520, borderRadius: '50%', bgcolor: 'rgba(249,115,22,0.16)', filter: 'blur(2px)', right: { xs: -260, md: '4%' }, top: -170 }} />
        <Container maxWidth="xl" sx={{ py: { xs: 7, md: 11 } }}>
          <Grid container spacing={{ xs: 5, md: 3 }} alignItems="center">
            <Grid item xs={12} md={6}>
              <Chip label="POTENCIA · DISEÑO · LIBERTAD" sx={{ mb: 3, bgcolor: 'rgba(249,115,22,0.16)', color: '#FDBA74', fontWeight: 800, letterSpacing: '0.08em' }} />
              <Typography component="h1" variant="h1" sx={{ fontSize: { xs: '2.8rem', sm: '3.7rem', md: '4.6rem' }, maxWidth: 720 }}>
                Tu próxima historia <Box component="span" sx={{ color: 'secondary.light' }}>comienza</Box> sobre dos ruedas.
              </Typography>
              <Typography sx={{ mt: 3, color: '#C7CFDA', fontSize: { xs: '1rem', md: '1.15rem' }, maxWidth: 550, lineHeight: 1.8 }}>
                Explora nuestro catálogo, compara modelos y encuentra la motocicleta que acompaña tu próximo destino.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4, maxWidth: 420 }}>
                <Button fullWidth size="large" color="secondary" variant="contained" endIcon={<ArrowForwardRoundedIcon />} onClick={() => document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })}>Explorar motos</Button>
                <Button fullWidth size="large" variant="outlined" component={RouterLink} to="/register" sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.35)', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.06)' } }}>Crear mi cuenta</Button>
              </Stack>
              <Stack direction="row" spacing={3} sx={{ mt: 5, flexWrap: 'wrap', rowGap: 1 }}>
                {[['Catálogo','Modelos disponibles'],['Compra','Proceso sencillo'],['Cuenta','Todo en un lugar']].map(([a,b]) => (
                  <Box key={a}><Typography fontWeight={850}>{a}</Typography><Typography variant="caption" sx={{ color: '#9CA8B8' }}>{b}</Typography></Box>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ minHeight: { xs: 260, md: 420 }, borderRadius: 6, position: 'relative', display: 'grid', placeItems: 'center', overflow: 'hidden', background: 'linear-gradient(145deg, #202B3A 0%, #141C28 58%, #0D131D 100%)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <Box aria-hidden="true" sx={{ position: 'absolute', width: '72%', aspectRatio: '1', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%' }} />
                <Box aria-hidden="true" sx={{ position: 'absolute', width: '52%', aspectRatio: '1', border: '1px solid rgba(249,115,22,0.35)', borderRadius: '50%' }} />
                <TwoWheelerRoundedIcon aria-hidden="true" sx={{ fontSize: { xs: 190, md: 300 }, color: 'secondary.main', filter: 'drop-shadow(0 18px 25px rgba(0,0,0,0.45))' }} />
                <Box sx={{ position: 'absolute', bottom: 20, left: 20, right: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                  <Box><Typography variant="overline" sx={{ color: '#FDBA74', letterSpacing: '0.16em' }}>ELIGE TU RUTA</Typography><Typography variant="h5" fontWeight={850}>Muévete a tu manera.</Typography></Box>
                  <Chip label="MOTO STORE" sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: 'white', fontWeight: 800 }} />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: { xs: 7, md: 10 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'start', sm: 'end' }} spacing={2} sx={{ mb: 4 }}>
          <Box>
            <Typography variant="overline" color="secondary.main" fontWeight={900} letterSpacing="0.15em">SELECCIÓN PARA TI</Typography>
            <Typography component="h2" variant="h3" sx={{ mt: 0.5, fontSize: { xs: '2rem', md: '2.6rem' } }}>Motos destacadas</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>Conoce algunos modelos disponibles en nuestro catálogo.</Typography>
          </Box>
          <Button endIcon={<ArrowForwardRoundedIcon />} onClick={() => navigate('/register')}>Ver catálogo completo</Button>
        </Stack>
        <Grid container spacing={3}>
          {loading && [1,2,3].map(n => <Grid item xs={12} sm={6} md={4} key={n}><Skeleton variant="rounded" height={330}/></Grid>)}
          {!loading && motos.length > 0 && motos.map(moto => (
            <Grid item xs={12} sm={6} md={4} key={moto.id}>
              <Card sx={{ height: '100%', overflow: 'hidden', borderRadius: 4, transition: 'transform 180ms ease, box-shadow 180ms ease', '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 18px 38px rgba(17,24,39,0.12)' } }}>
                <Box sx={{ bgcolor: '#F0F2F5', p: 2 }}>
                  <CardMedia component="img" image={moto.imagen || '/moto-placeholder.webp'} alt={moto.nombre} loading="lazy" width="640" height="360" sx={{ height: 205, objectFit: 'contain' }} />
                </Box>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="overline" color="secondary.main" fontWeight={850}>{moto.marca}</Typography>
                  <Typography variant="h5" sx={{ mt: 0.5 }}>{moto.nombre}</Typography>
                  <Typography color="text.secondary" variant="body2" sx={{ mt: 1, minHeight: 40 }}>{moto.descripcion || 'Descubre este modelo en nuestro catálogo.'}</Typography>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 2 }}>
                    <Typography variant="h6" color="primary.main">{money(moto.precio)}</Typography>
                    <Button variant="contained" color="secondary" onClick={() => navigate('/login')} aria-label={`Consultar ${moto.nombre}`}>Consultar</Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
          {!loading && motos.length === 0 && (
            <Grid item xs={12}>
              <Card sx={{ p: 4, textAlign: 'center', borderRadius: 4 }}>
                <TwoWheelerRoundedIcon sx={{ fontSize: 46, color: 'text.disabled' }} />
                <Typography variant="h6" sx={{ mt: 1 }}>Estamos preparando el catálogo</Typography>
                <Typography color="text.secondary">Pronto encontrarás aquí los modelos disponibles.</Typography>
              </Card>
            </Grid>
          )}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: '#EEF1F5', py: { xs: 6, md: 8 } }}>
        <Container maxWidth="xl">
          <Typography component="h2" variant="h3" textAlign="center" sx={{ fontSize: { xs: '2rem', md: '2.5rem' }, mb: 5 }}>Compra con confianza</Typography>
          <Grid container spacing={3}>
            {[
              { icon: <VerifiedRoundedIcon />, title: 'Información clara', text: 'Consulta precios, características y disponibilidad de cada modelo.' },
              { icon: <LocalShippingRoundedIcon />, title: 'Proceso organizado', text: 'Gestiona tus solicitudes y consulta tus compras desde tu cuenta.' },
              { icon: <SupportAgentRoundedIcon />, title: 'Atención cercana', text: 'Encuentra la información que necesitas durante tu experiencia.' },
            ].map(item => <Grid item xs={12} md={4} key={item.title}>
              <Card sx={{ height: '100%', p: 3, borderRadius: 4 }}>
                <Box sx={{ width: 50, height: 50, borderRadius: 3, display: 'grid', placeItems: 'center', bgcolor: 'rgba(249,115,22,0.12)', color: 'secondary.dark' }}>{item.icon}</Box>
                <Typography variant="h6" sx={{ mt: 2 }}>{item.title}</Typography>
                <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>{item.text}</Typography>
              </Card>
            </Grid>)}
          </Grid>
        </Container>
      </Box>

      <Box component="footer" sx={{ bgcolor: '#101722', color: 'white', py: 4 }}>
        <Container maxWidth="xl">
          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'start', sm: 'center' }} spacing={2}>
            <Stack direction="row" alignItems="center" spacing={1}><TwoWheelerRoundedIcon color="secondary"/><Typography fontWeight={900}>MOTO STORE</Typography></Stack>
            <Typography variant="body2" sx={{ color: '#AAB4C2' }}>© {new Date().getFullYear()} Moto Store. Todos los derechos reservados.</Typography>
            <Button component={RouterLink} to="/login" color="secondary">Acceso de usuarios</Button>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
