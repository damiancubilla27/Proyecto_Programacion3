const CLAVE_CARRITO = "electrobit_carrito";
const CLAVE_NOMBRE = "electrobit_nombre";
const CLAVE_TICKET = "electrobit_ticket";

function leerNombre() {
    try {
        return localStorage.getItem(CLAVE_NOMBRE);
    } catch (error) {
        return null;
    }
}

function formatearPrecio(valor) {
    return "$ " + Number(valor).toLocaleString("es-AR");
}

if (!leerNombre()) {
    window.location.replace("index.html");
}

function leerCarrito() {
    try {
        const guardado = localStorage.getItem(CLAVE_CARRITO);
        return guardado ? JSON.parse(guardado) : [];
    } catch (error) {
        return [];
    }
}

function guardarCarrito(carrito) {
    try {
        localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
    } catch (error) {
        console.error("No se pudo guardar el carrito", error);
    }
    actualizarContador();
}

function agregarAlCarrito(id) {
    const carrito = leerCarrito();
    const item = carrito.find(i => i.id === id);
    if (item) {
        item.cantidad++;
    } else {
        carrito.push({ id: id, cantidad: 1 });
    }
    guardarCarrito(carrito);
}

function cambiarCantidad(id, delta) {
    let carrito = leerCarrito();
    const item = carrito.find(i => i.id === id);
    if (!item) return;
    item.cantidad += delta;
    carrito = carrito.filter(i => i.cantidad > 0);
    guardarCarrito(carrito);
}

function quitarDelCarrito(id) {
    guardarCarrito(leerCarrito().filter(i => i.id !== id));
}

function totalUnidades() {
    return leerCarrito().reduce((suma, i) => suma + i.cantidad, 0);
}

function actualizarContador() {
    const contador = document.getElementById("contador-carrito");
    if (contador) contador.textContent = totalUnidades();
}

function leerTicket() {
    try {
        const guardado = sessionStorage.getItem(CLAVE_TICKET);
        return guardado ? JSON.parse(guardado) : null;
    } catch (error) {
        return null;
    }
}

function guardarTicket(ticket) {
    sessionStorage.setItem(CLAVE_TICKET, JSON.stringify(ticket));
}

function borrarTicket() {
    sessionStorage.removeItem(CLAVE_TICKET);
}

document.addEventListener("DOMContentLoaded", actualizarContador);

/*Propósito:
   Lógica central del carrito. Persiste los datos en localStorage y actualiza 
   el contador del header. Es compartido por productos.html y carrito.html

   Estructura de datos en localStorage (clave "electrobit_carrito"): ( POR AHORA, PERO SE TIENE QUE USAR UNA BD)
   Array de objetos { id: number, cantidad: number }.

   Nombre del cliente (clave "electrobit_nombre"): texto que el cliente ingresó en la bienvenida.

   Funciones:
   - leerNombre(): Devuelve el nombre guardado o null si no existe/hay error.
   - leerCarrito(): Devuelve el array del carrito o [] si hay error/no existe.
   - guardarCarrito(carrito): Guarda en localStorage y llama a actualizarContador().
   - agregarAlCarrito(id): Suma 1 si el producto ya existe, o lo agrega con cantidad 1.
   - cambiarCantidad(id, delta): Suma/resta unidades. Si la cantidad llega a 0, elimina el producto del carrito.
   - quitarDelCarrito(id): Elimina el producto por completo.
   - totalUnidades(): Suma todas las cantidades (para el contador).
   - actualizarContador(): Pinta el total en el span #contador-carrito del header.

   Control de acceso:
   - Al cargar el archivo, si no hay nombre guardado redirige a index.html (bienvenida).

   Eventos:
   - Al cargar el DOM, ejecuta actualizarContador() para reflejar lo guardado.*/
