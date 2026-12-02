import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import { query, pool } from '../config/db.js';
import { authenticate } from '../middleware/auth.js';
import { getJwtSecret } from '../config/env.js';
const router = Router();
const makeToken = (u) => jwt.sign(
  { id: u.id, nombre: u.nombre, correo: u.correo, rol: u.rol },
  getJwtSecret(),
  { expiresIn: '8h' }
);
router.post('/register', async (req,res,next) => { try {
  const { nombre, correo, password } = req.body;
  if (!nombre?.trim() || !correo || !/^\S+@\S+\.\S+$/.test(correo) || !password || password.length < 8) return res.status(400).json({message:'Ingresa nombre, correo válido y contraseña de al menos 8 caracteres.'});
  const exists = await query('SELECT id FROM usuarios WHERE correo=$1',[correo.toLowerCase().trim()]);
  if (exists.rowCount) return res.status(409).json({message:'Este correo ya está registrado.'});
  const hash = await bcrypt.hash(password,12);
  const result = await query("INSERT INTO usuarios(nombre,correo,password_hash,rol) VALUES($1,$2,$3,'cliente') RETURNING id,nombre,correo,rol",[nombre.trim(),correo.toLowerCase().trim(),hash]);
  const user=result.rows[0]; res.status(201).json({token:makeToken(user),user});
} catch(e){next(e);} });
router.post('/login', async(req,res,next)=>{try{
  const {correo,password}=req.body; const result=await query('SELECT * FROM usuarios WHERE correo=$1',[String(correo||'').toLowerCase().trim()]);
  if(!result.rowCount || !await bcrypt.compare(password||'',result.rows[0].password_hash)) return res.status(401).json({message:'Correo o contraseña incorrectos.'});
  const u=result.rows[0]; const user={id:u.id,nombre:u.nombre,correo:u.correo,rol:u.rol}; res.json({token:makeToken(user),user});
}catch(e){next(e);}});
router.get('/me',authenticate,(req,res)=>res.json({user:req.user}));
router.post('/forgot-password',async(req,res,next)=>{try{
  const correo=String(req.body.correo||'').toLowerCase().trim(); const found=await query('SELECT id FROM usuarios WHERE correo=$1',[correo]);
  // Respuesta neutra para no revelar si una cuenta existe.
  if(found.rowCount){const token=crypto.randomBytes(32).toString('hex');const hash=crypto.createHash('sha256').update(token).digest('hex');await query("INSERT INTO recuperacion_password(usuario_id,token_hash,expira_en) VALUES($1,$2,NOW()+INTERVAL '30 minutes')",[found.rows[0].id,hash]);
    if(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD){const transport=nodemailer.createTransport({host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT||587),secure:Number(process.env.SMTP_PORT)===465,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASSWORD}});const link=`${process.env.FRONTEND_URL}/reset-password?token=${token}`;await transport.sendMail({from:process.env.SMTP_FROM||process.env.SMTP_USER,to:correo,subject:'Recuperación de contraseña',text:`Para cambiar tu contraseña abre este enlace (válido 30 minutos): ${link}`});}
    else console.warn('SMTP no configurado: se generó un token pero no se envió correo. Configura SMTP para activar el envío.');
  } res.json({message:'Si el correo está registrado y el servicio de correo está configurado, recibirás instrucciones.'});
}catch(e){next(e);}});
router.post('/reset-password',async(req,res,next)=>{try{const {token,password}=req.body;if(!token||!password||password.length<8)return res.status(400).json({message:'Token y contraseña de al menos 8 caracteres requeridos.'});const hash=crypto.createHash('sha256').update(token).digest('hex');const r=await query('SELECT * FROM recuperacion_password WHERE token_hash=$1 AND usado=FALSE AND expira_en>NOW()',[hash]);if(!r.rowCount)return res.status(400).json({message:'El enlace no es válido o expiró.'});const pw=await bcrypt.hash(password,12);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('UPDATE usuarios SET password_hash=$1 WHERE id=$2',[pw,r.rows[0].usuario_id]);
    await client.query('UPDATE recuperacion_password SET usado=TRUE WHERE id=$1',[r.rows[0].id]);
    await client.query('COMMIT');
  } catch (transactionError) {
    await client.query('ROLLBACK');
    throw transactionError;
  } finally {
    client.release();
  }
  res.json({message:'Contraseña actualizada.'});}catch(e){next(e);}});
export default router;
