function crearTarjeta(p) {
    const imagen = p.imagen
        ? `<img src="${urlImagen(p.imagen)}" alt="${p.nombre}">`
        : `<div class="sin-imagen">Sin imagen</div>`;

    const articulo = document.createElement("article");
    articulo.className = "producto";
    articulo.innerHTML = `
        <div class="imagen">${imagen}</div>
        <div class="detalle">
            <label>${etiquetaCategoria(p.categoria)}</label>
            <h3>${p.nombre}</h3>
            <p>${p.descripcion || ""}</p>
            <div class="precio">
                <strong>${formatearPrecio(p.precio)}</strong>
                <div class="acciones-precio">
                    <button type="button" data-quitar="${p.id}">Quitar －</button>
                    <button type="button" data-id="${p.id}">Agregar al carrito ＋</button>
                </div>
            </div>
        </div>`;
    return articulo;
}

let temporizadorAviso;
function mostrarAviso(texto) {
    const aviso = document.getElementById("aviso");
    aviso.textContent = texto;
    aviso.classList.add("visible");
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => aviso.classList.remove("visible"), 1800);
}

function crearPaginacion(categoria, datos) {
    const paginas = Math.max(1, datos.paginas);
    const nav = document.createElement("nav");
    nav.className = "paginacion";
    nav.dataset.categoria = categoria;
    nav.setAttribute("aria-label", `Páginas de ${categoria}`);
    nav.innerHTML = `
        <button type="button" data-pagina="${datos.pagina - 1}" ${datos.pagina <= 1 ? "disabled" : ""}>‹ Anterior</button>
        <span>Página ${datos.pagina} de ${paginas}</span>
        <button type="button" data-pagina="${datos.pagina + 1}" ${datos.pagina >= paginas ? "disabled" : ""}>Siguiente ›</button>`;
    return nav;
}

function actualizarPaginacion(contenedor, categoria, datos) {
    const anterior = contenedor.parentElement.querySelector(`.paginacion[data-categoria="${categoria}"]`);
    if (anterior) anterior.remove();
    if (datos.total > 0) {
        contenedor.after(crearPaginacion(categoria, datos));
    }
}

async function cargarCategoria(contenedor, categoria, pagina) {
    contenedor.innerHTML = `<p class="cargando">Cargando productos...</p>`;

    try {
        const datos = await obtenerPaginaProductos(categoria, pagina);
        contenedor.innerHTML = "";

        if (datos.productos.length === 0) {
            contenedor.innerHTML = `<p class="sin-productos">No hay productos disponibles en esta categoría.</p>`;
        }

        datos.productos.forEach(p => contenedor.appendChild(crearTarjeta(p)));
        actualizarPaginacion(contenedor, categoria, datos);
    } catch (error) {
        contenedor.innerHTML = `<p class="fallo-carga">No se pudo cargar el catálogo. Verificá que el servidor esté activo en ${API_URL}.</p>`;
    }
}

function cargarCatalogo() {
    document.querySelectorAll(".productos[data-categoria]").forEach(contenedor => {
        cargarCategoria(contenedor, contenedor.dataset.categoria, 1);
    });

    document.querySelector("main").addEventListener("click", evento => {
        const botonQuitar = evento.target.closest("button[data-quitar]");
        if (botonQuitar) {
            const id = Number(botonQuitar.dataset.quitar);
            const nombre = botonQuitar.closest(".detalle").querySelector("h3").textContent;
            if (leerCarrito().some(i => i.id === id)) {
                cambiarCantidad(id, -1);
                mostrarAviso(`${nombre} quitado del carrito`);
            } else {
                mostrarAviso(`${nombre} no está en el carrito`);
            }
            return;
        }

        const botonAgregar = evento.target.closest("button[data-id]");
        if (botonAgregar) {
            const id = Number(botonAgregar.dataset.id);
            agregarAlCarrito(id);
            mostrarAviso(`${botonAgregar.closest(".detalle").querySelector("h3").textContent} agregado al carrito`);
            return;
        }

        const botonPagina = evento.target.closest("button[data-pagina]");
        if (botonPagina) {
            const categoria = botonPagina.closest(".paginacion").dataset.categoria;
            const contenedor = document.querySelector(`.productos[data-categoria="${categoria}"]`);
            const pagina = Number(botonPagina.dataset.pagina);
            cargarCategoria(contenedor, categoria, pagina);
            document.getElementById(categoria).scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
}

document.addEventListener("DOMContentLoaded", cargarCatalogo);

/*
Pantalla productos.html.
- crearTarjeta: arma la tarjeta con los datos que devuelve la API.
- cargarCategoria: pide una página (4 productos) de la categoría y la dibuja.
- actualizarPaginacion: agrega/actualiza los botones Anterior/Siguiente.
- Delegación de clics en <main>: agregar al carrito (data-id), quitar una unidad
  del carrito (data-quitar, usa cambiarCantidad de carrito.js) y cambiar de página.
*/
