const mongoose = require('mongoose');

const tareaSchema = new mongoose.Schema({
  titulo: String,
  descripcion: String,
  fechaEntrega: Date,
  estado: {
    type: String,
    default: 'pendiente'
  },
  prioridad: String,

  // Tarea individual
  usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", default: null },

  // Tarea grupal
  grupoId: { type: mongoose.Schema.Types.ObjectId, ref: "Grupo", default: null }

}, { collection: 'tareas' });

module.exports = mongoose.model('Tarea', tareaSchema);
