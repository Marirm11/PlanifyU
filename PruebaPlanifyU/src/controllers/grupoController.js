const grupoService = require('../services/grupoService');

class GrupoController {

  // Obtener todos los grupos - GET /api/grupos
  async getGrupos(req, res) {
    try {
      const grupos = await grupoService.getGrupos(); // Consulta todos los grupos
      res.json(grupos); // Devuelve la lista de grupos
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Obtener un grupo por ID - GET /api/grupos/:id
  async getGrupo(req, res) {
    try {
      const grupo = await grupoService.getGrupo(req.params.id); // Busca por ID
      if (!grupo) return res.status(404).json({ error: 'Grupo no encontrado' });
      res.json(grupo); // Devuelve el grupo encontrado
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Crear un nuevo grupo - POST /api/grupos
  async createGrupo(req, res) {
    try {
      const nuevo = await grupoService.createGrupo(req.body); // Crea el grupo con los datos recibidos
      res.status(201).json(nuevo); // Respuesta con estado "creado"
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Actualizar un grupo por ID - PUT /api/grupos/:id
  async updateGrupo(req, res) {
    try {
      const grupo = await grupoService.updateGrupo(req.params.id, req.body); 
      // Actualiza usando el ID y la información enviada
      if (!grupo) return res.status(404).json({ error: 'Grupo no encontrado' });
      res.json(grupo); // Devuelve el grupo actualizado
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Eliminar un grupo por ID - DELETE /api/grupos/:id
  async deleteGrupo(req, res) {
    try {
      const grupo = await grupoService.deleteGrupo(req.params.id); // Busca y elimina
      if (!grupo) return res.status(404).json({ error: 'Grupo no encontrado' });
      res.json({ message: 'Grupo eliminado' }); // Mensaje de éxito
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new GrupoController();