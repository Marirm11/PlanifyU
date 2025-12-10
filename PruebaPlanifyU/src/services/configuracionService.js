const Configuracion = require('../models/Configuracion');

class ConfiguracionService {

  // Busca la configuración del usuario;
  async getOrCreateByUsuario(usuarioId) {
    let config = await Configuracion
      .findOne({ usuarioId })
      .populate('usuarioId', 'nombre correo rol');

    // Si no hay configuración, se crea y luego se vuelve a popular
    if (!config) {
      config = await Configuracion.create({ usuarioId });
      config = await config.populate('usuarioId', 'nombre correo rol');
    }

    return config;
  }

  // Actualiza las propiedades de tema de la configuración del usuario
  async updateByUsuario(usuarioId, data) {
    const updateData = {};

    if (data.tema) updateData.tema = data.tema;
    if (data.idioma) updateData.idioma = data.idioma;

    const config = await Configuracion
      .findOneAndUpdate(
        { usuarioId }, 
        updateData,
        { new: true, upsert: true }
      )
      .populate('usuarioId', 'nombre correo rol');

    return config;
  }
}

module.exports = new ConfiguracionService();