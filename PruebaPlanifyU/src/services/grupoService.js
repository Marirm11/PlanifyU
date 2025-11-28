const Grupo = require('../models/Grupo');

class GrupoService {
  // Obtener todos los grupos
  async getGrupos() {
    return await Grupo.find().populate('estudiantes', 'nombre correo rol');
  }

  // Obtener un grupo por ID
  async getGrupo(id) {
    return await Grupo.findById(id).populate('estudiantes', 'nombre correo rol');
  }

  // Crear grupo
  async createGrupo(data) {
    return await Grupo.create(data);
  }

  // Actualizar grupo
  async updateGrupo(id, data) {
    return await Grupo.findByIdAndUpdate(id, data, { new: true });
  }

  // Eliminar grupo
  async deleteGrupo(id) {
    return await Grupo.findByIdAndDelete(id);
  }
}

module.exports = new GrupoService();
