const Usuario = require("../modelos/Usuario");

const elevarAAdmin = async (req, res) => {
  try {
    const { usuarioId } = req.body;

    const SUPERADMIN_EMAIL = "superadmin@gymnasio.com";
    if (req.usuario.email !== SUPERADMIN_EMAIL) {
      return res.status(403).json({ mensaje: "Solo el superadmin puede elevar a admin" });
    }

    const usuario = await Usuario.findById(usuarioId);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado" });

    usuario.rol = "admin";
    await usuario.save();

    res.json({ mensaje: "Usuario elevado a admin correctamente", usuario });
  } catch (error) {
    res.status(400).json({ mensaje: "Error al elevar usuario a admin" });
  }
};

const listarUsuarios = async (req, res) => {
  const { pagina = 1, limite = 15 } = req.query;
  const usuarios = await Usuario.find()
    .skip((pagina - 1) * limite)
    .limit(parseInt(limite));
  const total = await Usuario.countDocuments();
  res.json({ total, pagina: parseInt(pagina), limite: parseInt(limite), usuarios });
};

module.exports = { elevarAAdmin, listarUsuarios };
