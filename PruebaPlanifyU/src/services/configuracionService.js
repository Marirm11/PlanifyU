const Configuracion = require('../models/Configuracion');

class ConfiguracionService {
  // Devuelve la config de un usuario; si no existe, la crea con valores por defecto
  async getOrCreateByUsuario(usuarioId) {
    let config = await Configuracion
      .findOne({ usuarioId })
      .populate('usuarioId', 'nombre correo rol');

    if (!config) {
      config = await Configuracion.create({ usuarioId });
      config = await config.populate('usuarioId', 'nombre correo rol');
    }

    return config;
  }

  // Actualizar tema e idioma de un usuario
  async updateByUsuario(usuarioId, data) {
    const updateData = {};

    if (data.tema) updateData.tema = data.tema;
    if (data.idioma) updateData.idioma = data.idioma;

    const config = await Configuracion
      .findOneAndUpdate(
        { usuarioId },
        updateData,
        { new: true, upsert: true } // si no existe, la crea
      )
      .populate('usuarioId', 'nombre correo rol');

    return config;
  }
}

module.exports = new ConfiguracionService();
