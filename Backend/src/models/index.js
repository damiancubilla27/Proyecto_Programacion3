const sequelize = require("../config/conexion");
const Producto = require("./producto");
const Usuario = require("./usuario");
const Venta = require("./venta");
const VentaProducto = require("./ventaProducto");

Producto.belongsToMany(Venta, {
    through: VentaProducto,
    foreignKey: "producto_id",
    otherKey: "venta_id"
});

Venta.belongsToMany(Producto, {
    through: VentaProducto,
    foreignKey: "venta_id",
    otherKey: "producto_id"
});

module.exports = {sequelize, Producto, Usuario, Venta, VentaProducto};