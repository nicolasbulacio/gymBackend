const jwt = require("jsonwebtoken");

const verificarToken = (req, res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization) return res.status(401).json({ mensaje: "No autorizado" });

  const token = authorization.split(" ")[1];

  try {
    const usuarioDecodificado = jwt.verify(token, process.env.jwtSecret);
    req.usuario = usuarioDecodificado;
    next();
  } catch (error) {
    res.status(401).json({ mensaje: "Token invalido" });
  }
};

module.exports = verificarToken;
