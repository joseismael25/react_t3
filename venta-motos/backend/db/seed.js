import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { pool } from '../src/config/db.js';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { dirname } from 'node:path';
dotenv.config({ path: path.resolve(dirname(fileURLToPath(import.meta.url)), '../.env') });
const here = dirname(fileURLToPath(import.meta.url));
try {
  const schema = await readFile(path.join(here, 'schema.sql'), 'utf8');
  await pool.query(schema);
  const initialUsers = [
    { nombre: 'Ana Pérez', correo: 'ana@empresa.com', rol: 'admin', password: process.env.ADMIN_PASSWORD },
    { nombre: 'Luis Gómez', correo: 'luis@empresa.com', rol: 'editor', password: process.env.EDITOR_PASSWORD }
  ];
  for (const user of initialUsers) {
    if (!user.password) { console.warn(`No se creó ${user.correo}: configura la variable de contraseña correspondiente en backend/.env`); continue; }
    const hash = await bcrypt.hash(user.password, 12);
    await pool.query('INSERT INTO usuarios(nombre, correo, password_hash, rol) VALUES($1,$2,$3,$4) ON CONFLICT(correo) DO NOTHING', [user.nombre, user.correo.toLowerCase(), hash, user.rol]);
    console.log(`Usuario inicial verificado: ${user.correo}`);
  }
  console.log('Esquema y seed completados.');
} catch (error) { console.error('Error ejecutando seed:', error.message); process.exitCode = 1; }
finally { await pool.end(); }
