const express = require('express');
const router = express.Router();
const grupoController = require('../controllers/grupoController');

// Obtener todos los grupos
router.get("/", async (req, res) => {
  try {
    const grupos = await grupoService.getGrupos();
    res.json(grupos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener un grupo por ID
router.get("/:id", async (req, res) => {
  try {
    const grupo = await grupoService.getGrupo(req.params.id);
    res.json(grupo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.post('/', grupoController.createGrupo);
router.put('/:id', grupoController.updateGrupo);
router.delete('/:id', grupoController.deleteGrupo);

module.exports = router;
