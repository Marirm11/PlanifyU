const Tarea = require('../models/Tarea');
const Grupo = require('../models/Grupo');
const Progreso = require("../models/Progreso");

class TareaService {

  // Crear tarea individual
// Crear tarea individual
async createTarea(data) {
  if (!data.usuarioId) {
    throw new Error("El usuarioId es obligatorio para una tarea individual.");
  }

  // 1) Crear la tarea
  const tarea = await Tarea.create({
    titulo: data.titulo,
    descripcion: data.descripcion || "",
    fechaEntrega: new Date(data.fechaEntrega),
    prioridad: data.prioridad || "media",
    estado: data.estado || "pendiente",
    usuarioId: data.usuarioId
  });

  // 2) Crear el registro de progreso ligado a esa tarea y usuario
  await Progreso.create({
    tareaId: tarea._id,
    usuarioId: tarea.usuarioId,
    estado: tarea.estado, // normalmente "pendiente"
    fecha: new Date()
  });

  return tarea;
}


  // Crear tareas grupales
// Crear tareas grupales
async createTareasGrupo(grupoId, data) {
  const grupo = await Grupo.findById(grupoId);
  if (!grupo) throw new Error("Grupo no encontrado");

  const tareasCreadas = [];

  for (const estudianteId of grupo.estudiantes) {
    // 1) Crear la tarea para ese estudiante
    const tarea = await Tarea.create({
      titulo: data.titulo,
      descripcion: data.descripcion || "",
      fechaEntrega: new Date(data.fechaEntrega),
      prioridad: data.prioridad || "media",
      estado: "pendiente",
      usuarioId: estudianteId,
      grupoId: grupoId
    });

    // 2) Crear el progreso de esa tarea para ese estudiante
    await Progreso.create({
      tareaId: tarea._id,
      usuarioId: estudianteId,
      estado: tarea.estado, // "pendiente"
      fecha: new Date()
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
  // 1) Actualizar la tarea
  const tarea = await Tarea.findByIdAndUpdate(id, data, { new: true });

  if (!tarea) {
    return null; // para que el controller devuelva 404
  }

  // 2) Si viene un estado nuevo en la actualización, sincronizar con progreso
  if (typeof data.estado === "string") {
    await Progreso.findOneAndUpdate(
      { tareaId: tarea._id, usuarioId: tarea.usuarioId },
      {
        estado: data.estado,     // "pendiente" o "completada"
        fecha: new Date()
      },
      {
        new: true,
        upsert: true             // si no existía el registro, lo crea
      }
    );
  }

  return tarea;
}


  async deleteTarea(id) {
    return await Tarea.findByIdAndDelete(id);
  }
}

module.exports = new TareaService();
