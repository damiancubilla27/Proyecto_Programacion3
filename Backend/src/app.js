const path = require("path");
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const rutasApi = require("./routes");
const rutasAdmin = require("./routes/admin");
const { noEncontrado, manejarErrores } = require("./middlewares/manejarErrores");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views"));

app.use(cors({
    origin: true,
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET || "electrobit",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 2
    }
}));

app.use("/uploads", express.static(path.join(__dirname, "..", "public", "uploads")));
app.use(express.static(path.join(__dirname, "..", "public")));

app.use(express.static(path.join(__dirname, "..", "..", "ClienteFront", "InicioProductos2")));

app.use("/api", rutasApi);
app.use("/admin", rutasAdmin);

app.use(noEncontrado);
app.use(manejarErrores);

module.exports = app;

/*
Configuración de Express.
- Motor de vistas EJS (carpeta views/) para el panel del administrador.
- cors, json y urlencoded, y sesiones (express-session) para el login del admin.
- Archivos estáticos: /uploads (imágenes de productos), public/ (css y js del admin)
  y el frontend del cliente (ClienteFront/InicioProductos2), de modo que todo
  se abre desde http://localhost:PORT sin Live Server.
- /api: rutas JSON. /admin: vistas EJS del administrador.
- Al final: 404 y manejador de errores.
*/
