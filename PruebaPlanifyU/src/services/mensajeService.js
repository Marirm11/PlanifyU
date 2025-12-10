const Mensaje = require("../models/Mensaje");

class MensajeService {

  // Crea un nuevo mensaje enviado por un profesor
  async crearMensaje(data) {
    // Validación básica antes de guardar
    if (!data.profesorId || !data.titulo || !data.contenido) {
      throw new Error("Datos incompletos para crear el mensaje");
    }

    // Se guarda el mensaje en la base
    return await Mensaje.create({
      profesorId: data.profesorId,
      titulo: data.titulo,
      contenido: data.contenido,
      fecha: new Date()
    });
  }

  // Lista mensajes creados por un profesor específico
  async listarMensajesPorProfesor(profesorId) {
    return await Mensaje.find({ profesorId }).sort({ fecha: -1 });
  }

  // Lista todos los mensajes que puede ver el estudiante
  async listarMensajesParaEstudiante() {
    return await Mensaje.find().sort({ fecha: -1 });
  }
}

module.exports = new MensajeService();
