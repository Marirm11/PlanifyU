const progresoService = require("../services/progresoService");

class ProgresoController {
  async createRegistro(req, res) {
    try {
      const registro = await progresoService.createRegistro(req.body);
      res.status(201).json(registro);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getProgreso(req, res) {
    try {
      const progreso = await progresoService.getProgreso();
      res.json(progreso);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getProgresoPorUsuario(req, res) {
    try {
      const { usuarioId } = req.params;
      const progreso = await progresoService.getProgresoPorUsuario(usuarioId);
      res.json(progreso);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getProgresoPorTarea(req, res) {
    try {
      const { tareaId } = req.params;
      const progreso = await progresoService.getProgresoPorTarea(tareaId);
      res.json(progreso);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteRegistro(req, res) {
    try {
      await progresoService.deleteRegistro(req.params.id);
      res.json({ message: "Registro eliminado" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ProgresoController();
