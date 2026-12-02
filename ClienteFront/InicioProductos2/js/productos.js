const PRODUCTOS_POR_PAGINA = 4;

async function obtenerProductos() {
    const datos = await pedirApi("/api/productos?activo=true&limite=50");
    return datos.productos;
}

async function obtenerPaginaProductos(categoria, pagina) {
    const parametros = new URLSearchParams({
        categoria,
        activo: "true",
        pagina: String(pagina),
        limite: String(PRODUCTOS_POR_PAGINA)
    });
    return pedirApi(`/api/productos?${parametros}`);
}

function etiquetaCategoria(categoria) {
    return categoria === "sistemas" ? "SISTEMAS" : "COMPONENTES";
}

/*
Datos de productos que ahora vienen de la API (antes estaban hardcodeados).
- obtenerProductos(): trae todos los productos activos (lo usan carrito y ticket).
- obtenerPaginaProductos(categoria, pagina): trae 4 productos de una categoría
  con los datos de paginación (total, pagina, paginas).
- etiquetaCategoria: texto de la categoría para la tarjeta.
*/
