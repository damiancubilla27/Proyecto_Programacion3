const {DataTypes} = require("sequelize");
const sequelize = require("../config/conexion");

const Venta = sequelize.define("venta", {
    cliente_nombre:{
        type: DataTypes.STRING(120),
        allowNull: false
    },
    fecha:{
        type: DataTypes.DATE, 
        defaultValue: DataTypes.NOW
    },
    total:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false,
        get() {
            const valor = this.getDataValue("total");
            return valor === null ? null : Number(valor);
        }
    }
}, {tableName: "ventas"});

module.exports = Venta;