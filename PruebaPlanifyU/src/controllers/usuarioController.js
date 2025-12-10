const usuarioService = require('../services/usuarioService');
// Servicio donde se maneja la lógica CRUD de usuarios

class UsuarioController {

  // Crear un usuario - POST /api/usuarios
  async createUsuario(req, res) {
    try {
      const usuario = await usuarioService.createUsuario(req.body);
      // Recibe los datos del usuario y lo guarda en la BD
      res.status(201).json(usuario); // Devuelve el usuario creado
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Obtener un usuario por ID - GET /api/usuarios/:id
  async getUsuario(req, res) {
    try {
      const usuario = await usuarioService.getUsuario(req.params.id);
      // Busca un usuario usando el ID recibido
      if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
      res.json(usuario);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Listar todos los usuarios - GET /api/usuarios
  async getUsuarios(req, res) {
    try {
      const usuarios = await usuarioService.getUsuarios();
      // Obtiene la lista completa de usuarios
      res.json(usuarios);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Actualizar un usuario por ID - PUT /api/usuarios/:id
  async updateUsuario(req, res) {
    try {
      const usuario = await usuarioService.updateUsuario(req.params.id, req.body);
      // Actualiza con los nuevos datos que vienen en el body
      if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
      res.json(usuario);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Eliminar un usuario - DELETE /api/usuarios/:id
  async deleteUsuario(req, res) {
    try {
      const usuario = await usuarioService.deleteUsuario(req.params.id);
      // Busca y elimina el usuario
      if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
      res.json({ message: 'Usuario eliminado correctamente' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new UsuarioController();