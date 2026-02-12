const express = require("express");
const router = express.Router();
const verificarToken = require("../middlewares/verificarToken");
const verificarAdmin = require("../middlewares/verificarAdmin");
const { elevarAAdmin, listarUsuarios } = require("../controladores/usuarioControlador");

router.post("/elevar-admin", verificarToken, elevarAAdmin);
router.get("/", verificarToken, verificarAdmin, listarUsuarios);

module.exports = router;
