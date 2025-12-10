const Recordatorio = require('../models/Recordatorio');

class RecordatorioService {

  // Crear un recordatorio para un usuario
  async createRecordatorio(data) {
    // Validaciones mínimas
    if (!data.usuarioId) {
      throw new Error("El usuarioId es obligatorio para crear un recordatorio.");
    }
    if (!data.titulo) {
      throw new Error("El título del recordatorio es obligatorio.");
    }

    // Generación del objeto a almacenar
    const recordatorio = await Recordatorio.create({
      titulo: data.titulo,
      descripcion: data.descripcion || "",
      fecha: data.fecha ? new Date(data.fecha) : new Date(),
      completado: data.completado === true,
      usuarioId: data.usuarioId
    });

    return recordatorio;
  }

  // Obtener todos los recordatorios de un usuario ordenados por fecha
  async getRecordatoriosPorUsuario(usuarioId) {
    return await Recordatorio.find({ usuarioId }).sort({ fecha: 1 });
  }

  // Obtener un recordatorio específico por su ID
  async getRecordatorio(id) {
    return await Recordatorio.findById(id);
  }

  // Actualizar un recordatorio (solo campos enviados)
  async updateRecordatorio(id, data) {
    const updateData = {};

    // Solo actualiza lo que el cliente envía
    if (data.titulo !== undefined) updateData.titulo = data.titulo;
    if (data.descripcion !== undefined) updateData.descripcion = data.descripcion;
    if (data.fecha !== undefined) updateData.fecha = new Date(data.fecha);
    if (data.completado !== undefined) updateData.completado = data.completado;

    return await Recordatorio.findByIdAndUpdate(id, updateData, { new: true });
  }

  // Eliminar recordatorio por ID
  async deleteRecordatorio(id) {
    return await Recordatorio.findByIdAndDelete(id);
  }
}

module.exports = new RecordatorioService();
