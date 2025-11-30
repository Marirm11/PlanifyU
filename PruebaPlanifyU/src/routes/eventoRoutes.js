const express = require('express');
const router = express.Router();
const eventoController = require('../controllers/eventoController');

// Listar todos los eventos
router.get('/', eventoController.getEventos);

// Obtener un evento por id
router.get('/:id', eventoController.getEvento);

// Crear evento (admin)
router.post('/', eventoController.createEvento);

// Actualizar evento
router.put('/:id', eventoController.updateEvento);

// Eliminar evento
router.delete('/:id', eventoController.deleteEvento);

module.exports = router;
