
Tienda Online

Descripción:

Tienda Online es una aplicación web de comercio electrónico que permite a 
los usuarios consultar productos, registrarse, iniciar sesión, realizar compras y 
consultar sus pedidos.

También cuenta con un panel de administración desde el cual se pueden gestionar 
los productos y actualizar el estado de los pedidos.

Tecnologías utilizadas:

Backend:
- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcryptjs

Frontend
- React
- Vite
- React Router
- Axios
- CSS

Funcionalidades:

Clientes:
- Registro e inicio de sesión.
- Consulta del catálogo de productos.
- Búsqueda y filtrado por categorías.
- Visualización de detalles de cada producto.
- Agregar productos al carrito.
- Realizar pedidos.
- Consultar el historial de compras.

Administrador:
- Inicio de sesión con rol de administrador.
- Crear productos.
- Editar productos.
- Eliminar productos.
- Consultar todos los pedidos.
- Actualizar el estado de los pedidos.

Requisitos:

Para ejecutar el proyecto se necesita:

- Node.js y npm.
- MongoDB Atlas o una instancia de MongoDB.
- Visual Studio Code (recomendado).

Instalación:

1. Clonar el repositorio:

git clone URL_DEL_REPOSITORIO

2. Configurar el backend

cd tienda-online/backend
npm install

Crear un archivo `.env` dentro de la carpeta `backend` con las siguientes variables:

MONGODB_URI=tu_conexion_de_mongodb
PORT=3000
JWT_SECRET=tu_clave_secreta


3. Ejecutar el backend

npm run dev

El servidor estará disponible en:

http://localhost:3000

4. Configurar el frontend

Abrir otra terminal:

cd tienda-online/frontend
npm install

5. Ejecutar el frontend

npm run dev

La aplicación estará disponible en:

http://localhost:5173

Usuarios de prueba:

|      Rol      |       Correo       |  Contraseña  |
|---------------|--------------------|--------------|
| Administrador |  admin@tienda.com  |  Admin12345  |
|    Cliente    | cliente@tienda.com | Cliente12345 |

Estructura del proyecto:

tienda-online/
│
├── backend/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   ├── seed.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── index.html
│   └── package.json
│
└── README.md

Seguridad:

- Las contraseñas se almacenan mediante hash con bcryptjs.
- La autenticación utiliza JSON Web Tokens.
- Las rutas administrativas están protegidas mediante verificación de roles.
- Las credenciales de MongoDB y JWT se configuran mediante variables de entorno.
- El archivo `.env` no debe compartirse ni subirse al repositorio.
