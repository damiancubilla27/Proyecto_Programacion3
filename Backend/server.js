require("dotenv").config();
const app = require("./src/app");
const { sequelize } = require("./src/models");
const crearBaseDeDatos = require("./src/config/crearBaseDeDatos");

const PORT = Number(process.env.PORT) || 3000;

async function iniciar() {
    await crearBaseDeDatos();
    await sequelize.authenticate();
    await sequelize.sync();

    app.listen(PORT, () => {
        console.log(`Servidor iniciado en http://localhost:${PORT}`);
    });
}

iniciar().catch(error => {
    console.error("No se pudo iniciar:", error);
    process.exit(1);
});
