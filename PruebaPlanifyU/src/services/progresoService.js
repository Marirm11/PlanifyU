const Progreso = require('../models/Progreso');

class ProgresoService {
  async createProgreso(data) {
    return await Progreso.create(data);
  }

  async getProgresos() {
    return await Progreso.find().populate('usuarioId', 'nombre correo');
  }

  async getProgreso(id) {
    return await Progreso.findById(id).populate('usuarioId', 'nombre correo');
  }

  async getProgresoPorUsuario(usuarioId) {
    return await Progreso.findOne({ usuarioId }).populate('usuarioId', 'nombre correo');
  }

  async updateProgreso(id, data) {
    return await Progreso.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteProgreso(id) {
    return await Progreso.findByIdAndDelete(id);
  }
}

module.exports = new ProgresoService();
