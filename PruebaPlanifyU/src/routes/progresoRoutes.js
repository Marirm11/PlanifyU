const express = require("express");
const router = express.Router();
const progresoController = require("../controllers/progresoController");

router.post("/", progresoController.createRegistro);
router.get("/", progresoController.getProgreso);
router.get("/usuario/:usuarioId", progresoController.getProgresoPorUsuario);
router.get("/tarea/:tareaId", progresoController.getProgresoPorTarea);
router.delete("/:id", progresoController.deleteRegistro);

module.exports = router;
