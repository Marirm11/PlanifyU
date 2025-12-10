const express = require("express");
const router = express.Router();
const recordatorioController = require("../controllers/recordatorioController");

// Obtener todos los recordatorios de un usuario específico
router.get("/usuario/:usuarioId", recordatorioController.getRecordatoriosPorUsuario);

// Obtener un recordatorio individual por su ID
router.get("/:id", recordatorioController.getRecordatorio);

// Crear un nuevo recordatorio
router.post("/", recordatorioController.createRecordatorio);

// Actualizar un recordatorio existente
router.put("/:id", recordatorioController.updateRecordatorio);

// Eliminar un recordatorio por ID
router.delete("/:id", recordatorioController.deleteRecordatorio);

module.exports = router; 