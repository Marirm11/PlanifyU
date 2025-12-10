const Evento = require('../models/Evento');

class EventoService {

  // Crea un nuevo evento con datos recibidos desde el frontend
  async createEvento(data) {
    return await Evento.create({
      titulo: data.titulo,
      fecha: data.fecha,
      ubicacion: data.ubicacion || "",
      descripcion: data.descripcion || ""
    });
  }

  // Obtiene todos los eventos en orden cronológico
  async getEventos() {
    return await Evento.find().sort({ fecha: 1 });
  }

  // Busca un evento específico por su ID
  async getEvento(id) {
    return await Evento.findById(id);
  }

  // Actualiza un evento ya existente
  async updateEvento(id, data) {
    return await Evento.findByIdAndUpdate(
      id,
      {
        $set: {
          titulo: data.titulo,
          fecha: data.fecha,
          ubicacion: data.ubicacion,
          descripcion: data.descripcion
        }
      },
      { new: true }
    );
  }

  // Elimina un evento por ID
  async deleteEvento(id) {
    return await Evento.findByIdAndDelete(id);
  }
}

module.exports = new EventoService();
