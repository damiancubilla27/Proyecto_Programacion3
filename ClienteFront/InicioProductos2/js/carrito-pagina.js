let totalActual = 0;
let itemsActuales = [];

async function mostrarCarrito() {
    const lista = document.getElementById("lista-carrito");
    const vacio = document.getElementById("carrito-vacio");
    const resumen = document.getElementById("resumen");

    lista.innerHTML = `<p class="cargando">Cargando carrito...</p>`;

    try {
        const productos = await obtenerProductos();
        const carrito = leerCarrito();

        itemsActuales = carrito
            .map(i => ({ producto: productos.find(p => p.id === i.id), cantidad: i.cantidad }))
            .filter(i => i.producto);

        lista.innerHTML = "";
        vacio.hidden = itemsActuales.length > 0;
        resumen.hidden = itemsActuales.length === 0;

        totalActual = 0;
        itemsActuales.forEach(({ producto, cantidad }) => {
            const subtotal = producto.precio * cantidad;
            totalActual += subtotal;

            const imagen = producto.imagen
                ? `<img src="${urlImagen(producto.imagen)}" alt="${producto.nombre}">`
                : `<div class="sin-imagen">Sin imagen</div>`;

            const fila = document.createElement("article");
            fila.className = "item-carrito";
            fila.innerHTML = `
                <div class="item-imagen">${imagen}</div>
                <div class="item-info">
                    <h3>${producto.nombre}</h3>
                    <p>${formatearPrecio(producto.precio)} c/u</p>
                </div>
                <div class="cantidad" data-id="${producto.id}">
                    <button type="button" data-accion="restar" aria-label="Quitar una unidad">−</button>
                    <span>${cantidad}</span>
                    <button type="button" data-accion="sumar" aria-label="Agregar una unidad">＋</button>
                </div>
                <strong class="item-subtotal">${formatearPrecio(subtotal)}</strong>
                <button type="button" class="quitar" data-id="${producto.id}" data-accion="quitar">Quitar</button>`;
            lista.appendChild(fila);
        });

        document.getElementById("total").textContent = formatearPrecio(totalActual);
    } catch (error) {
        lista.innerHTML = `<p class="fallo-carga">No se pudo cargar el carrito. Verificá que el servidor esté activo en ${API_URL}.</p>`;
        vacio.hidden = true;
        resumen.hidden = true;
    }
}

function abrirDialogo() {
    const dialogo = document.getElementById("dialogo-compra");
    const error = document.getElementById("dialogo-error");
    const confirmar = document.getElementById("confirmar-compra");

    error.hidden = true;
    error.textContent = "";
    confirmar.disabled = false;
    confirmar.textContent = "Confirmar y generar ticket";
    document.getElementById("dialogo-mensaje").textContent =
        `Total a pagar: ${formatearPrecio(totalActual)}. ¿Deseás confirmar la compra?`;

    dialogo.showModal();
}

async function confirmarCompra() {
    const confirmar = document.getElementById("confirmar-compra");
    const error = document.getElementById("dialogo-error");

    confirmar.disabled = true;
    confirmar.textContent = "Procesando...";

    try {
        const venta = await pedirApi("/api/ventas", {
            method: "POST",
            body: JSON.stringify({
                cliente_nombre: leerNombre(),
                productos: leerCarrito().map(i => ({ producto_id: i.id, cantidad: i.cantidad }))
            })
        });

        guardarTicket(venta);
        guardarCarrito([]);
        window.location.href = "ticket.html";
    } catch (fallo) {
        error.textContent = `${fallo.message}. No se pudo registrar la compra, intentá de nuevo.`;
        error.hidden = false;
        confirmar.disabled = false;
        confirmar.textContent = "Confirmar y generar ticket";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    mostrarCarrito();

    document.getElementById("lista-carrito").addEventListener("click", evento => {
        const boton = evento.target.closest("button[data-accion]");
        if (!boton) return;
        const id = Number(boton.closest("[data-id]").dataset.id);

        if (boton.dataset.accion === "sumar") cambiarCantidad(id, 1);
        if (boton.dataset.accion === "restar") cambiarCantidad(id, -1);
        if (boton.dataset.accion === "quitar") quitarDelCarrito(id);

        mostrarCarrito();
    });

    document.getElementById("boton-ticket").addEventListener("click", () => {
        if (itemsActuales.length > 0) abrirDialogo();
    });

    document.getElementById("cancelar-compra").addEventListener("click", () => {
        document.getElementById("dialogo-compra").close();
    });

    document.getElementById("confirmar-compra").addEventListener("click", confirmarCompra);
});

/*
Pantalla carrito.html.
- mostrarCarrito(): cruza el carrito guardado (localStorage) con los productos
  que devuelve la API, dibuja la lista y calcula el total.
- abrirDialogo(): abre la ventana modal de confirmación.
- confirmarCompra(): envía la venta a POST /api/ventas, guarda el ticket
  devuelto por el servidor en sessionStorage y limpia el carrito.
*/
