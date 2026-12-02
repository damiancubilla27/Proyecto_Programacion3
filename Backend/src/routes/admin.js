const { Router } = require("express");
const { requiereAdminVista } = require("../middlewares/requiereAdmin");
const controlador = require("../controllers/adminController");

const router = Router();

router.use((req, res, next) => {
    res.locals.usuario = req.session.usuario || null;
    next();
});

router.get("/", (req, res) => res.redirect("/admin/dashboard"));
router.get("/login", controlador.login);
router.get("/logout", controlador.logout);
router.get("/dashboard", requiereAdminVista, controlador.dashboard);
router.get("/ventas", requiereAdminVista, controlador.ventas);
router.get("/productos/nuevo", requiereAdminVista, controlador.formularioNuevo);
router.get("/productos/:id/editar", requiereAdminVista, controlador.formularioEditar);

module.exports = router;

/*
Rutas de las vistas del administrador (se montan en /admin desde app.js).
- El primer middleware deja el usuario de la sesión disponible en todas las plantillas
  (res.locals.usuario) para que el encabezado muestre o esconda el menú.
- /login y /logout son públicas. Dashboard, ventas y formularios pasan antes por
  requiereAdminVista, que redirige a /admin/login si no hay sesión.
*/
