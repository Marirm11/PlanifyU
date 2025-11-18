const express = require('express');
const router = express.Router();
const progresoController = require('../controllers/progresoController');

router.get('/', progresoController.getProgresos);
router.get('/:id', progresoController.getProgreso);
router.get('/usuario/:usuarioId', progresoController.getProgresoPorUsuario);
router.post('/', progresoController.createProgreso);
router.put('/:id', progresoController.updateProgreso);
router.delete('/:id', progresoController.deleteProgreso);

module.exports = router;
