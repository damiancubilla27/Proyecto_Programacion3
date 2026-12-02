require("dotenv").config();
const bcrypt = require("bcrypt");
const crearBaseDeDatos = require("./config/crearBaseDeDatos");
const { sequelize, Usuario, Producto } = require("./models");

const productos = [
    { nombre: "Arduino Uno R3", descripcion: "Placa para aprender electrónica.", precio: 12500, categoria: "sistemas", activo: true, imagen: "/uploads/arduino.png" },
    { nombre: "ESP32 DevKit", descripcion: "Módulo Wi-Fi y Bluetooth.", precio: 9800, categoria: "sistemas", activo: true, imagen: "/uploads/esp32.png" },
    { nombre: "Raspberry Pi Pico", descripcion: "Microcontrolador RP2040.", precio: 7600, categoria: "sistemas", activo: true, imagen: "/uploads/raspberryPi.png" },
    { nombre: "NodeMCU ESP8266", descripcion: "Placa para IoT.", precio: 6400, categoria: "sistemas", activo: true, imagen: "/uploads/esp8266.png" },
    { nombre: "Sensor DHT11", descripcion: "Sensor de temperatura y humedad.", precio: 2300, categoria: "sistemas", activo: true, imagen: "/uploads/dht11.jpg" },
    { nombre: "LED surtidos", descripcion: "Pack de 10 LEDs.", precio: 1200, categoria: "componentes", activo: true, imagen: "/uploads/led.png" },
    { nombre: "Resistencias surtidas", descripcion: "Pack de 20 resistencias.", precio: 1500, categoria: "componentes", activo: true, imagen: "/uploads/resistencias.png" },
    { nombre: "Protoboard 830 puntos", descripcion: "Tabla de pruebas.", precio: 3200, categoria: "componentes", activo: true, imagen: "/uploads/proto.jpg" },
    { nombre: "Cables jumper", descripcion: "Pack de 40 cables.", precio: 2100, categoria: "componentes", activo: true, imagen: "/uploads/jumper.jpg" },
    { nombre: "Pulsadores", descripcion: "Pack de 5 pulsadores.", precio: 900, categoria: "componentes", activo: true, imagen: "/uploads/pulsador.jpg" },
    { nombre: "Servomotor SG90", descripcion: "Servomotor de 180°.", precio: 2900, categoria: "componentes", activo: true, imagen: "/uploads/servo.jpg" },
    { nombre: "Buzzer activo", descripcion: "Zumbador de 5 V.", precio: 700, categoria: "componentes", activo: true, imagen: "/uploads/buzzer.jpg" }
];
 
async function sembrar() {
    await crearBaseDeDatos();
    await sequelize.authenticate();
    await sequelize.sync();
 
    await Usuario.findOrCreate({
        where: { correo: "admin@electrobit.com" },
        defaults: {
            password: await bcrypt.hash("Admin1234", 10),
            rol: "admin"
        }
    });

    let creados = 0;
    for (const datos of productos) {
        const [producto, nuevo] = await Producto.findOrCreate({
            where: { nombre: datos.nombre },
            defaults: datos
        });

        if (nuevo) {
            creados++;
        } else if (datos.imagen && producto.imagen !== datos.imagen) {
            await producto.update({ imagen: datos.imagen });
        }
    }
 
    console.log(creados > 0
        ? `${creados} productos nuevos cargados (${productos.length} en total)`
        : `Los ${productos.length} productos ya estaban cargados`);

    console.log("Admin: admin@electrobit.com / Admin1234");
    await sequelize.close();
}
 
sembrar().catch(error => {
    console.error("Error en el semilla:", error);
    process.exit(1);
});