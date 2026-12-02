const { body } = require("express-validator");

const validarVenta = [
    body("cliente_nombre")
        .trim()
        .notEmpty().withMessage("El nombre del cliente es obligatorio")
        .isLength({ max: 120 }).withMessage("El nombre no puede superar los 120 caracteres"),
    body("productos")
        .isArray({ min: 1 }).withMessage("La venta debe incluir al menos un producto"),
    body("productos.*.producto_id")
        .isInt({ min: 1 }).withMessage("El producto_id debe ser un entero mayor a 0")
        .toInt(),
    body("productos.*.cantidad")
        .isInt({ min: 1 }).withMessage("La cantidad debe ser de almenos 1 producto")//no tiene sentido dar limite a lo que pueden comprar los clientes
        .toInt()
];

module.exports = { validarVenta };
