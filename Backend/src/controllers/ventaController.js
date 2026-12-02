const path = require("path");
const ejs = require("ejs");
const puppeteer = require("puppeteer");
const { sequelize, Venta, VentaProducto, Producto } = require("../models");

const incluirProductos = [{
    model: Producto,
    through: { attributes: ["cantidad", "precio_unitario"] }
}];

const listar = async (req, res) => {
    const pagina = Number(req.query.pagina) || 1;
    const limite = Number(req.query.limite) || 10;

    const { count, rows } = await Venta.findAndCountAll({
        include: incluirProductos,
        order: [["id", "DESC"]],
        limit: limite,
        offset: (pagina - 1) * limite,
        distinct: true
    });

    res.json({
        total: count,
        pagina,
        limite,
        paginas: Math.ceil(count / limite),
        ventas: rows
    });
};

const obtener = async (req, res) => {
    const venta = await Venta.findByPk(req.params.id, { include: incluirProductos });
    if (!venta) {
        return res.status(404).json({ error: "Venta no encontrada" });
    }
    res.json(venta);
};

const crear = async (req, res) => {
    const { cliente_nombre, productos } = req.body;

    const cantidades = new Map();
    for (const item of productos) {
        cantidades.set(
            item.producto_id,
            (cantidades.get(item.producto_id) || 0) + item.cantidad
        );
    }

    const ids = [...cantidades.keys()];
    const encontrados = await Producto.findAll({ where: { id: ids, activo: true } });
    const disponibles = new Map(encontrados.map(p => [p.id, p]));

    const faltantes = ids.filter(id => !disponibles.has(id));
    if (faltantes.length > 0) {
        return res.status(400).json({
            error: "Hay productos inexistentes o inactivos",
            productos: faltantes
        });
    }

    const items = ids.map(id => {
        const producto = disponibles.get(id);
        return {
            producto_id: id,
            cantidad: cantidades.get(id),
            precio_unitario: Number(producto.precio)
        };
    });

    const total = items.reduce(
        (acumulado, item) => acumulado + item.precio_unitario * item.cantidad,
        0
    );

    const venta = await sequelize.transaction(async transaccion => {
        const nueva = await Venta.create(
            { cliente_nombre, total: total.toFixed(2) },
            { transaction: transaccion }
        );

        await VentaProducto.bulkCreate(
            items.map(item => ({ ...item, venta_id: nueva.id })),
            { transaction: transaccion }
        );

        return nueva;
    });

    const completa = await Venta.findByPk(venta.id, { include: incluirProductos });
    res.status(201).json(completa);
};

const descargarTicket = async (req, res) => {
    const venta = await Venta.findByPk(req.params.id, { include: incluirProductos });
    if (!venta) {
        return res.status(404).json({ error: "Venta no encontrada" });
    }

    const html = await ejs.renderFile(
        path.join(__dirname, "..", "..", "views", "ticket.ejs"),
        { venta }
    );

    const navegador = await puppeteer.launch({ headless: true });
    try {
        const pagina = await navegador.newPage();
        await pagina.setContent(html);
        const pdf = await pagina.pdf({
            format: "A5",
            printBackground: true,
            margin: { top: "20px", right: "20px", bottom: "20px", left: "20px" }
        });

        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=ticket-${venta.id}.pdf`
        });
        res.send(Buffer.from(pdf));
    } finally {
        await navegador.close();
    }
};

module.exports = { listar, obtener, crear, descargarTicket };

/*
Controlador de ventas (API JSON).
- listar: ventas paginadas con sus productos (solo administrador).
- obtener: una venta por id con sus productos (solo administrador).
- crear: registra la venta. Valida que los productos existan y estén activos, calcula el
  total en el servidor con los precios de la base y guarda todo en una transacción.
- descargarTicket: arma el ticket en PDF del lado del servidor. Busca la venta, renderiza
  views/ticket.ejs con EJS, abre un navegador con Puppeteer, carga ese HTML y lo convierte
  en PDF (page.pdf). Responde con Content-Disposition: attachment para que el navegador
  lo descargue. El navegador se cierra siempre (finally) aunque falle algo.
*/