const jwt = require('jsonwebtoken');

// verificar que el usuario tenga un token valido
const verificarToken = (req, res, next) => {
    const autorizacion = req.headers.authorization;

    if (!autorizacion || !autorizacion.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Token no proporcionado'
        });
    }

    const token = autorizacion.split(' ')[1];

    try {
        const datos = jwt.verify(token, process.env.JWT_SECRET);

        req.usuario = datos;

        next();
    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token invalido o expirado'
        });
    }
};

// verificar que el usuario sea administrador
const verificarAdmin = (req, res, next) => {
    if (req.usuario.rol !== 'admin') {
        return res.status(403).json({
            mensaje: 'Acceso denegado: se requieren permisos de administrador'
        });
    }

    next();
};

module.exports = {
    verificarToken,
    verificarAdmin
};