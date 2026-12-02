const fs = require("fs");
const path = require("path");
const multer = require("multer");

const carpetaUploads = path.join(__dirname, "..", "..", "public", "uploads");
fs.mkdirSync(carpetaUploads, { recursive: true });

const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp"];

const almacenamiento = multer.diskStorage({
    destination: (req, file, cb) => cb(null, carpetaUploads),
    filename: (req, file, cb) => {
        const nombre = path.parse(file.originalname).name.replace(/[^a-zA-Z0-9_-]/g, "_");
        const extension = path.extname(file.originalname).toLowerCase();
        cb(null, `${Date.now()}-${nombre}${extension}`);
    }
});

const subirImagen = multer({
    storage: almacenamiento,
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (!TIPOS_PERMITIDOS.includes(file.mimetype)) {
            return cb(new Error("Formato de imagen no permitido. Usá JPG, PNG o WEBP."));
        }
        cb(null, true);
    }
});

module.exports = subirImagen.single("imagen");
