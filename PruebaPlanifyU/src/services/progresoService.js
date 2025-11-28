const Progreso = require("../models/Progreso");

class ProgresoService {
  async createRegistro(data) {
    return await Progreso.create({
      tareaId: data.tareaId,
      usuarioId: data.usuarioId,
      estado: data.estado || "completada",
      fecha: new Date()
    });
  }

  async getProgreso() {
    return await Progreso.find()
      .populate("tareaId", "titulo fechaEntrega")
      .populate("usuarioId", "nombre correo");
  }

  async getProgresoPorUsuario(usuarioId) {
    return await Progreso.find({ usuarioId })
      .populate("tareaId", "titulo fechaEntrega")
      .populate("usuarioId", "nombre correo");
  }

  async getProgresoPorTarea(tareaId) {
    return await Progreso.find({ tareaId })
      .populate("tareaId", "titulo fechaEntrega")
      .populate("usuarioId", "nombre correo");
  }

  async deleteRegistro(id) {
    return await Progreso.findByIdAndDelete(id);
  }
}

module.exports = new ProgresoService();
