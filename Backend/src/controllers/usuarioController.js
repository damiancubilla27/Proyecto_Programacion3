const bcrypt = require("bcrypt");
const { Usuario } = require("../models");

const crear = async (req, res) => {
    const { correo, password } = req.body;

    const existente = await Usuario.findOne({ where: { correo } });
    if (existente) {
        return res.status(409).json({ error: "El correo ya está registrado" });
    }

    const usuario = await Usuario.create({
        correo,
        password: await bcrypt.hash(password, 10)
    });

    res.status(201).json({ id: usuario.id, correo: usuario.correo, rol: usuario.rol });
};

const login = async (req, res) => {
    const { correo, password } = req.body;

    const usuario = await Usuario.findOne({ where: { correo } });
    const valida = Boolean(usuario) && await bcrypt.compare(password, usuario.password);

    if (!valida) {
        return res.status(401).json({ error: "Correo o contraseña incorrectos" });
    }

    req.session.usuario = { id: usuario.id, correo: usuario.correo, rol: usuario.rol };
    res.json({ mensaje: "Sesión iniciada", usuario: req.session.usuario });
};

const perfil = (req, res) => {
    res.json({ usuario: req.session.usuario });
};

const logout = (req, res) => {
    req.session.destroy(() => {
        res.json({ mensaje: "Sesión cerrada" });
    });
};

module.exports = { crear, login, perfil, logout };
