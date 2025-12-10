const Tarea = require('../models/Tarea');
const Grupo = require('../models/Grupo');
const Progreso = require("../models/Progreso");

class TareaService {

  // Crear tarea individual para un estudiante
  async createTarea(data) {
    if (!data.usuarioId) {
      throw new Error("El usuarioId es obligatorio para una tarea individual.");
    }

    // Guardar la tarea con los datos enviados
    const tarea = await Tarea.create({
      titulo: data.titulo,
      descripcion: data.descripcion || "",
      fechaEntrega: new Date(data.fechaEntrega),
      prioridad: data.prioridad || "media",
      estado: data.estado || "pendiente",
      usuarioId: data.usuarioId
    });

    // Registrar el progreso inicial de esa tarea
    await Progreso.create({
      tareaId: tarea._id,
      usuarioId: tarea.usuarioId,
      estado: tarea.estado,   // normalmente "pendiente"
      fecha: new Date()
    });

    return tarea;
  }

  // Crear tareas para todos los estudiantes de un grupo
  async createTareasGrupo(grupoId, data) {
    const grupo = await Grupo.findById(grupoId);
    if (!grupo) throw new Error("Grupo no encontrado");

    const tareasCreadas = [];

    // Se crea una tarea por cada estudiante del grupo
    for (const estudianteId of grupo.estudiantes) {

      // Guardar la tarea para ese estudiante
      const tarea = await Tarea.create({
        titulo: data.titulo,
        descripcion: data.descripcion || "",
        fechaEntrega: new Date(data.fechaEntrega),
        prioridad: data.prioridad || "media",
        estado: "pendiente",
        usuarioId: estudianteId,
        grupoId: grupoId
      });

      // Registrar progreso inicial de esa tarea
      await Progreso.create({
        tareaId: tarea._id,
        usuarioId: estudianteId,
        estado: tarea.estado,
        fecha: new Date()
      });

      tareasCreadas.push(tarea);
    }

    return tareasCreadas;
  }

  // Obtener todas las tareas asignadas a un usuario
  async getTareasPorUsuario(usuarioId) {
    return await Tarea.find({ usuarioId }).populate("usuarioId", "nombre correo");
  }

  // Buscar una tarea por ID con datos del usuario/grupo
  async getTarea(id) {
    return await Tarea.findById(id)
      .populate("usuarioId", "nombre correo")
      .populate("grupoId", "nombreGrupo");
  }

  // Listar todas las tareas registradas
  async getTareas() {
    return await Tarea.find()
      .populate("usuarioId", "nombre correo")
      .populate("grupoId", "nombreGrupo");
  }

  // Actualizar tarea
  async updateTarea(id, data) {
    // Se actualiza la tarea
    const tarea = await Tarea.findByIdAndUpdate(id, data, { new: true });

    if (!tarea) {
      return null;
    }

    // Si llega un nuevo estado, se sincroniza con el registro de progreso
    if (typeof data.estado === "string") {
      await Progreso.findOneAndUpdate(
        { tareaId: tarea._id, usuarioId: tarea.usuarioId },
        {
          estado: data.estado,  
          fecha: new Date()
        },
        {
          new: true,
          upsert: true 
        }
      );
    }

    return tarea;
  }

  // Eliminar una tarea por ID
  async deleteTarea(id) {
    return await Tarea.findByIdAndDelete(id);
  }
}

module.exports = new TareaService();
