const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Progreso = require("./models/Progreso");

async function test() {
  try {
    // Conectar a MongoDB
    await connectDB();

    // Crear registro de prueba en progreso
    const nuevo = await Progreso.create({
      tareaId: "691e641caf8c38b9df440e16",
      usuarioId: "691e641caf8c38b9df440e15",
      estado: "completada"
    });

    console.log("REGISTRO GUARDADO EN PROGRESO:");
    console.log(nuevo);

    // Cerrar conexión
    await mongoose.disconnect();
    process.exit();

  } catch (err) {
    console.error("ERROR:", err);
    process.exit(1);
  }
}

test();
