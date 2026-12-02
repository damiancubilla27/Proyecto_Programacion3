const { body, query } = require("express-validator");
const { validarPaginacion } = require("./validar");

const CATEGORIAS = ["sistemas", "componentes"];

const validarListado = [
    ...validarPaginacion,
    query("categoria").optional().isIn(CATEGORIAS).withMessage(`categoria debe ser ${CATEGORIAS.join(" o ")}`),
    query("activo").optional().isIn(["true", "false"]).withMessage("activo debe ser true o false")
];

const validarProducto = [
    body("nombre").trim().notEmpty().withMessage("El nombre es obligatorio").isLength({ max: 120 }).withMessage("El nombre no puede superar 120 caracteres"),
    body("descripcion").optional({ values: "falsy" }).isString().withMessage("La descripción debe ser texto"),
    body("precio").isFloat({ gt: 0 }).withMessage("El precio debe ser un número mayor a 0"),
    body("categoria").isIn(CATEGORIAS).withMessage(`La categoría debe ser ${CATEGORIAS.join(" o ")}`),
    body("activo").optional().isBoolean().withMessage("activo debe ser true o false").toBoolean()
];

const validarActivo = [
    body("activo").isBoolean().withMessage("activo debe ser true o false").toBoolean()
];

module.exports = { validarListado, validarProducto, validarActivo };
