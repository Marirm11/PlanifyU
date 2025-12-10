const mongoose = require('mongoose');

// Esquema cn la estructura de un evento dentro del sistema
const eventoSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: true
    },

    fecha: {
      type: Date,
      required: true
    },

    ubicacion: {
      type: String,
      default: ""
    },

    descripcion: {
      type: String,
      default: ""
    }
  },

  { collection: 'eventos' } // Coleccion 
);

module.exports = mongoose.model('Evento', eventoSchema);
