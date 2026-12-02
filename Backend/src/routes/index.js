const { Router } = require("express");
const productos = require("./productos");
const usuarios = require("./usuarios");
const ventas = require("./ventas");

const router = Router();

router.use("/productos", productos);
router.use("/usuarios", usuarios);
router.use("/ventas", ventas);

module.exports = router;
