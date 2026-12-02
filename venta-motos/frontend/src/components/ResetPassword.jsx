import {useState} from 'react';
import {Alert,Box,Button,Card,CardContent,TextField,Typography} from '@mui/material';
import {Link as RouterLink,useSearchParams,useNavigate} from 'react-router-dom';
import {api} from '../services/api';
export default function ResetPassword(){
  const [params]=useSearchParams(),nav=useNavigate();
  const [password,setPassword]=useState(''),[confirm,setConfirm]=useState(''),[message,setMessage]=useState(''),[error,setError]=useState('');
  async function submit(e){e.preventDefault();setError('');setMessage('');if(password!==confirm){setError('Las contraseñas no coinciden.');return;}try{const d=await api('/auth/reset-password',{method:'POST',body:JSON.stringify({token:params.get('token'),password})});setMessage(d.message);setTimeout(()=>nav('/login'),1200);}catch(e){setError(e.message);}}
  return <Box sx={{minHeight:'100vh',display:'grid',placeItems:'center',p:2}}><Card sx={{width:'100%',maxWidth:440}}><CardContent sx={{p:4}}><Typography variant="h4" gutterBottom>Cambiar contraseña</Typography>{message&&<Alert severity="success" sx={{mb:2}}>{message}</Alert>}{error&&<Alert severity="error" sx={{mb:2}}>{error}</Alert>}<Box component="form" onSubmit={submit}><TextField fullWidth required type="password" label="Nueva contraseña" value={password} onChange={e=>setPassword(e.target.value)} margin="normal" inputProps={{minLength:8}}/><TextField fullWidth required type="password" label="Confirmar contraseña" value={confirm} onChange={e=>setConfirm(e.target.value)} margin="normal" inputProps={{minLength:8}}/><Button fullWidth type="submit" variant="contained" sx={{mt:2}}>Guardar contraseña</Button></Box><Button component={RouterLink} to="/login" sx={{mt:2}}>Volver al inicio</Button></CardContent></Card></Box>;
}
