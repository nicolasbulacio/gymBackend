const mongoose = require("mongoose");

const conectarBaseDatos = async () => {
  try {
    await mongoose.connect(process.env.mongoUri);
    console.log("Base de datos conectada correctamente");
  } catch (error) {
    console.error("Error al conectar la base de datos:", error.message);
    process.exit(1);
  }
};

module.exports = conectarBaseDatos;
