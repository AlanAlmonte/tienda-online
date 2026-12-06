const express = require('express');
const router = express.Router();

const {
    crearPedido,
    misPedidos,
    obtenerPedidos,
    actualizarEstado
} = require('../controllers/pedidoController');

const {
    verificarToken,
    verificarAdmin
} = require('../middlewares/auth');

// todas las rutas requieren iniciar sesion
router.use(verificarToken);

// crear un pedido
router.post('/', crearPedido);

// consultar pedidos propios
router.get('/mis-pedidos', misPedidos);

// consultar todos los pedidos (administrador)
router.get('/', verificarAdmin, obtenerPedidos);

// actualizar estado de un pedido (administrador)
router.put('/:id/estado', verificarAdmin, actualizarEstado);

module.exports = router;