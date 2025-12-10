const mongoose = require('mongoose');

// Esquema para guardar recordatorios creados por los usuarios
const recordatorioSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true
  },

  descripcion: {
    type: String,
    default: ""
  },

  fecha: {
    type: Date,
    default: Date.now
  },

  completado: {
    type: Boolean,
    default: false 
  },

  usuarioId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true
  }
}, { 
  collection: 'recordatorios',

  timestamps: true
});

module.exports = mongoose.model('Recordatorio', recordatorioSchema);