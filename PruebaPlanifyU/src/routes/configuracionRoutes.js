const express = require('express');
const router = express.Router();
const configuracionController = require('../controllers/configuracionController');

// Obtener la configuración de un usuario 
router.get('/usuario/:usuarioId', configuracionController.getConfiguracionPorUsuario);

// Actualizar la configuracin de un usuario
router.put('/usuario/:usuarioId', configuracionController.updateConfiguracionPorUsuario);

module.exports = router; 
