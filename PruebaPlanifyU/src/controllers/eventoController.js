const eventoService = require('../services/eventoService');

class EventoController {

  // Crear un nuevo evento  - POST /api/eventos
  async createEvento(req, res) {
    try {
      const evento = await eventoService.createEvento(req.body); 
      // Crea un evento usando los datos enviados en el body
      res.status(201).json(evento); 
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Obtener todos los eventos  - GET /api/eventos
  async getEventos(req, res) {
    try {
      const eventos = await eventoService.getEventos(); // Busca todos los eventos
      res.json(eventos); // Retorna la lista
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Obtener un evento por ID  - GET /api/eventos/:id
  async getEvento(req, res) {
    try {
      const evento = await eventoService.getEvento(req.params.id);
      // Busca un evento con el ID recibido
      if (!evento) return res.status(404).json({ error: 'Evento no encontrado' });
      res.json(evento); // Devuelve el evento encontrado
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Actualizar evento por ID  - PUT /api/eventos/:id
  async updateEvento(req, res) {
    try {
      const evento = await eventoService.updateEvento(req.params.id, req.body);
      // Actualiza usando datos del body
      if (!evento) return res.status(404).json({ error: 'Evento no encontrado' });
      res.json(evento); // Retorna los datos ya actualizados
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Eliminar evento por ID  - DELETE /api/eventos/:id
  async deleteEvento(req, res) {
    try {
      const evento = await eventoService.deleteEvento(req.params.id);
      // Busca y elimina el evento
      if (!evento) return res.status(404).json({ error: 'Evento no encontrado' });
      res.json({ message: 'Evento eliminado correctamente' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new EventoController();