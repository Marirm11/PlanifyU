const express = require('express');
const router = express.Router();
const configuracionController = require('../controllers/configuracionController');

// Obtener config de un usuario (y sus datos básicos)
router.get('/usuario/:usuarioId', configuracionController.getConfiguracionPorUsuario);

// Actualizar config de un usuario
router.put('/usuario/:usuarioId', configuracionController.updateConfiguracionPorUsuario);

module.exports = router;
