const express = require("express");
const router = express.Router();
const Usuario = require("../models/Usuario");

// LOGIN
router.post("/login", async (req, res) => {
    const { correo, contraseña } = req.body;

    const user = await Usuario.findOne({ correo, contraseña });

    if (!user) {
        return res.status(401).json({ error: "Credenciales inválidas" });
    }

    res.json({
        id: user._id,
        nombre: user.nombre,
        correo: user.correo,
        rol: user.rol
    });
});

// LISTA DE ESTUDIANTES
router.get("/estudiantes", async (req, res) => {
  try {
    const estudiantes = await Usuario.find({ rol: "estudiante" });
    res.json(estudiantes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
