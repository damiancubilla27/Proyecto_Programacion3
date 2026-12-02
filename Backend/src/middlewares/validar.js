const { param, query, validationResult } = require("express-validator");

const validar = (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        return res.status(400).json({
            error: "Datos inválidos",
            detalles: errores.array().map(e => ({ campo: e.path, mensaje: e.msg }))
        });
    }
    next();
};

const validarId = [
    param("id").isInt({ min: 1 }).withMessage("El id debe ser un entero mayor a 0").toInt()
];

const validarPaginacion = [
    query("pagina").optional().isInt({ min: 1 }).withMessage("pagina debe ser un entero mayor a 0").toInt(),
    query("limite").optional().isInt({ min: 1, max: 50 }).withMessage("limite debe ser un entero entre 1 y 50").toInt()
];

module.exports = { validar, validarId, validarPaginacion };
