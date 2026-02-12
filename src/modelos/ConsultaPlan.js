const mongoose = require("mongoose");

const consultaPlanSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    apellido: { type: String, required: true },
    email: { type: String, required: true },
    telefono: { type: String },
    planConsultado: { type: String, enum: ["musculacion", "clases", "full"], required: true },
    mensaje: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ConsultaPlan", consultaPlanSchema);
