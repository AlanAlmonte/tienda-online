const express = require('express');
const router = express.Router();

const {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController');

const {
    verificarToken,
    verificarAdmin
} = require('../middlewares/auth');

// consultar productos
router.get('/', obtenerProductos);

// consultar un producto
router.get('/:id', obtenerProducto);

// operaciones exclusivas del administrador
router.post('/', verificarToken, verificarAdmin, crearProducto);
router.put('/:id', verificarToken, verificarAdmin, actualizarProducto);
router.delete('/:id', verificarToken, verificarAdmin, eliminarProducto);

module.exports = router;