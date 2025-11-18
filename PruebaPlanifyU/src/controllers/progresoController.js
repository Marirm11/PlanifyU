const progresoService = require('../services/progresoService');

class ProgresoController {
  async createProgreso(req, res) {
    try {
      const progreso = await progresoService.createProgreso(req.body);
      res.status(201).json(progreso);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getProgreso(req, res) {
    try {
      const progreso = await progresoService.getProgreso(req.params.id);
      if (!progreso) return res.status(404).json({ error: 'Progreso no encontrado' });
      res.json(progreso);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getProgresos(req, res) {
    try {
      const progresos = await progresoService.getProgresos();
      res.json(progresos);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getProgresoPorUsuario(req, res) {
    try {
      const progreso = await progresoService.getProgresoPorUsuario(req.params.usuarioId);
      if (!progreso) return res.status(404).json({ error: 'No hay progreso para este usuario' });
      res.json(progreso);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async updateProgreso(req, res) {
    try {
      const progreso = await progresoService.updateProgreso(req.params.id, req.body);
      if (!progreso) return res.status(404).json({ error: 'Progreso no encontrado' });
      res.json(progreso);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async deleteProgreso(req, res) {
    try {
      const progreso = await progresoService.deleteProgreso(req.params.id);
      if (!progreso) return res.status(404).json({ error: 'Progreso no encontrado' });
      res.json({ message: 'Progreso eliminado correctamente' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new ProgresoController();
