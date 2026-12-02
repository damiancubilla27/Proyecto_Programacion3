(function () {
    const CLAVE_TEMA = "electrobit_tema";
    const boton = document.getElementById("boton-tema");
    let tema = "claro";

    try {
        tema = localStorage.getItem(CLAVE_TEMA) === "oscuro" ? "oscuro" : "claro";
    } catch (error) {
        tema = "claro";
    }

    function aplicar(nuevoTema, guardar) {
        tema = nuevoTema;
        document.documentElement.dataset.tema = tema;
        if (guardar) {
            try {
                localStorage.setItem(CLAVE_TEMA, tema);
            } catch (error) {
                console.error("No se pudo guardar el tema", error);
            }
        }
        if (boton) {
            boton.textContent = tema === "oscuro" ? "Modo claro" : "Modo oscuro";
            boton.setAttribute("aria-pressed", String(tema === "oscuro"));
        }
    }

    aplicar(tema, false);

    if (boton) {
        boton.addEventListener("click", () => {
            aplicar(tema === "oscuro" ? "claro" : "oscuro", true);
        });
    }
})();

/*
Modo claro / oscuro del panel de administración.
- Usa la misma clave de localStorage que la tienda ("electrobit_tema"), así la
  elección se mantiene entre el panel y la tienda.
- Escribe data-tema="claro|oscuro" en <html>; admin.css aplica los colores.
- Si no hay nada guardado, el panel arranca en claro. Solo se guarda cuando se
  toca el botón (si guardara al cargar, pisaría el tema por defecto de la tienda).
- Lo carga pie.ejs, por eso funciona en todas las pantallas del admin.
*/
