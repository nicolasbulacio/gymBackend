const mongoose = require("mongoose");

const claseSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true },
    descripcion: { type: String },
    profesor: { type: String, required: true },
    fecha: { type: Date, required: true },
    hora: { type: String, required: true },
    capacidad: { type: Number, required: true },
    usuariosInscriptos: [{ type: mongoose.Schema.Types.ObjectId, ref: "Usuario" }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Clase", claseSchema);
