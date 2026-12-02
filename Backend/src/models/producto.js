const {DataTypes} = require("sequelize");
const sequelize = require("../config/conexion");

const Producto = sequelize.define("producto", {
    nombre: {
        type: DataTypes.STRING(120),
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT,
    },
    precio: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false,
        get() {
            return Number(this.getDataValue("precio"));
        }
    },
    categoria: {
        type: DataTypes.ENUM("sistemas", "componentes"),
        allowNull: false
    },
    imagen: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    activo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {tableName: "productos"});

module.exports = Producto;