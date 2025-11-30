const mongoose = require('mongoose');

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
  { collection: "grupos" }
);

module.exports = mongoose.model("Grupo", grupoSchema);
