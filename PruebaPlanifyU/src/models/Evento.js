const mongoose = require('mongoose');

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
  { collection: 'eventos' } // mismo nombre que en Compass
);

module.exports = mongoose.model('Evento', eventoSchema);
