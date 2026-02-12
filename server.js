require("dotenv").config();
const app = require("./src/app");
const conectarBaseDatos = require("./src/config/baseDatos");

conectarBaseDatos();

const port = process.env.port || 5000;
app.listen(port, () => console.log(`Servidor ejecutandose en puerto ${port}`));
