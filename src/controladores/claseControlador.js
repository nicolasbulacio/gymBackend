const Clase = require("../modelos/Clase");
const Usuario = require("../modelos/Usuario");

const crearClase = async (req, res) => {
  try {
    const nuevaClase = new Clase(req.body);
    await nuevaClase.save();
    res.status(201).json(nuevaClase);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al crear clase" });
  }
};

const listarClases = async (req, res) => {
  const clases = await Clase.find().populate("usuariosInscriptos", "nombre apellido email");
  res.json(clases);
};

const actualizarClase = async (req, res) => {
  try {
    const clase = await Clase.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(clase);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al actualizar clase" });
  }
};

const eliminarClase = async (req, res) => {
  try {
    await Clase.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Clase eliminada correctamente" });
  } catch (error) {
    res.status(400).json({ mensaje: "Error al eliminar clase" });
  }
};

// Inscribir usuario a clase
const inscribirUsuario = async (req, res) => {
  const { claseId, usuarioId } = req.body;
  const clase = await Clase.findById(claseId);
  if (!clase) return res.status(404).json({ mensaje: "Clase no encontrada" });

  if (clase.usuariosInscriptos.includes(usuarioId)) {
    return res.status(400).json({ mensaje: "Usuario ya inscripto" });
  }

  clase.usuariosInscriptos.push(usuarioId);
  await clase.save();
  res.json({ mensaje: "Usuario inscripto correctamente", clase });
};

module.exports = { crearClase, listarClases, actualizarClase, eliminarClase, inscribirUsuario };
