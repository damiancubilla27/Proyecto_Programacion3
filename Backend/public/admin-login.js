const formulario = document.getElementById("formulario-login");
const errorLogin = document.getElementById("error-login");

document.getElementById("acceso-rapido").addEventListener("click", () => {
    document.getElementById("correo").value = "admin@electrobit.com";
    document.getElementById("password").value = "Admin1234";
});

formulario.addEventListener("submit", async evento => {
    evento.preventDefault();
    errorLogin.hidden = true;

    try {
        await pedirApi("/api/usuarios/login", {
            method: "POST",
            body: JSON.stringify({
                correo: document.getElementById("correo").value,
                password: document.getElementById("password").value
            })
        });
        window.location.href = "/admin/dashboard";
    } catch (fallo) {
        errorLogin.textContent = fallo.datos && fallo.datos.detalles
            ? fallo.datos.detalles[0].mensaje
            : fallo.message;
        errorLogin.hidden = false;
    }
});

/*
Pantalla admin/login.ejs.
- #acceso-rapido: completa los inputs con el admin de prueba (el de npm run seed).
- Al enviar el formulario llama a POST /api/usuarios/login con pedirApi() (api.js).
  El servidor guarda la sesión en una cookie y, si salió bien, redirige a /admin/dashboard.
- Si falla, muestra el mensaje de error en #error-login.
*/
