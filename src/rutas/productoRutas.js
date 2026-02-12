const express = require("express");
const router = express.Router();
const verificarToken = require("../middlewares/verificarToken");
const verificarAdmin = require("../middlewares/verificarAdmin");
const { crearProducto, listarProductos, actualizarProducto, eliminarProducto } = require("../controladores/productoControlador");

router.get("/", listarProductos);
router.post("/", verificarToken, verificarAdmin, crearProducto);
router.put("/:id", verificarToken, verificarAdmin, actualizarProducto);
router.delete("/:id", verificarToken, verificarAdmin, eliminarProducto);

module.exports = router;
