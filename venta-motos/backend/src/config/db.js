import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

if (!process.env.DATABASE_URL?.trim()) {
  throw new Error('Falta DATABASE_URL. Configúrala en backend/.env o en las variables de Render.');
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on('error', (error) => {
  console.error('Error inesperado en PostgreSQL:', error.message);
});

export function query(text, params = []) {
  return pool.query(text, params);
}
