const express = require("express");
const router = express.Router();
const verificarToken = require("../middlewares/verificarToken");
const verificarAdmin = require("../middlewares/verificarAdmin");
const { crearClase, listarClases, actualizarClase, eliminarClase, inscribirUsuario } = require("../controladores/claseControlador");

router.get("/", listarClases);
router.post("/", verificarToken, verificarAdmin, crearClase);
router.put("/:id", verificarToken, verificarAdmin, actualizarClase);
router.delete("/:id", verificarToken, verificarAdmin, eliminarClase);
router.post("/inscribir", verificarToken, inscribirUsuario);

module.exports = router;
