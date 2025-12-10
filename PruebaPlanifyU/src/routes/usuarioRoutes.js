const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

// Obtener todos los usuarios registrados
router.get('/', usuarioController.getUsuarios);

// Obtener un usuario específico por ID
router.get('/:id', usuarioController.getUsuario);

// Crear un nuevo usuario
router.post('/', usuarioController.createUsuario);

// Actualizar datos de un usuario existente
router.put('/:id', usuarioController.updateUsuario);

// Eliminar un usuario por su ID
router.delete('/:id', usuarioController.deleteUsuario);

module.exports = router; 
