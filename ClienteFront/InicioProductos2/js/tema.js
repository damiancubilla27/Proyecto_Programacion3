(function () {
    const CLAVE_TEMA = "electrobit_tema";
    const boton = document.getElementById("boton-tema");
    let tema = localStorage.getItem(CLAVE_TEMA) === "claro" ? "claro" : "oscuro";

    function aplicar(nuevoTema) {
        tema = nuevoTema;
        document.documentElement.dataset.tema = tema;
        localStorage.setItem(CLAVE_TEMA, tema);

        if (boton) {
            boton.textContent = tema === "claro" ? "Modo oscuro" : "Modo claro";
            boton.setAttribute("aria-pressed", String(tema === "claro"));
        }
    }

    aplicar(tema);

    if (boton) {
        boton.addEventListener("click", () => {
            aplicar(tema === "claro" ? "oscuro" : "claro");
        });
    }
})();

/*
Tema claro/oscuro.
- Guarda la preferencia en localStorage ("electrobit_tema").
- Escribe data-tema="claro|oscuro" en <html>; tema.css aplica los colores.
- El script del <head> de cada página aplica el tema antes de pintar.
*/
