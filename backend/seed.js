require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const Usuario = require('./models/Usuario');
const Producto = require('./models/Producto');
const Pedido = require('./models/Pedido');

const cargarDatos = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log('Conectado a MongoDB');

        // limpiar datos anteriores
        await Pedido.deleteMany();
        await Producto.deleteMany();
        await Usuario.deleteMany();

        // crear contraseñas cifradas
        const passwordAdmin = await bcrypt.hash('Admin12345', 10);
        const passwordCliente = await bcrypt.hash('Cliente12345', 10);

        // crear usuarios de prueba
        await Usuario.create([
            {
                nombre: 'Administrador',
                email: 'admin@tienda.com',
                password: passwordAdmin,
                rol: 'admin'
            },
            {
                nombre: 'Cliente Prueba',
                email: 'cliente@tienda.com',
                password: passwordCliente,
                rol: 'cliente'
            }
        ]);

        // productos iniciales
        const productos = [
            {
                nombre: 'Laptop HP',
                descripcion: 'Laptop ideal para trabajo y estudio',
                precio: 35000,
                categoria: 'Tecnologia',
                stock: 10,
                imagen: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600'
            },
            {
                nombre: 'Mouse inalambrico',
                descripcion: 'Mouse ergonomico con conexion inalambrica',
                precio: 850,
                categoria: 'Accesorios',
                stock: 25,
                imagen: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600'
            },
            {
                nombre: 'Teclado mecanico',
                descripcion: 'Teclado mecanico para trabajar y jugar',
                precio: 2200,
                categoria: 'Accesorios',
                stock: 15,
                imagen: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600'
            },
            {
                nombre: 'Monitor Full HD',
                descripcion: 'Monitor de alta definicion para computadora',
                precio: 12000,
                categoria: 'Tecnologia',
                stock: 8,
                imagen: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600'
            },
            {
                nombre: 'Audifonos Bluetooth',
                descripcion: 'Audifonos inalambricos con sonido de calidad',
                precio: 1800,
                categoria: 'Audio',
                stock: 20,
                imagen: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'
            },
            {
                nombre: 'Smartphone',
                descripcion: 'Telefono inteligente con pantalla tactil',
                precio: 18500,
                categoria: 'Tecnologia',
                stock: 12,
                imagen: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600'
            }
        ];

        await Producto.insertMany(productos);

        console.log('Usuarios de prueba creados');
        console.log('Seis productos cargados correctamente');

    } catch (error) {
        console.error('Error al cargar datos:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

cargarDatos();