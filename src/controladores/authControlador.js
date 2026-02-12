const Usuario = require("../modelos/Usuario");
const bcrypt = require("bcrypt");
const generarToken = require("../utilidades/generarToken");

const registrarUsuario = async (req, res) => {
  try {
    const nuevoUsuario = new Usuario(req.body);
    await nuevoUsuario.save();
    res.status(201).json({ mensaje: "Usuario registrado correctamente" });
  } catch (error) {
    res.status(400).json({ mensaje: "Error al registrar usuario" });
  }
};

const loginUsuario = async (req, res) => {
  const { email, contrasena } = req.body;
  const usuarioEncontrado = await Usuario.findOne({ email });
  if (!usuarioEncontrado) return res.status(404).json({ mensaje: "Usuario no encontrado" });

  const contrasenaValida = await bcrypt.compare(contrasena, usuarioEncontrado.contrasena);
  if (!contrasenaValida) return res.status(401).json({ mensaje: "Credenciales incorrectas" });

  const token = generarToken(usuarioEncontrado._id, usuarioEncontrado.rol, usuarioEncontrado.email);

  res.json({ token, usuario: { id: usuarioEncontrado._id, nombre: usuarioEncontrado.nombre, rol: usuarioEncontrado.rol, email: usuarioEncontrado.email } });
};

module.exports = { registrarUsuario, loginUsuario };
