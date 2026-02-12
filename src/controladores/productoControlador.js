const Producto = require("../modelos/Producto");

const crearProducto = async (req, res) => {
  try {
    const producto = new Producto(req.body);
    await producto.save();
    res.status(201).json(producto);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al crear producto" });
  }
};

const listarProductos = async (req, res) => {
  const productos = await Producto.find();
  res.json(productos);
};

const actualizarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(producto);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al actualizar producto" });
  }
};

const eliminarProducto = async (req, res) => {
  try {
    await Producto.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Producto eliminado correctamente" });
  } catch (error) {
    res.status(400).json({ mensaje: "Error al eliminar producto" });
  }
};

module.exports = { crearProducto, listarProductos, actualizarProducto, eliminarProducto };
