const jwt = require("jsonwebtoken");

const generarToken = (id, rol, email) => {
  return jwt.sign({ id, rol, email }, process.env.jwtSecret, { expiresIn: "7d" });
};

module.exports = generarToken;
