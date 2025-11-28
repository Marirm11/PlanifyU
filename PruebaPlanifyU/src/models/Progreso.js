const mongoose = require("mongoose");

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
    collection: "progreso"
  }
);

module.exports = mongoose.model("Progreso", progresoSchema);
