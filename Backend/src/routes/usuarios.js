const { Router } = require("express");
const { validar } = require("../middlewares/validar");
const { validarCrearUsuario, validarLogin } = require("../middlewares/validarUsuario");
const { requiereAdminApi } = require("../middlewares/requiereAdmin");
const controlador = require("../controllers/usuarioController");

const router = Router();

router.post("/", requiereAdminApi, validarCrearUsuario, validar, controlador.crear);
router.post("/login", validarLogin, validar, controlador.login);
router.post("/logout", controlador.logout);
router.get("/perfil", requiereAdminApi, controlador.perfil);

module.exports = router;
