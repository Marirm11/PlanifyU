const mensajeService = require("../services/mensajeService");

// Crear un mensaje nuevo - POST /api/mensajes
exports.crearMensaje = async (req, res) => {
  try {
    const nuevo = await mensajeService.crearMensaje(req.body);
    // Crea el mensaje con los datos enviados desde el frontend
    res.status(201).json(nuevo); // Devuelve el mensaje creado con estado 201
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar mensajes publicados por un profesor - GET /api/mensajes/profesor/:profesorId
exports.listarProfesor = async (req, res) => {
  try {
    const mensajes = await mensajeService.listarMensajesPorProfesor(req.params.profesorId);
    // Busca mensajes usando el ID del profesor
    res.json(mensajes); // Devuelve los mensajes
  } catch {
    res.status(500).json({ error: "Error al listar mensajes" }); 
  }
};

// Listar mensajes para estudiantes - GET /api/mensajes/estudiante
exports.listarEstudiante = async (req, res) => {
  try {
    const mensajes = await mensajeService.listarMensajesParaEstudiante();
    // Obtiene mensajes que deben ver los estudiantes
    res.json(mensajes);
  } catch {
    res.status(500).json({ error: "Error al listar mensajes" });
  }
};
