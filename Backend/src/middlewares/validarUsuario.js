const { body } = require("express-validator");

const validarCrearUsuario = [
    body("correo").trim().isEmail().withMessage("El correo no es válido").normalizeEmail(),
    body("password").isLength({ min: 6 }).withMessage("La contraseña debe tener al menos 6 caracteres")
];

const validarLogin = [
    body("correo").trim().isEmail().withMessage("El correo no es válido").normalizeEmail(),
    body("password").notEmpty().withMessage("La contraseña es obligatoria")
];

module.exports = { validarCrearUsuario, validarLogin };
