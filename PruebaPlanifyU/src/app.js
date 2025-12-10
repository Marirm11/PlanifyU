console.log('Archivo ejecutado desde:', __filename); // Ubi del archivo

// Dependencias principales del servidor
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db'); // Conexión a la base de datos 

// Importación de rutas de la API
const usuarioRoutes = require('./routes/usuarioRoutes');
const tareaRoutes = require('./routes/tareaRoutes');
const progresoRoutes = require('./routes/progresoRoutes');
const grupoRoutes = require('./routes/grupoRoutes');
const eventoRoutes = require('./routes/eventoRoutes');
const configuracionRoutes = require('./routes/configuracionRoutes');
const recordatorioRoutes = require('./routes/recordatorioRoutes'); 
const mensajeRoutes = require("./routes/mensajeRoutes");

console.log('Rutas cargadas: /api/usuarios, /api/tareas, /api/progreso');

const app = express(); // Inicializa Express
app.use(cors()); // Frontend
app.use(bodyParser.json()); // Peticiones JSON

const path = require('path');

// Servir la carpeta public (frontend)
app.use(express.static(path.join(__dirname, '../public')));

// Ruta base para abrir la página principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Rutas de autenticación
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// Conectar a la base de datos
connectDB();

// Registrar las rutas de la API
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/tareas', tareaRoutes);
app.use('/api/progreso', progresoRoutes);
app.use('/api/grupos', grupoRoutes);
app.use('/api/eventos', eventoRoutes); 
app.use('/api/configuraciones', configuracionRoutes);
app.use('/api/recordatorios', recordatorioRoutes);
app.use("/api/mensajes", mensajeRoutes);

const PORT = process.env.PORT || 5000; // Puerto del servidor

// Levantar el servidor
app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
