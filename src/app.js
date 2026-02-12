const express = require("express");
const app = express();
const authRutas = require("./rutas/authRutas");
const usuarioRutas = require("./rutas/usuarioRutas");
const claseRutas = require("./rutas/claseRutas");
const productoRutas = require("./rutas/productoRutas");

app.use(express.json());

app.use("/api/auth", authRutas);
app.use("/api/usuarios", usuarioRutas);
app.use("/api/clases", claseRutas);
app.use("/api/productos", productoRutas);

module.exports = app;
