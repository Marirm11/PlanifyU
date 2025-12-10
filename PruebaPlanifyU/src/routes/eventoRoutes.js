const express = require('express');
const router = express.Router();
const eventoController = require('../controllers/eventoController');

// Obtener la lista completa de eventos
router.get('/', eventoController.getEventos);

// Obtener un solo evento por su ID
router.get('/:id', eventoController.getEvento);

// Crear nuevo evento
router.post('/', eventoController.createEvento);

// Actualizar un evento existente según su ID
router.put('/:id', eventoController.updateEvento);

// Eliminar un evento según su ID
router.delete('/:id', eventoController.deleteEvento);

module.exports = router;