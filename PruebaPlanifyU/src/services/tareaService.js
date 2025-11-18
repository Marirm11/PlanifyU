const Tarea = require('../models/Tarea');

class TareaService {
  async createTarea(data) {
    return await Tarea.create(data);
  }

  async getTareas() {
    return await Tarea.find().populate('usuarioId', 'nombre correo');
  }

  async getTarea(id) {
    return await Tarea.findById(id).populate('usuarioId', 'nombre correo');
  }

  async updateTarea(id, data) {
    return await Tarea.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteTarea(id) {
    return await Tarea.findByIdAndDelete(id);
  }
}

module.exports = new TareaService();
