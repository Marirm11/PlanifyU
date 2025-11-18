const tareaService = require('../services/tareaService');

class TareaController {
  async createTarea(req, res) {
    try {
      const tarea = await tareaService.createTarea(req.body);
      res.status(201).json(tarea);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getTarea(req, res) {
    try {
      const tarea = await tareaService.getTarea(req.params.id);
      if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
      res.json(tarea);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getTareas(req, res) {
    try {
      const tareas = await tareaService.getTareas();
      res.json(tareas);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async updateTarea(req, res) {
    try {
      const tarea = await tareaService.updateTarea(req.params.id, req.body);
      if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
      res.json(tarea);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async deleteTarea(req, res) {
    try {
      const tarea = await tareaService.deleteTarea(req.params.id);
      if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
      res.json({ message: 'Tarea eliminada correctamente' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new TareaController();
