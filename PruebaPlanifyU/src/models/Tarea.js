const mongoose = require('mongoose');

const tareaSchema = new mongoose.Schema({
  titulo: String,
  descripcion: String,
  fechaEntrega: Date,
  estado: String,
  prioridad: String,
  usuarioId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  }
}, { collection: 'tareas' });

module.exports = mongoose.model('Tarea', tareaSchema);
