const {DataTypes} = require("sequelize");
const sequelize = require("../config/conexion");

const VentaProducto = sequelize.define("venta_producto",{
    cantidad:{
        type:DataTypes.INTEGER,
        allowNull: false
    },
    precio_unitario:{
        type:DataTypes.DECIMAL(10,2),
        allowNull: false,
        get() {
            const valor = this.getDataValue("precio_unitario");
            return valor === null ? null : Number(valor);
        }
    }
}, {tableName: "venta_productos"});

module.exports = VentaProducto;