import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();
const { Pool } = pg;
if (!process.env.DATABASE_URL) throw new Error('Falta DATABASE_URL en backend/.env');
export const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : { rejectUnauthorized: false }, max: 10, idleTimeoutMillis: 30000 });
pool.on('error', (err) => console.error('Error inesperado en PostgreSQL:', err.message));
export async function query(text, params=[]) { return pool.query(text, params); }
