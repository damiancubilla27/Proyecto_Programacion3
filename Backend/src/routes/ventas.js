const { Router } = require("express");
const { listar, obtener, crear, descargarTicket } = require("../controllers/ventaController");
const { validar, validarId, validarPaginacion } = require("../middlewares/validar");
const { validarVenta } = require("../middlewares/validarVenta");
const { requiereAdminApi } = require("../middlewares/requiereAdmin");

const router = Router();

router.get("/", requiereAdminApi, validarPaginacion, validar, listar);
router.get("/:id/ticket.pdf", validarId, validar, descargarTicket);
router.get("/:id", requiereAdminApi, validarId, validar, obtener);
router.post("/", validarVenta, validar, crear);

module.exports = router;

/*
Rutas de ventas (se montan en /api/ventas).
- GET /: listado de ventas (solo admin).
- GET /:id/ticket.pdf: descarga el ticket en PDF. Es pública porque la usa el cliente al
  terminar su compra; el id lo conoce porque el backend se lo devolvió al crear la venta.
- GET /:id: una venta (solo admin).
- POST /: registra una venta nueva (la hace el cliente al confirmar la compra).
*/