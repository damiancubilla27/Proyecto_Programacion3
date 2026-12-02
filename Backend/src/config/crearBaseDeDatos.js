const mysql = require("mysql2/promise");
require("dotenv").config();

async function crearBaseDeDatos() {
    const nombre = process.env.DB_NAME;

    if (!/^[a-zA-Z0-9_]+$/.test(nombre)) {
        throw new Error("Nombre de base de datos inválido");
    }

    const conexion = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD
    });

    await conexion.query(
        `CREATE DATABASE IF NOT EXISTS \`${nombre}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );

    await conexion.end();
    console.log(`Base "${nombre}" lista`);
}

module.exports = crearBaseDeDatos;
