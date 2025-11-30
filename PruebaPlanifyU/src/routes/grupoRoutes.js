const express = require('express');
const router = express.Router();
const grupoController = require('../controllers/grupoController');

// Obtener todos los grupos
router.get("/", grupoController.getGrupos);

// Obtener un grupo por ID
router.get("/:id", grupoController.getGrupo);

// Crear grupo
router.post("/", grupoController.createGrupo);

// Actualizar grupo
router.put("/:id", grupoController.updateGrupo);

// Eliminar grupo
router.delete("/:id", grupoController.deleteGrupo);

module.exports = router;
