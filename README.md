 
# 🏍️ MOTO STORE

**Sistema web de venta de motocicletas con paneles de administración, gestión de inventario y autenticación por roles.**

## 🌐 Enlaces del proyecto

| Servicio | Enlace |
|---|---|
| 🖥️ Aplicación web (Frontend) | https://react-t3.vercel.app/ |
| ⚙️ API (Backend) | https://react-t3-9t1l.onrender.com/ |
| ❤️ Estado de la API | https://react-t3-9t1l.onrender.com/api/health |
| 📦 Repositorio GitHub | https://github.com/joseismael25/react_t3 |

---

## 📌 1. Descripción del proyecto

Moto Store es una aplicación web desarrollada para la comercialización de motocicletas. Permite administrar el inventario, gestionar usuarios, controlar ventas y ofrecer a los clientes un catálogo de motocicletas.

El sistema cuenta con autenticación segura y tres tipos de usuarios, cada uno con permisos y funcionalidades específicas.

### Objetivos principales

- Gestionar motocicletas y su inventario.
- Administrar usuarios y sus roles.
- Consultar y gestionar ventas.
- Permitir que los clientes exploren el catálogo.
- Gestionar las compras de los clientes.
- Proporcionar una interfaz moderna y responsive.

## 🛠️ 2. Tecnologías utilizadas

### Frontend
- React.
- Vite.
- Material UI (MUI).
- JavaScript.
- React Router.
- Diseño responsive.

### Backend
- Node.js.
- Express.js.
- PostgreSQL.
- Neon Database.
- JSON Web Token (JWT).
- bcryptjs.
- Nodemailer.

### Despliegue
- Vercel: alojamiento del frontend.
- Render: alojamiento del backend.
- Neon: alojamiento de la base de datos PostgreSQL.
- GitHub: control de versiones y almacenamiento del código.

## 📁 3. Estructura del proyecto

```text
venta-motos/
│
├── backend/
│   ├── db/
│   │   └── seed.js
│   │
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── env.js
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   │
│   │   ├── routes/
│   │   │   └── auth.routes.js
│   │   │
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env
│
└── README.md
```

*La estructura anterior muestra los directorios y archivos principales del proyecto.*

## 👥 4. Roles del sistema

El sistema dispone de tres roles:

### Administrador (Admin)

Tiene acceso completo al sistema.

Funciones:
- Consultar el dashboard administrativo.
- Crear, editar y eliminar motocicletas.
- Consultar usuarios registrados.
- Consultar ventas y pedidos.
- Gestionar el inventario.

### Editor

Tiene permisos limitados.

Funciones:
- Acceder al dashboard del editor.
- Consultar motocicletas.
- Editar información de motocicletas.

No puede administrar usuarios, consultar ventas ni eliminar usuarios.

### Cliente

Es el usuario que utiliza la tienda.

Funciones:
- Consultar el catálogo de motocicletas.
- Visualizar detalles de los productos.
- Realizar compras.
- Consultar sus compras.
- Consultar su perfil.

### Redirección según el rol

| Rol | Ruta |
|---|---|
| Admin | `/admin/dashboard` |
| Editor | `/editor/dashboard` |
| Cliente | `/cliente/dashboard` |

Las rutas protegidas impiden que un usuario acceda a funcionalidades que no corresponden a sus permisos.

## 🗄️ 5. Base de datos Neon

Moto Store utiliza PostgreSQL mediante Neon.

La conexión se realiza desde el backend, nunca directamente desde React.

### Configuración

1. Crear una cuenta en https://neon.tech/.
2. Crear un proyecto PostgreSQL.
3. Crear o seleccionar la base de datos.
4. Abrir el apartado de conexión.
5. Copiar el connection string.
6. Guardarlo en la variable `DATABASE_URL` del backend.

La conexión debe mantenerse privada y nunca debe publicarse en GitHub.

### Variables de entorno del backend

Crear un archivo `.env` dentro de `backend/`:

```env
DATABASE_URL=TU_CONEXION_DE_NEON
JWT_SECRET=TU_CLAVE_SECRETA
ADMIN_PASSWORD=TU_CONTRASEÑA_ADMIN
EDITOR_PASSWORD=TU_CONTRASEÑA_EDITOR

FRONTEND_URL=https://react-t3.vercel.app

NODE_ENV=development
```

Las contraseñas del administrador y editor deben ser definidas por el propietario del proyecto.

### Usuarios iniciales

El sistema contempla dos usuarios iniciales:

| Nombre | Correo | Rol |
|---|---|---|
| Ana Pérez | ana@empresa.com | admin |
| Luis Gómez | luis@empresa.com | editor |

Sus contraseñas se configuran mediante las variables de entorno correspondientes.

El proceso de seed permite crear estos usuarios sin duplicarlos cuando ya existen.

El registro público solamente permite crear usuarios con el rol `cliente`.

## 🔐 6. Seguridad

El proyecto implementa mecanismos de seguridad como:

- Contraseñas protegidas mediante bcrypt.
- Autenticación mediante JWT.
- Protección de rutas según el rol.
- Variables de entorno para información sensible.
- Validación de datos enviados por los formularios.
- Conexión a PostgreSQL desde el backend.
- Restricción de permisos para cada tipo de usuario.

**Importante:** los archivos `.env` no deben subirse al repositorio de GitHub.

## 🚀 7. Instalación y ejecución local

### Requisitos previos

Instalar:

- Node.js (versión LTS).
- npm.
- Git.
- Visual Studio Code.

Descargas:

- Node.js: https://nodejs.org/
- Git: https://git-scm.com/
- Visual Studio Code: https://code.visualstudio.com/

### Clonar el repositorio

```bash
git clone https://github.com/joseismael25/react_t3.git
```

Entrar al proyecto:

```bash
cd react_t3
```

### Ejecutar el backend

Abrir una terminal:

```bash
cd backend
npm install
```

Crear el archivo `.env` y configurar las variables necesarias.

Ejecutar:

```bash
npm start
```

### Ejecutar el frontend

Abrir otra terminal:

```bash
cd frontend
npm install
```

Crear el archivo `.env`:

```env
VITE_API_URL=http://localhost:PUERTO/api
```

Reemplazar `PUERTO` por el puerto local configurado en el backend.

Ejecutar:

```bash
npm run dev
```

Vite mostrará la dirección local para abrir la aplicación en el navegador.

### Compilar para producción

Desde la carpeta `frontend`:

```bash
npm run build
```

El resultado de la compilación se genera en la carpeta `dist`.

## ☁️ 8. Despliegue en Render

El backend está desplegado en Render.

URL:

https://react-t3-9t1l.onrender.com/

### Configuración del servicio

| Campo | Configuración |
|---|---|
| Root Directory | `venta-motos/backend` |
| Build Command | `npm install` |
| Start Command | `npm start` |

### Variables de entorno en Render

Configurar:

```env
DATABASE_URL
JWT_SECRET
ADMIN_PASSWORD
EDITOR_PASSWORD
FRONTEND_URL
NODE_ENV
```

Valores importantes:

```env
FRONTEND_URL=https://react-t3.vercel.app
NODE_ENV=production
```

Las demás variables deben contener los valores privados correspondientes.

Después de modificar variables o actualizar el código, guardar los cambios y esperar a que Render termine el despliegue.

## 🌍 9. Despliegue en Vercel

El frontend está desplegado en Vercel.

URL:

https://react-t3.vercel.app/

### Configuración del proyecto

| Campo | Configuración |
|---|---|
| Root Directory | `venta-motos/frontend` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

### Variable de entorno en Vercel

Crear:

```env
VITE_API_URL=https://react-t3-9t1l.onrender.com/api
```

Seleccionar el entorno Production.

Después de guardar la variable, realizar un nuevo despliegue para que Vite la incorpore a la compilación.

## 🔄 10. Comunicación entre plataformas

La arquitectura del proyecto funciona de la siguiente manera:

```text
       USUARIO
          |
          v
   VERCEL - REACT
          |
          | Solicitudes HTTP
          v
    RENDER - EXPRESS
          |
          | Consultas SQL
          v
      NEON - POSTGRESQL
```

- Vercel entrega la interfaz de usuario.
- React envía solicitudes a la API.
- Render procesa las solicitudes y valida los permisos.
- Neon almacena la información del sistema.

La comunicación entre frontend y backend utiliza la URL de la API y la configuración CORS.

## ❤️ 11. Comprobar el funcionamiento

Para verificar que el backend está disponible, ingresar a:

https://react-t3-9t1l.onrender.com/api/health

La API debe responder con un estado correcto.

También se debe comprobar:

1. Inicio de sesión del administrador.
2. Inicio de sesión del editor.
3. Registro de nuevos clientes.
4. Protección de las rutas.
5. Consulta del catálogo.
6. Conexión con Neon.
7. Comunicación entre Vercel y Render.

## 📱 12. Diseño responsive

La interfaz utiliza Material UI para construir los componentes visuales.

Se utilizan breakpoints para adaptar la aplicación a:

- Celulares.
- Tablets.
- Computadores.

El diseño contempla formularios, tarjetas, tablas, menús laterales, diálogos y dashboards.

## 📈 13. Mejoras futuras

- Integración de pasarelas de pago.
- Seguimiento de pedidos.
- Gestión avanzada del inventario.
- Historial de ventas.
- Notificaciones por correo electrónico.
- Mejoras de rendimiento y accesibilidad.

## 👨‍💻 14. Autor

**Proyecto:** Moto Store  
**Tipo:** Aplicación web de venta de motocicletas.  
**Repositorio:** https://github.com/joseismael25/react_t3

---

**Moto Store — Plataforma web para la gestión y comercialización de motocicletas.**
