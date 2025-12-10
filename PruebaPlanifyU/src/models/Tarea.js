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

  // Referencia si la tarea es asignada a un usuario específico
  usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", default: null },

  // Referencia si la tarea es asignada a un grupo de usuarios
  grupoId: { type: mongoose.Schema.Types.ObjectId, ref: "Grupo", default: null }

}, { 
  collection: 'tareas' // colección
});

module.exports = mongoose.model('Tarea', tareaSchema);