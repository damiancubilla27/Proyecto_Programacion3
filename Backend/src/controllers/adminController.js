const { Producto, Venta } = require("../models");

const login = (req, res) => {
    if (req.session.usuario) {
        return res.redirect("/admin/dashboard");
    }
    res.render("admin/login", { titulo: "Ingreso de administrador" });
};

const dashboard = async (req, res) => {
    const productos = await Producto.findAll({ order: [["id", "ASC"]] });
    res.render("admin/dashboard", { titulo: "Panel de administración", productos });
};

const formularioNuevo = (req, res) => {
    res.render("admin/producto-form", { titulo: "Agregar producto", producto: null });
};

const formularioEditar = async (req, res) => {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) {
        return res.redirect("/admin/dashboard");
    }
    res.render("admin/producto-form", { titulo: "Modificar producto", producto });
};

const ventas = async (req, res) => {
    const lista = await Venta.findAll({
        include: [{ model: Producto, through: { attributes: ["cantidad", "precio_unitario"] } }],
        order: [["id", "DESC"]]
    });
    res.render("admin/ventas", { titulo: "Ventas", ventas: lista });
};

const logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect("/admin/login");
    });
};

module.exports = { login, dashboard, formularioNuevo, formularioEditar, ventas, logout };

/*
Controlador de las vistas del administrador (renderiza plantillas EJS).
- login: muestra el formulario de ingreso (si ya hay sesión, va al dashboard).
- dashboard: busca TODOS los productos (activos e inactivos) y renderiza el listado.
- formularioNuevo: muestra el formulario vacío para dar de alta un producto.
- formularioEditar: busca el producto por id y muestra el mismo formulario con sus datos.
- ventas: busca todas las ventas con sus productos (JOIN con la tabla intermedia,
  de donde salen cantidad y precio_unitario), las más nuevas primero, y renderiza
  la planilla de compras (admin/ventas).
- logout: destruye la sesión y vuelve al login.
Las acciones que modifican datos (guardar, activar, desactivar) no están acá: las hace
la API JSON (/api/productos) llamada desde los js de public/.
*/
