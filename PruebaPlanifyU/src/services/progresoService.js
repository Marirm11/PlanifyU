const Progreso = require("../models/Progreso");

class ProgresoService {

  // Crea un registro de progreso para una tarea de un usuario
  async createRegistro(data) {
    return await Progreso.create({
      tareaId: data.tareaId,
      usuarioId: data.usuarioId,
      estado: data.estado || "completada", 
      fecha: new Date() 
    });
  }

  // Obtiene todos los registros de progreso 
  async getProgreso() {
    return await Progreso.find()
      .populate("tareaId", "titulo fechaEntrega")
      .populate("usuarioId", "nombre correo");
  }

  // Progreso de un único usuario
  async getProgresoPorUsuario(usuarioId) {
    return await Progreso.find({ usuarioId })
      .populate("tareaId", "titulo fechaEntrega")
      .populate("usuarioId", "nombre correo");
  }

  // Progreso asociado a una tarea específica
  async getProgresoPorTarea(tareaId) {
    return await Progreso.find({ tareaId })
      .populate("tareaId", "titulo fechaEntrega")
      .populate("usuarioId", "nombre correo");
  }

  // Elimina un registro de progreso por ID
  async deleteRegistro(id) {
    return await Progreso.findByIdAndDelete(id);
  }
}

module.exports = new ProgresoService();
