const Grupo = require('../models/Grupo');

class GrupoService {

  // Devuelve la lista de grupos con datos básicos de los estudiantes
  async getGrupos() {
    return await Grupo.find().populate('estudiantes', 'nombre correo rol');
  }

  // Devuelve un grupo específico por su ID
  async getGrupo(id) {
    return await Grupo.findById(id).populate('estudiantes', 'nombre correo rol');
  }

  // Crea un nuevo grupo con los datos recibidos
  async createGrupo(data) {
    return await Grupo.create(data);
  }

  // Actualiza un grupo existente
  async updateGrupo(id, data) {
    return await Grupo.findByIdAndUpdate(id, data, { new: true });
  }

  // Elimina un grupo por su ID
  async deleteGrupo(id) {
    return await Grupo.findByIdAndDelete(id);
  }
}

module.exports = new GrupoService();
