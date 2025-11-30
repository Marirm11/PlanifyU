const Evento = require('../models/Evento');

class EventoService {
  async createEvento(data) {
    return await Evento.create({
      titulo: data.titulo,
      fecha: data.fecha,          // mongoose castea el string de <input type="date">
      ubicacion: data.ubicacion || "",
      descripcion: data.descripcion || ""
    });
  }

  async getEventos() {
    // ordenados por fecha
    return await Evento.find().sort({ fecha: 1 });
  }

  async getEvento(id) {
    return await Evento.findById(id);
  }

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

  async deleteEvento(id) {
    return await Evento.findByIdAndDelete(id);
  }
}

module.exports = new EventoService();
