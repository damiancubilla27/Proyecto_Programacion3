const requiereAdminApi = (req, res, next) => {
    if (!req.session.usuario) {
        return res.status(401).json({ error: "No autorizado" });
    }
    next();
};

const requiereAdminVista = (req, res, next) => {
    if (!req.session.usuario) {
        return res.redirect("/admin/login");
    }
    next();
};

module.exports = { requiereAdminApi, requiereAdminVista };
