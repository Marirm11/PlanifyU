const express = require("express");
const router = express.Router();
const tareaController = require("../controllers/tareaController");

// Tareas generales
router.get("/", tareaController.getTareas);
router.get("/:id", tareaController.getTarea);

// Tareas por usuario
router.get("/usuario/:usuarioId", tareaController.getTareasPorUsuario);

// Crear tarea individual
router.post("/", tareaController.createTarea);

// Crear tareas para grupo
router.post("/grupo/:grupoId", tareaController.createTareasGrupo);

// Actualizar
router.put("/:id", tareaController.updateTarea);

// Eliminar
router.delete("/:id", tareaController.deleteTarea);

module.exports = router;
