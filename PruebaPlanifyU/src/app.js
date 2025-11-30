console.log('Archivo ejecutado desde:', __filename);


const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');

// Importar rutas
const usuarioRoutes = require('./routes/usuarioRoutes');
const tareaRoutes = require('./routes/tareaRoutes');
const progresoRoutes = require('./routes/progresoRoutes');
const grupoRoutes = require('./routes/grupoRoutes');
const eventoRoutes = require('./routes/eventoRoutes');
const configuracionRoutes = require('./routes/configuracionRoutes');


console.log('Rutas cargadas: /api/usuarios, /api/tareas, /api/progreso');


const app = express();
app.use(cors());
app.use(bodyParser.json());

const path = require('path');

// Servir archivos de /public
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Registrar ña ruta en auth
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// Conexión a MongoDB
connectDB();

// Aquí se montan las rutas
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/tareas', tareaRoutes);
app.use('/api/progreso', progresoRoutes);
app.use('/api/grupos', grupoRoutes);
app.use('/api/eventos', eventoRoutes); 
app.use('/api/configuraciones', configuracionRoutes);


const PORT = process.env.PORT || 5000;

app.get('/test', (req, res) => {
  console.log('Llegó una petición GET a /test');
  res.send('Servidor y rutas funcionando correctamente');
});


app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
