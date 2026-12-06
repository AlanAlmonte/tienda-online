
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const productoRoutes = require('./routes/productoRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Bienvenido a la API de Tienda Online'
    });
});

// rutas de la api
app.use('/auth', authRoutes);
app.use('/productos', productoRoutes);
app.use('/pedidos', pedidoRoutes);

// conexion a mongodb
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB');

        app.listen(PORT, () => {
            console.log(`Servidor ejecutandose en el puerto ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error al conectar con MongoDB:', error.message);
    });
