const mongoose = require('mongoose');

// Esquema de los grupos que agrupan estudiantes dentro del sistema
const grupoSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true
    },

    descripcion: {
      type: String,
      default: ""
    },

    estudiantes: [
      {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Usuario",
        required: false 
      }
    ]
  },

  { collection: "grupos" } // coleccion 
);

module.exports = mongoose.model("Grupo", grupoSchema);