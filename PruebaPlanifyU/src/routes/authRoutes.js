const express = require("express");
const router = express.Router();
const Usuario = require("../models/Usuario");

// LOGIN
router.post("/login", async (req, res) => {
    // Se reciben las credenciales del cuerpo de la petición
    const { correo, contraseña } = req.body;

    // Busca usuario que coincida con correo y contraseña
    const user = await Usuario.findOne({ correo, contraseña });

    if (!user) {
        return res.status(401).json({ error: "Credenciales inválidas" });
    }

    // Si existe, se devuelve la información básica del usuario logueado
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
    // Obtiene únicamente usuarios con rol estudiante
    const estudiantes = await Usuario.find({ rol: "estudiante" });
    res.json(estudiantes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
