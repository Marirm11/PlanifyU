const tareaService = require('../services/tareaService');

class TareaController {

  // Crear una tarea para 1 estudiante - POST /api/tareas
  async createTarea(req, res) {
    try {
      const tarea = await tareaService.createTarea(req.body); 
      // Crea la tarea con los datos enviados
      res.status(201).json(tarea); // Devuelve la tarea creada
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Crear tareas para un grupo completo - POST /api/tareas/grupo/:grupoId
  async createTareasGrupo(req, res) {
    try {
      const grupoId = req.params.grupoId; // ID del grupo desde la URL
      const data = {
        titulo: req.body.titulo,
        descripcion: req.body.descripcion,
        fechaEntrega: req.body.fechaEntrega,
        prioridad: req.body.prioridad
      };

      const tareas = await tareaService.createTareasGrupo(grupoId, data);
      // Genera tareas para cada integrante del grupo

      res.status(201).json(tareas); // Devuelve todas las tareas creadas
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Obtener una tarea por ID - GET /api/tareas/:id
  async getTarea(req, res) {
    try {
      const tarea = await tareaService.getTarea(req.params.id);
      if (!tarea) return res.status(404).json({ error: "Tarea no encontrada" });
      res.json(tarea);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Obtener todas las tareas - GET /api/tareas
  async getTareas(req, res) {
    try {
      const tareas = await tareaService.getTareas();
      res.json(tareas);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Obtener tareas asignadas a un usuario - GET /api/tareas/usuario/:usuarioId
  async getTareasPorUsuario(req, res) {
    try {
      const tareas = await tareaService.getTareasPorUsuario(req.params.usuarioId);
      res.json(tareas); // Devuelve solo las tareas del usuario
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Actualizar una tarea - PUT /api/tareas/:id
  async updateTarea(req, res) {
    try {
      const tarea = await tareaService.updateTarea(req.params.id, req.body);
      // Actualiza los datos de la tarea
      if (!tarea) return res.status(404).json({ error: "Tarea no encontrada" });
      res.json(tarea); // Devuelve la tarea actualizada
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Eliminar una tarea - DELETE /api/tareas/:id
  async deleteTarea(req, res) {
    try {
      const tarea = await tareaService.deleteTarea(req.params.id);
      // Busca y elimina la tarea
      if (!tarea) return res.status(404).json({ error: "Tarea no encontrada" });
      res.json({ message: "Tarea eliminada correctamente" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new TareaController();