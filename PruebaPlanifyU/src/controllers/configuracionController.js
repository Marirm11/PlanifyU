const configuracionService = require('../services/configuracionService');

class ConfiguracionController {

  // GET /api/configuraciones/usuario/:usuarioId
  async getConfiguracionPorUsuario(req, res) {
    try {
      const { usuarioId } = req.params; // Obtiene el ID del usuario desde la URL
      const config = await configuracionService.getOrCreateByUsuario(usuarioId); 
      // Busca la configuración del usuario o la crea si no existe
      res.json(config);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // PUT /api/configuraciones/usuario/:usuarioId
  async updateConfiguracionPorUsuario(req, res) {
    try {
      const { usuarioId } = req.params; // Obtiene el ID del usuario desde la URL
      const config = await configuracionService.updateByUsuario(usuarioId, req.body); 
      // Actualiza la configuración del usuario con los datos enviados
      res.json(config);
    } catch (err) {
      res.status(500).json({ error: err.message }); 
    }
  }
}

module.exports = new ConfiguracionController(); 