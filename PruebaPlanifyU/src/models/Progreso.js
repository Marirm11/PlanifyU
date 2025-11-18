const mongoose = require('mongoose');

const progresoSchema = new mongoose.Schema({
  usuarioId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  },
  tareasCompletadas: Number,
  tareasPendientes: Number,
  porcentajeAvance: Number
}, { collection: 'progreso' });

module.exports = mongoose.model('Progreso', progresoSchema);
