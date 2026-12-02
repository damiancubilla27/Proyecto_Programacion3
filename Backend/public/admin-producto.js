const formulario = document.getElementById("formulario-producto");
const errorProducto = document.getElementById("error-producto");

formulario.addEventListener("submit", async evento => {
    evento.preventDefault();
    errorProducto.hidden = true;

    const id = formulario.dataset.id;

    try {
        const respuesta = await fetch(id ? `/api/productos/${id}` : "/api/productos", {
            method: id ? "PUT" : "POST",
            body: new FormData(formulario)
        });
        const datos = await respuesta.json().catch(() => ({}));

        if (!respuesta.ok) {
            errorProducto.textContent = datos.detalles
                ? datos.detalles.map(d => d.mensaje).join(". ")
                : datos.error || "No se pudo guardar el producto";
            errorProducto.hidden = false;
            return;
        }

        window.location.href = "/admin/dashboard";
    } catch (fallo) {
        errorProducto.textContent = "No se pudo conectar con el servidor";
        errorProducto.hidden = false;
    }
});

/*
Pantalla admin/producto-form.ejs (alta y modificación).
- Al enviar el formulario arma un FormData (necesario para subir la imagen) y lo manda
  con fetch: POST /api/productos si es alta, PUT /api/productos/:id si es modificación
  (el id viene en data-id del formulario).
- No se usa pedirApi() porque ésta fuerza el formato JSON y acá el envío es multipart.
- Si la API responde con errores de validación los junta y los muestra en #error-producto.
- Si sale bien, vuelve al dashboard.
*/
