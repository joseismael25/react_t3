# Despliegue de Moto Store

## Render (backend)
- Root Directory: `venta-motos/backend` si el repositorio contiene la carpeta `venta-motos` en su raíz. Si `backend` aparece directamente en la raíz del repositorio, usa `backend`.
- Build Command: `npm install`
- Start Command: `npm start`
- Variables: `DATABASE_URL`, `JWT_SECRET`, `ADMIN_PASSWORD`, `EDITOR_PASSWORD`, `FRONTEND_URL`, `NODE_ENV=production`.
- `JWT_SECRET` debe tener al menos 32 caracteres aleatorios. No incluyas `JWT_SECRET=` dentro del campo Value; el nombre va en Key y solo el secreto va en Value.
- `FRONTEND_URL=https://react-t3.vercel.app`

## Vercel (frontend)
- Root Directory: `venta-motos/frontend` si el repositorio contiene la carpeta `venta-motos` en su raíz. Si `frontend` aparece directamente en la raíz, usa `frontend`.
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variable (Production): `VITE_API_URL=https://react-t3-9t1l.onrender.com/api`
- Después de cambiar variables, crea un nuevo deployment.

## Comprobación
Abre `https://react-t3-9t1l.onrender.com/api/health`. La respuesta esperada es:
`{"status":"ok","database":"connected"}`

El backend ahora valida `DATABASE_URL` y `JWT_SECRET` al iniciar. Si falta una variable, Render mostrará un mensaje claro en Logs y no esperará al primer inicio de sesión para fallar.

## Usuarios iniciales
El servidor ejecuta el esquema y comprueba los usuarios:
- Ana Pérez: `ana@empresa.com` (admin)
- Luis Gómez: `luis@empresa.com` (editor)

Las contraseñas se toman de `ADMIN_PASSWORD` y `EDITOR_PASSWORD`. `ON CONFLICT DO NOTHING` evita duplicados y no cambia las contraseñas de cuentas que ya existan.
