const grupoService = require('../services/grupoService');

class GrupoController {
  async getGrupos(req, res) {
    try {
      const grupos = await grupoService.getGrupos();
      res.json(grupos);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getGrupo(req, res) {
    try {
      const grupo = await grupoService.getGrupo(req.params.id);
      if (!grupo) return res.status(404).json({ error: 'Grupo no encontrado' });
      res.json(grupo);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async createGrupo(req, res) {
    try {
      const nuevo = await grupoService.createGrupo(req.body);
      res.status(201).json(nuevo);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async updateGrupo(req, res) {
    try {
      const grupo = await grupoService.updateGrupo(req.params.id, req.body);
      if (!grupo) return res.status(404).json({ error: 'Grupo no encontrado' });
      res.json(grupo);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async deleteGrupo(req, res) {
    try {
      const grupo = await grupoService.deleteGrupo(req.params.id);
      if (!grupo) return res.status(404).json({ error: 'Grupo no encontrado' });
      res.json({ message: 'Grupo eliminado' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new GrupoController();
