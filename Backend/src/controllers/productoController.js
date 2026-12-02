const { Producto } = require("../models");

const listar = async (req, res) => {
    const pagina = Number(req.query.pagina) || 1;
    const limite = Number(req.query.limite) || 10;

    const filtros = {};
    if (req.query.categoria) filtros.categoria = req.query.categoria;
    if (req.query.activo !== undefined) filtros.activo = req.query.activo === "true";

    const { count, rows } = await Producto.findAndCountAll({
        where: filtros,
        order: [["id", "ASC"]],
        limit: limite,
        offset: (pagina - 1) * limite
    });

    res.json({
        total: count,
        pagina,
        limite,
        paginas: Math.ceil(count / limite),
        productos: rows
    });
};

const obtener = async (req, res) => {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.json(producto);
};

const crear = async (req, res) => {
    const producto = await Producto.create({
        nombre: req.body.nombre,
        descripcion: req.body.descripcion || null,
        precio: req.body.precio,
        categoria: req.body.categoria,
        imagen: req.file ? `/uploads/${req.file.filename}` : null,
        activo: req.body.activo === undefined ? true : req.body.activo
    });

    res.status(201).json(producto);
};

const actualizar = async (req, res) => {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }

    producto.nombre = req.body.nombre;
    producto.descripcion = req.body.descripcion || null;
    producto.precio = req.body.precio;
    producto.categoria = req.body.categoria;
    if (req.body.activo !== undefined) producto.activo = req.body.activo;
    if (req.file) producto.imagen = `/uploads/${req.file.filename}`;

    await producto.save();
    res.json(producto);
};

const eliminar = async (req, res) => {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }

    producto.activo = false;
    await producto.save();

    res.json({ mensaje: "Producto desactivado", producto });
};

const cambiarActivo = async (req, res) => {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }

    producto.activo = req.body.activo;
    await producto.save();

    const mensaje = producto.activo ? "Producto activado" : "Producto desactivado";
    res.json({ mensaje, producto });
};

module.exports = { listar, obtener, crear, actualizar, eliminar, cambiarActivo };
