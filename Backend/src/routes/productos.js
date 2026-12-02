const { Router } = require("express");
const subirImagen = require("../middlewares/subirImagen");
const { validar, validarId } = require("../middlewares/validar");
const { validarListado, validarProducto, validarActivo } = require("../middlewares/validarProducto");
const { requiereAdminApi } = require("../middlewares/requiereAdmin");
const controlador = require("../controllers/productoController");

const router = Router();

router.get("/", validarListado, validar, controlador.listar);
router.get("/:id", validarId, validar, controlador.obtener);
router.post("/", requiereAdminApi, subirImagen, validarProducto, validar, controlador.crear);
router.put("/:id", requiereAdminApi, subirImagen, validarId, validarProducto, validar, controlador.actualizar);
router.delete("/:id", requiereAdminApi, validarId, validar, controlador.eliminar);
router.patch("/:id/activo", requiereAdminApi, validarId, validarActivo, validar, controlador.cambiarActivo);

module.exports = router;
