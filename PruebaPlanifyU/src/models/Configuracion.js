const mongoose = require('mongoose');

// Esquema de configuración personalizada por usuario
const configuracionSchema = new mongoose.Schema(
  {
    usuarioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: true,
      unique: true 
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
    collection: 'configuraciones', // coleccion
    timestamps: true
  }
);

module.exports = mongoose.model('Configuracion', configuracionSchema);