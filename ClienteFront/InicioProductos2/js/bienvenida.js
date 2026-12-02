document.getElementById("formulario-nombre").addEventListener("submit", evento => {
    evento.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();

    if (!nombre) return;

    try {
        const anterior = localStorage.getItem("electrobit_nombre");
        if (anterior && anterior !== nombre) {
            localStorage.removeItem("electrobit_carrito");
        }
        localStorage.setItem("electrobit_nombre", nombre);
    } catch (error) {
        console.error("No se pudo guardar el nombre", error);
    }

    window.location.href = "productos.html";
});

/*
Bienvenida.
- Guarda el nombre en localStorage ("electrobit_nombre").
- Si ingresa otra persona (nombre distinto), vacía el carrito anterior.
- Redirige al catálogo.
- El acceso del administrador no pasa por acá: es el enlace .enlace-admin
  de index.html, que va a /admin/login.
*/
