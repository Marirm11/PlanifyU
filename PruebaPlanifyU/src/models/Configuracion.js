const mongoose = require('mongoose');

const configuracionSchema = new mongoose.Schema(
  {
    usuarioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: true,
      unique: true // 1 configuración por usuario
    },
    tema: {
      type: String,
      enum: ['claro', 'oscuro'],
      default: 'claro'
    },
    idioma: {
      type: String,
      enum: ['es', 'en'],
      default: 'es'
    }
  },
  {
    collection: 'configuraciones',
    timestamps: true
  }
);

module.exports = mongoose.model('Configuracion', configuracionSchema);
