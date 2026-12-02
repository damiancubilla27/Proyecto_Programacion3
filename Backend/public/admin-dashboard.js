let productoSeleccionado = null;

document.addEventListener("DOMContentLoaded", () => {
    const dialogo = document.getElementById("dialogo-estado");
    const mensaje = document.getElementById("dialogo-mensaje");
    const error = document.getElementById("dialogo-error");
    const confirmar = document.getElementById("confirmar-estado");

    document.querySelector("main").addEventListener("click", evento => {
        const boton = evento.target.closest("button[data-accion]");
        if (!boton) return;

        const activar = boton.dataset.accion === "activar";
        productoSeleccionado = { id: boton.dataset.id, activo: activar };

        mensaje.textContent = activar
            ? `¿Seguro que querés activar "${boton.dataset.nombre}"? Volverá a verse en la tienda.`
            : `¿Seguro que querés eliminar "${boton.dataset.nombre}"? Pasará a inactivo y dejará de verse en la tienda.`;
        error.hidden = true;
        confirmar.disabled = false;
        dialogo.showModal();
    });

    document.getElementById("cancelar-estado").addEventListener("click", () => {
        dialogo.close();
    });

    confirmar.addEventListener("click", async () => {
        confirmar.disabled = true;

        try {
            await pedirApi(`/api/productos/${productoSeleccionado.id}/activo`, {
                method: "PATCH",
                body: JSON.stringify({ activo: productoSeleccionado.activo })
            });
            window.location.reload();
        } catch (fallo) {
            error.textContent = fallo.message;
            error.hidden = false;
            confirmar.disabled = false;
        }
    });
});

/*
Pantalla admin/dashboard.ejs.
- Delegación de clics en <main>: los botones Eliminar / Activar guardan qué producto
  y qué estado nuevo se quiere (productoSeleccionado) y abren el modal de confirmación.
- Cancelar cierra el modal.
- Confirmar llama a PATCH /api/productos/:id/activo con { activo: true | false }
  (baja lógica o reactivación) y recarga la página para ver el estado actualizado.
- Si la API falla, muestra el mensaje dentro del modal.
*/
