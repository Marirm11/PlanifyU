const mongoose = require('mongoose');

// Esquema de usuario para el sistema (estudiante, profesor o admin)
const usuarioSchema = new mongoose.Schema({
  nombre: String,

  correo: String,

  contraseña: String,

  rol: String

}, { 
  collection: 'usuarios' // coleccion
});

module.exports = mongoose.model('Usuario', usuarioSchema);