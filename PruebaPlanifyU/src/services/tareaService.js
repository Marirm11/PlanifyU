const Tarea = require('../models/Tarea');
const Grupo = require('../models/Grupo');
const Progreso = require("../models/Progreso");

class TareaService {

  // Crear tarea individual
  async createTarea(data) {
    if (!data.usuarioId) {
      throw new Error("El usuarioId es obligatorio para una tarea individual.");
    }

    const tarea = await Tarea.create({
      titulo: data.titulo,
      descripcion: data.descripcion || "",
      fechaEntrega: new Date(data.fechaEntrega),
      prioridad: data.prioridad || "media",
      estado: "pendiente",
      usuarioId: data.usuarioId,
      grupoId: null
    });

    return tarea;
  }

  // Crear tareas grupales
  async createTareasGrupo(grupoId, data) {
    const grupo = await Grupo.findById(grupoId);
    if (!grupo) throw new Error("Grupo no encontrado");

    const tareasCreadas = [];

    for (const estudianteId of grupo.estudiantes) {
      const tarea = await Tarea.create({
        titulo: data.titulo,
        descripcion: data.descripcion || "",
        fechaEntrega: new Date(data.fechaEntrega),
        prioridad: data.prioridad || "media",
        estado: "pendiente",
        usuarioId: estudianteId,
        grupoId: grupoId
      });

      tareasCreadas.push(tarea);
    }

    return tareasCreadas;
  }

  async getTareasPorUsuario(usuarioId) {
    return await Tarea.find({ usuarioId }).populate("usuarioId", "nombre correo");
  }

  async getTarea(id) {
    return await Tarea.findById(id)
      .populate("usuarioId", "nombre correo")
      .populate("grupoId", "nombreGrupo");
  }

  async getTareas() {
    return await Tarea.find()
      .populate("usuarioId", "nombre correo")
      .populate("grupoId", "nombreGrupo");
  }


async updateTarea(id, data) {
  const tarea = await Tarea.findByIdAndUpdate(id, data, { new: true });

  if (data.estado === "completada") {
    await Progreso.create({
      tareaId: tarea._id,
      usuarioId: tarea.usuarioId,
      estado: "completada",
      fecha: new Date()
    });
  }

  return tarea;
}

  async deleteTarea(id) {
    return await Tarea.findByIdAndDelete(id);
  }
}

module.exports = new TareaService();
