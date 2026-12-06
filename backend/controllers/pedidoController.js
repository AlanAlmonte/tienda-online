const Pedido = require('../models/Pedido');
const Producto = require('../models/Producto');

// crear un pedido
const crearPedido = async (req, res) => {
    try {
        const { items } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                mensaje: 'El pedido debe contener productos'
            });
        }

        let total = 0;
        const productosPedido = [];

        for (const item of items) {
            if (!item.producto || !Number.isInteger(item.cantidad) || item.cantidad < 1) {
                return res.status(400).json({
                    mensaje: 'Producto o cantidad invalida'
                });
            }

            const producto = await Producto.findById(item.producto);

            if (!producto) {
                return res.status(404).json({
                    mensaje: 'Uno de los productos no existe'
                });
            }

            if (producto.stock < item.cantidad) {
                return res.status(400).json({
                    mensaje: `Stock insuficiente para ${producto.nombre}`
                });
            }

            productosPedido.push({
                producto: producto._id,
                nombre: producto.nombre,
                precio: producto.precio,
                cantidad: item.cantidad
            });

            total += producto.precio * item.cantidad;
        }

        for (const item of productosPedido) {
            await Producto.findByIdAndUpdate(item.producto, {
                $inc: { stock: -item.cantidad }
            });
        }

        const pedido = await Pedido.create({
            usuario: req.usuario.id,
            items: productosPedido,
            total
        });

        res.status(201).json({
            mensaje: 'Pedido creado correctamente',
            pedido
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear el pedido',
            error: error.message
        });
    }
};

// consultar pedidos del cliente
const misPedidos = async (req, res) => {
    try {
        const pedidos = await Pedido.find({
            usuario: req.usuario.id
        }).populate('items.producto', 'nombre imagen');

        res.json(pedidos);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar tus pedidos'
        });
    }
};

// consultar todos los pedidos (administrador)
const obtenerPedidos = async (req, res) => {
    try {
        const pedidos = await Pedido.find()
            .populate('usuario', 'nombre email')
            .populate('items.producto', 'nombre imagen');

        res.json(pedidos);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los pedidos'
        });
    }
};

// actualizar estado de un pedido
const actualizarEstado = async (req, res) => {
    try {
        const { estado } = req.body;

        const estadosPermitidos = [
            'pendiente',
            'enviado',
            'entregado'
        ];

        if (!estadosPermitidos.includes(estado)) {
            return res.status(400).json({
                mensaje: 'Estado de pedido invalido'
            });
        }

        const pedido = await Pedido.findByIdAndUpdate(
            req.params.id,
            { estado },
            { new: true, runValidators: true }
        );

        if (!pedido) {
            return res.status(404).json({
                mensaje: 'Pedido no encontrado'
            });
        }

        res.json({
            mensaje: 'Estado actualizado correctamente',
            pedido
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar el pedido'
        });
    }
};

module.exports = {
    crearPedido,
    misPedidos,
    obtenerPedidos,
    actualizarEstado
};