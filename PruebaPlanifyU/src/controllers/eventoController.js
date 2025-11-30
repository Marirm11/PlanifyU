const eventoService = require('../services/eventoService');

class EventoController {
  async createEvento(req, res) {
    try {
      const evento = await eventoService.createEvento(req.body);
      res.status(201).json(evento);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getEventos(req, res) {
    try {
      const eventos = await eventoService.getEventos();
      res.json(eventos);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getEvento(req, res) {
    try {
      const evento = await eventoService.getEvento(req.params.id);
      if (!evento) return res.status(404).json({ error: 'Evento no encontrado' });
      res.json(evento);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async updateEvento(req, res) {
    try {
      const evento = await eventoService.updateEvento(req.params.id, req.body);
      if (!evento) return res.status(404).json({ error: 'Evento no encontrado' });
      res.json(evento);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async deleteEvento(req, res) {
    try {
      const evento = await eventoService.deleteEvento(req.params.id);
      if (!evento) return res.status(404).json({ error: 'Evento no encontrado' });
      res.json({ message: 'Evento eliminado correctamente' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new EventoController();
