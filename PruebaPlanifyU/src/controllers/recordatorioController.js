const recordatorioService = require('../services/recordatorioService');

class RecordatorioController {

  // Crear un recordatorio - POST /api/recordatorios
  async createRecordatorio(req, res) {
    try {
      const recordatorio = await recordatorioService.createRecordatorio(req.body);
      // Crea un nuevo recordatorio con los datos recibidos
      res.status(201).json(recordatorio); // Devuelve el registro creado
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Obtener recordatorios de un usuario - GET /api/recordatorios/usuario/:usuarioId
  async getRecordatoriosPorUsuario(req, res) {
    try {
      const usuarioId = req.params.usuarioId; // ID de usuario recibido desde la URL
      const recordatorios = await recordatorioService.getRecordatoriosPorUsuario(usuarioId);
      // Obtiene todos los recordatorios pertenecientes a ese usuario
      res.json(recordatorios); // Devuelve la lista
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Obtener un recordatorio por ID - GET /api/recordatorios/:id
  async getRecordatorio(req, res) {
    try {
      const recordatorio = await recordatorioService.getRecordatorio(req.params.id);
      // Busca el recordatorio usando el ID
      if (!recordatorio) {
        return res.status(404).json({ error: "Recordatorio no encontrado" });
      }
      res.json(recordatorio); // Devuelve el encontrado
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Actualizar un recordatorio - PUT /api/recordatorios/:id
  async updateRecordatorio(req, res) {
    try {
      const recordatorio = await recordatorioService.updateRecordatorio(req.params.id, req.body);
      // Actualiza usando el ID y los datos enviados
      if (!recordatorio) {
        return res.status(404).json({ error: "Recordatorio no encontrado" });
      }
      res.json(recordatorio); // Devuelve el actualizado
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Eliminar un recordatorio - DELETE /api/recordatorios/:id
  async deleteRecordatorio(req, res) {
    try {
      const recordatorio = await recordatorioService.deleteRecordatorio(req.params.id);
      // Busca y elimina el recordatorio
      if (!recordatorio) {
        return res.status(404).json({ error: "Recordatorio no encontrado" });
      }
      res.json({ message: "Recordatorio eliminado correctamente" }); // Confirmación
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new RecordatorioController();