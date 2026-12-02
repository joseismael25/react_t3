import 'dotenv/config';

// Centraliza la lectura de variables. Se leen al importar este módulo,
// después de cargar dotenv y también desde las variables del servicio en Render.
export function getJwtSecret() {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret) {
    throw new Error(
      'Falta JWT_SECRET. Configura una variable de entorno JWT_SECRET en Render y vuelve a desplegar.'
    );
  }
  return secret;
}

export function validateEnvironment() {
  const missing = ['DATABASE_URL', 'JWT_SECRET'].filter(
    (key) => !process.env[key]?.trim()
  );

  if (missing.length) {
    throw new Error(`Faltan variables obligatorias: ${missing.join(', ')}`);
  }

  if ((process.env.JWT_SECRET || '').trim().length < 32) {
    console.warn('ADVERTENCIA: JWT_SECRET tiene menos de 32 caracteres. Usa una clave aleatoria larga.');
  }

  console.log('Configuración de entorno:');
  console.log(`- DATABASE_URL: ${process.env.DATABASE_URL ? 'configurada' : 'FALTA'}`);
  console.log(`- JWT_SECRET: ${process.env.JWT_SECRET?.trim() ? 'configurada' : 'FALTA'}`);
  console.log(`- FRONTEND_URL: ${process.env.FRONTEND_URL ? 'configurada' : 'no configurada'}`);
}
