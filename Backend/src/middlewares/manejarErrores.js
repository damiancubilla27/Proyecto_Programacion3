const multer = require("multer");

const noEncontrado = (req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
};

const manejarErrores = (error, req, res, next) => {
    console.error(error);

    if (error instanceof multer.MulterError) {
        const mensaje = error.code === "LIMIT_FILE_SIZE"
            ? "La imagen supera el máximo de 2 MB."
            : error.message;
        return res.status(400).json({ error: mensaje });
    }

    if (error.message && error.message.startsWith("Formato de imagen")) {
        return res.status(400).json({ error: error.message });
    }

    if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
        return res.status(400).json({ error: error.errors.map(e => e.message).join(", ") });
    }

    res.status(500).json({ error: "Error interno del servidor" });
};

module.exports = { noEncontrado, manejarErrores };
