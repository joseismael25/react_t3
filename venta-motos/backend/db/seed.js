import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { pool } from '../src/config/db.js';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { dirname } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));

try {
  const schema = await readFile(path.join(here, 'schema.sql'), 'utf8');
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
      throw new Error(`Falta la variable de contraseña para ${user.correo}. Configura ADMIN_PASSWORD o EDITOR_PASSWORD.`);
    }

    const hash = await bcrypt.hash(user.password, 12);
    const result = await pool.query(
      `INSERT INTO usuarios (nombre, correo, password_hash, rol)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (correo) DO NOTHING
       RETURNING id`,
      [user.nombre, user.correo.toLowerCase(), hash, user.rol]
    );

    console.log(
      result.rowCount
        ? `Usuario creado: ${user.correo}`
        : `Usuario ya existente, no se duplicó: ${user.correo}`
    );
  }

  console.log('Esquema y seed completados.');
} catch (error) {
  console.error('Error ejecutando seed:', error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
