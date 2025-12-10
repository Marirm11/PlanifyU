const express = require("express");
const router = express.Router();
const mensajeController = require("../controllers/mensajeController");

// Crear un mensaje nuevo 
router.post("/", mensajeController.crearMensaje);

// Listar mensajes publicados por un profesor específico
router.get("/profesor/:profesorId", mensajeController.listarProfesor);

// Listar mensajes visibles para los estudiantes
router.get("/estudiante", mensajeController.listarEstudiante);

module.exports = router;