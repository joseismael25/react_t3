# 🏍️ MOTO STORE — Sistema de Venta de Motocicletas

## 🌐 Enlaces del proyecto

| Servicio | Enlace |
|---|---|
| 🖥️ **Aplicación web (Vercel)** | [VER MOTO STORE](https://TU-PROYECTO.vercel.app) |
| ⚙️ **Backend / API (Render)** | [API MOTO STORE](https://TU-API.onrender.com) |
| 🗄️ **Base de datos (Neon)** | [Neon PostgreSQL](https://neon.tech/) |
| 📁 **Repositorio GitHub** | [Ver código fuente](https://github.com/TU-USUARIO/TU-REPOSITORIO) |

> **Nota:** Reemplaza las direcciones de ejemplo por las URL reales que te proporcionen Vercel, Render y GitHub.

---

## 📌 Descripción del proyecto

**Moto Store** es una aplicación web para la comercialización de motocicletas, desarrollada con React y Material UI.

El sistema permite gestionar usuarios, motocicletas, ventas y compras mediante una arquitectura cliente-servidor, con una base de datos PostgreSQL alojada en Neon.

La aplicación cuenta con tres tipos de usuarios y dashboards independientes según los permisos asignados.

## 🚀 Tecnologías utilizadas

### Frontend
- React
- Vite
- Material UI (MUI)
- JavaScript
- React Router

### Backend
- Node.js
- Express
- JavaScript
- API REST
- bcrypt para cifrado de contraseñas
- JSON Web Token (JWT) para autenticación

### Base de datos
- PostgreSQL
- Neon

### Despliegue
- Vercel: frontend.
- Render: backend.
- Neon: base de datos.

---

## 📂 Estructura del proyecto

```text
venta-motos/
│
├── backend/
│   ├── db/
│   │   ├── schema.sql
│   │   └── seed.js
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── server.js
│   │
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── theme/
│   │
│   ├── .env
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 👥 Roles del sistema

El sistema dispone de tres roles:

### 1. Administrador
- Acceso al dashboard administrativo.
- Gestión de motocicletas.
- Administración de usuarios.
- Consulta y gestión de ventas.

### 2. Editor
- Acceso al dashboard de edición.
- Consulta de motocicletas.
- Edición de motocicletas.
- Sin acceso a la administración de usuarios ni ventas.

### 3. Cliente
- Acceso al catálogo de motocicletas.
- Consulta de detalles de motocicletas.
- Gestión de su perfil.
- Consulta de sus compras.

---

## 🔐 Usuarios iniciales

El sistema utiliza un proceso de inicialización de usuarios (Seed) para registrar los usuarios administrativos en la base de datos.

| Nombre | Correo | Rol |
|---|---|---|
| Ana Pérez | ana@empresa.com | Admin |
| Luis Gómez | luis@empresa.com | Editor |

Las contraseñas son definidas mediante variables de entorno y almacenadas de forma cifrada utilizando bcrypt.

Los nuevos registros públicos reciben automáticamente el rol de cliente.

---

## ⚙️ Instalación y ejecución local

### 1. Requisitos previos

Instalar:

- Node.js (versión LTS).
- Visual Studio Code.
- Navegador web.
- Cuenta en Neon.

### 2. Clonar el repositorio

```bash
git clone https://github.com/TU-USUARIO/TU-REPOSITORIO.git
```

Ingresar a la carpeta:

```bash
cd venta-motos
```

### 3. Configurar el backend

Ingresar a la carpeta:

```bash
cd backend
```

Instalar dependencias:

```bash
npm install
```

Crear un archivo `.env` dentro de `backend` con las siguientes variables:

```env
PORT=4000
NODE_ENV=development

FRONTEND_URL=http://localhost:5173

DATABASE_URL=TU_CONNECTION_STRING_DE_NEON

JWT_SECRET=TU_CLAVE_PRIVADA

ADMIN_PASSWORD=TU_CONTRASEÑA_ADMIN
EDITOR_PASSWORD=TU_CONTRASEÑA_EDITOR
```

Reemplazar los valores de ejemplo por las credenciales correspondientes.

### 4. Ejecutar el backend

```bash
npm run dev
```

El servidor estará disponible en:

```text
http://localhost:4000
```

### 5. Configurar el frontend

Abrir una segunda terminal y ejecutar:

```bash
cd frontend
```

Instalar dependencias:

```bash
npm install
```

Crear el archivo `.env` dentro de `frontend`:

```env
VITE_API_URL=http://localhost:4000/api
```

### 6. Ejecutar el frontend

```bash
npm run dev
```

Abrir en el navegador:

```text
http://localhost:5173
```

---

## 🗄️ Configuración de la base de datos

La base de datos utiliza PostgreSQL mediante Neon.

Para configurarla:

1. Crear una cuenta en Neon.
2. Crear un proyecto PostgreSQL.
3. Obtener el Connection String.
4. Guardarlo en `backend/.env` mediante `DATABASE_URL`.
5. Ejecutar el backend para realizar la inicialización de la base de datos.

La inicialización incluye la creación de los usuarios administrativos mediante el sistema Seed.

---

## ☁️ Despliegue

### Frontend — Vercel

- Importar el repositorio de GitHub.
- Seleccionar `frontend` como Root Directory.
- Framework: Vite.
- Build Command: `npm run build`.
- Output Directory: `dist`.
- Configurar `VITE_API_URL` con la URL pública del backend.

### Backend — Render

- Crear un servicio Web Service.
- Conectar el repositorio de GitHub.
- Seleccionar `backend` como Root Directory.
- Build Command: `npm install`.
- Start Command: `npm start`.
- Configurar las variables de entorno del servidor.

### Base de datos — Neon

Configurar `DATABASE_URL` en las variables de entorno privadas del backend.

---

## 🔒 Seguridad

- Las contraseñas se almacenan cifradas mediante bcrypt.
- La conexión a PostgreSQL se realiza desde el backend.
- Las credenciales sensibles se almacenan en variables de entorno.
- El acceso a las rutas se controla mediante roles.
- Los usuarios registrados públicamente reciben el rol cliente.
- El archivo `.env` no debe publicarse en GitHub.

---

## 📱 Diseño y experiencia de usuario

La aplicación utiliza Material UI para construir una interfaz responsive y adaptable a:

- Computadores.
- Tablets.
- Dispositivos móviles.

Se busca mantener una experiencia de navegación clara, accesible y consistente.

---

## 📊 Optimización

El proyecto contempla optimizaciones orientadas a las cuatro categorías de Google Lighthouse:

- Performance.
- Accessibility.
- Best Practices.
- SEO.

La puntuación final debe comprobarse mediante auditorías sobre la versión de producción.

---

## 👨‍💻 Autor

**Proyecto académico: Moto Store**

Desarrollo de una aplicación web para la gestión y comercialización de motocicletas.

**Tecnologías principales:** React, Material UI, Node.js, Express y PostgreSQL.

---

© 2026 Moto Store. Todos los derechos reservados.