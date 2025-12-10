const mongoose = require("mongoose");

// Esquema que registra el estado de cada tarea para cada usuario
const progresoSchema = new mongoose.Schema(
  {
    tareaId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tarea",
      required: true
    },

    usuarioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },

    estado: {
      type: String,
      enum: ["pendiente", "completada"],
      default: "pendiente"
    },

    fecha: {
      type: Date,
      default: Date.now
    }
  },
  {
    collection: "progreso" // coleeccion
  }
);

module.exports = mongoose.model("Progreso", progresoSchema);