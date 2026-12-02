import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { pool } from './config/db.js';
import { validateEnvironment } from './config/env.js';
import authRoutes from './routes/auth.routes.js';
import motoRoutes from './routes/motos.routes.js';
import userRoutes from './routes/users.routes.js';
import salesRoutes from './routes/sales.routes.js';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { dirname } from 'node:path';
import bcrypt from 'bcryptjs';

const app = express();

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);

app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    // Permite solicitudes sin Origin (curl/health checks) y los dominios autorizados.
    if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ''))) {
      return callback(null, true);
    }
    return callback(new Error('Origen no autorizado por CORS.'));
  },
  credentials: true,
}));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

async function initialize() {
  const schemaPath = path.resolve(
    dirname(fileURLToPath(import.meta.url)),
    '../db/schema.sql'
  );
  const schema = await readFile(schemaPath, 'utf8');
  await pool.query(schema);

  const initialUsers = [
    {
      nombre: 'Ana Pérez',
      correo: 'ana@empresa.com',
      rol: 'admin',
      password: process.env.ADMIN_PASSWORD,
    },
    {
      nombre: 'Luis Gómez',
      correo: 'luis@empresa.com',
      rol: 'editor',
      password: process.env.EDITOR_PASSWORD,
    },
  ];

  for (const user of initialUsers) {
    if (!user.password) {
      console.warn(`Seed omitido para ${user.correo}: falta la variable de contraseña correspondiente.`);
      continue;
    }

    const hash = await bcrypt.hash(user.password, 12);
    await pool.query(
      `INSERT INTO usuarios (nombre, correo, password_hash, rol)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (correo) DO NOTHING`,
      [user.nombre, user.correo, hash, user.rol]
    );
    console.log(`Usuario inicial comprobado: ${user.correo}`);
  }
}

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    console.error('Health check: error de base de datos:', error.message);
    res.status(503).json({ status: 'error', database: 'disconnected' });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/motos', motoRoutes);
app.use('/api/users', userRoutes);
app.use('/api/sales', salesRoutes);

app.use((err, req, res, next) => {
  console.error('Error de API:', err);
  if (res.headersSent) return next(err);
  res.status(err.status || 500).json({
    message: err.status && err.status < 500
      ? err.message
      : 'Error interno del servidor.',
  });
});

const port = Number(process.env.PORT || 4000);

async function start() {
  validateEnvironment();
  await initialize();
  app.listen(port, '0.0.0.0', () => {
    console.log(`API escuchando en el puerto ${port}`);
  });
}

start().catch(async (error) => {
  console.error('No se pudo iniciar la API:', error.message);
  await pool.end().catch(() => {});
  process.exit(1);
});
