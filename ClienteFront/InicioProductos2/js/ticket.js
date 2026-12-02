function formatearFecha(valor) {
    const fecha = new Date(valor);
    if (Number.isNaN(fecha.getTime())) return "";
    return fecha.toLocaleDateString("es-AR");
}

function mostrarTicket() {
    const cuerpo = document.getElementById("cuerpo-ticket");
    const ticket = leerTicket();

    cuerpo.innerHTML = "";

    if (!ticket || !Array.isArray(ticket.productos) || ticket.productos.length === 0) {
        const fila = document.createElement("tr");
        const celda = document.createElement("td");
        celda.colSpan = 4;
        celda.textContent = "No hay una compra registrada.";
        fila.appendChild(celda);
        cuerpo.appendChild(fila);
        document.getElementById("total-ticket").textContent = formatearPrecio(0);
        document.getElementById("boton-pdf").disabled = true;
        return;
    }

    document.getElementById("nombre-cliente").textContent = ticket.cliente_nombre;
    document.getElementById("fecha-ticket").textContent = formatearFecha(ticket.fecha);

    ticket.productos.forEach(producto => {
        const detalle = producto.venta_producto || {};
        const cantidad = Number(detalle.cantidad) || 0;
        const precio = Number(detalle.precio_unitario) || 0;
        const subtotal = precio * cantidad;

        const fila = document.createElement("tr");
        [cantidad, producto.nombre, formatearPrecio(precio), formatearPrecio(subtotal)]
            .forEach(dato => {
                const celda = document.createElement("td");
                celda.textContent = dato;
                fila.appendChild(celda);
            });
        cuerpo.appendChild(fila);
    });

    document.getElementById("total-ticket").textContent = formatearPrecio(ticket.total);
}

document.addEventListener("DOMContentLoaded", () => {
    mostrarTicket();

    document.getElementById("boton-pdf").addEventListener("click", () => {
        window.location.href = `/api/ventas/${leerTicket().id}/ticket.pdf`;
    });

    document.getElementById("boton-salir").addEventListener("click", evento => {
        evento.preventDefault();
        localStorage.removeItem(CLAVE_NOMBRE);
        guardarCarrito([]);
        borrarTicket();
        window.location.href = "index.html";
    });
});

/*
Pantalla ticket.html.
- El ticket NO se arma con el carrito local: se lee la venta que devolvió el
  backend y se guardó en sessionStorage al confirmar la compra.
- boton-pdf: descarga el PDF que genera el backend con Puppeteer
  (GET /api/ventas/:id/ticket.pdf). Usa el id de la venta guardada en el ticket.
- boton-salir: borra nombre, carrito y ticket, y vuelve a la bienvenida.
*/
