const configuracionService = require('../services/configuracionService');

class ConfiguracionController {

  // GET /api/configuraciones/usuario/:usuarioId
  async getConfiguracionPorUsuario(req, res) {
    try {
      const { usuarioId } = req.params;
      const config = await configuracionService.getOrCreateByUsuario(usuarioId);
      res.json(config);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // PUT /api/configuraciones/usuario/:usuarioId
  async updateConfiguracionPorUsuario(req, res) {
    try {
      const { usuarioId } = req.params;
      const config = await configuracionService.updateByUsuario(usuarioId, req.body);
      res.json(config);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new ConfiguracionController();
