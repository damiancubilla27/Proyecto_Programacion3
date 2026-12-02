const API_URL = window.location.origin;

async function pedirApi(ruta, opciones = {}) {
    const respuesta = await fetch(API_URL + ruta, {
        ...opciones,
        headers: {
            "Content-Type": "application/json",
            ...(opciones.headers || {})
        }
    });

    const datos = await respuesta.json().catch(() => ({}));

    if (!respuesta.ok) {
        const error = new Error(datos.error || "No se pudo conectar con el servidor");
        error.estado = respuesta.status;
        error.datos = datos;
        throw error;
    }

    return datos;
}

function urlImagen(ruta) {
    return ruta ? API_URL + ruta : null;
}

/*
Conexión con el backend (Express + Sequelize).
- API_URL: dirección del servidor Node. Como Express también sirve las páginas,
  es el mismo origen de la página (window.location.origin).
- pedirApi(ruta, opciones): hace fetch, convierte la respuesta a JSON y
  lanza un Error con el mensaje del back si la respuesta no es 2xx.
- urlImagen(ruta): convierte "/uploads/archivo.png" en una URL completa.
*/
