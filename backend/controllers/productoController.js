const Producto = require('../models/Producto');

// obtener todos los productos
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find();

        res.json(productos);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los productos'
        });
    }
};

// obtener un producto por su id
const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.json(producto);
    } catch (error) {
        res.status(400).json({
            mensaje: 'ID de producto invalido'
        });
    }
};

// crear un producto
const crearProducto = async (req, res) => {
    try {
        const producto = await Producto.create(req.body);

        res.status(201).json({
            mensaje: 'Producto creado correctamente',
            producto
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al crear producto',
            error: error.message
        });
    }
};

// actualizar un producto
const actualizarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.json({
            mensaje: 'Producto actualizado correctamente',
            producto
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar producto',
            error: error.message
        });
    }
};

// eliminar un producto
const eliminarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id);

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.json({
            mensaje: 'Producto eliminado correctamente'
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al eliminar producto'
        });
    }
};

module.exports = {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};