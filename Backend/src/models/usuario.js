const {DataTypes} = require("sequelize");
const sequelize = require("../config/conexion");

const Usuario = sequelize.define("usuario", {
    correo: {
        type: DataTypes.STRING(120),
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING(120),
        allowNull: false
    },
    rol: {
        type: DataTypes.STRING(30),
        defaultValue: "admin"
    }
}, {tableName: "usuarios"});

module.exports = Usuario;