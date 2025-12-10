const progresoService = require("../services/progresoService");

class ProgresoController {

  // Crear un registro de progreso - POST /api/progreso
  async createRegistro(req, res) {
    try {
      const registro = await progresoService.createRegistro(req.body); 
      // Crea un registro nuevo usando la información recibida
      res.status(201).json(registro); // Devuelve el registro creado
    } catch (error) {
      res.status(500).json({ error: error.message }); // Error del servidor
    }
  }

  // Obtener todos los registros de progreso - GET /api/progreso
  async getProgreso(req, res) {
    try {
      const progreso = await progresoService.getProgreso(); 
      // Consulta todos los registros existentes
      res.json(progreso);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Obtener el progreso específico de un usuario - GET /api/progreso/usuario/:usuarioId
  async getProgresoPorUsuario(req, res) {
    try {
      const { usuarioId } = req.params; // ID recibido por la URL
      const progreso = await progresoService.getProgresoPorUsuario(usuarioId);
      // Busca los registros asociados a ese usuario
      res.json(progreso);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Obtener el progreso específico sobre una tarea - GET /api/progreso/tarea/:tareaId
  async getProgresoPorTarea(req, res) {
    try {
      const { tareaId } = req.params;
      const progreso = await progresoService.getProgresoPorTarea(tareaId);
      // Obtiene registros de avances para una tarea específica
      res.json(progreso);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Eliminar un registro de progreso - DELETE /api/progreso/:id
  async deleteRegistro(req, res) {
    try {
      await progresoService.deleteRegistro(req.params.id); 
      // Elimina un registro usando su ID
      res.json({ message: "Registro eliminado" }); // Respuesta de confirmación
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ProgresoController();