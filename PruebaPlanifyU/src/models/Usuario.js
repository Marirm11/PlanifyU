const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  nombre: String,
  correo: String,
  contraseña: String,
  rol: String
}, { collection: 'usuarios' });

module.exports = mongoose.model('Usuario', usuarioSchema);
