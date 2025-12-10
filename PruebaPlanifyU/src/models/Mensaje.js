const mongoose = require("mongoose");

// Esquema de mensajes que los profesores publican para los estudiantes
const mensajeSchema = new mongoose.Schema({
  profesorId: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true },

  titulo: { type: String, required: true },

  contenido: { type: String, required: true },

  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Mensaje || mongoose.model("Mensaje", mensajeSchema);