const Usuario = require('../models/Usuario');

class UsuarioService {

  // Crear un nuevo usuario con los datos recibidos
  async createUsuario(data) {
    return await Usuario.create(data);
  }

  // Listar todos los usuarios registrados
  async getUsuarios() {
    return await Usuario.find();
  }

  // Buscar un usuario por su ID
  async getUsuario(id) {
    return await Usuario.findById(id);
  }

  // Actualizar datos de un usuario por ID
  async updateUsuario(id, data) {
    return await Usuario.findByIdAndUpdate(id, data, { new: true });
  }

  // Eliminar usuario por ID
  async deleteUsuario(id) {
    return await Usuario.findByIdAndDelete(id);
  }
}

module.exports = new UsuarioService();
