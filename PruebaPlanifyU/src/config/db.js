// src/config/db.js

const mongoose = require('mongoose'); // Importa mongoose para conectar con MongoDB
require('dotenv').config(); // Permite usar variables del archivo .env

// Conexión a la base de datos
const connectDB = async () => {
  try {
    // Conexión a MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/PruebaPlanifyU', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Conectado correctamente a MongoDB: PruebaPlanifyU');
  } catch (err) {
    
    console.error('Error al conectar con MongoDB:', err.message);
    process.exit(1); 
  }
};

// Exporta la función para usarla en el servidor
module.exports = connectDB;
