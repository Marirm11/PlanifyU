const express = require("express");
const router = express.Router();
const progresoController = require("../controllers/progresoController");

// Crear un nuevo registro de progreso 
router.post("/", progresoController.createRegistro);

// Obtener todos los registros de progreso existentes
router.get("/", progresoController.getProgreso);

// Obtener progreso filtrado por usuario
router.get("/usuario/:usuarioId", progresoController.getProgresoPorUsuario);

// Obtener progreso filtrado por tarea
router.get("/tarea/:tareaId", progresoController.getProgresoPorTarea);

// Eliminar un registro de progreso por su ID
router.delete("/:id", progresoController.deleteRegistro);

module.exports = router; 