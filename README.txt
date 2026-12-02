# ⚡ ElectroBit

### Tienda online de componentes electrónicos

**ElectroBit** es una aplicación web de autoservicio para una tienda de componentes electrónicos. Permite explorar un catálogo de productos, gestionar un carrito de compras y registrar ventas. Además, incorpora un panel de administración para gestionar productos y consultar las ventas realizadas.

El proyecto integra una interfaz para clientes, un servidor backend y una base de datos. Al confirmar una compra, el sistema registra la venta y permite generar un ticket en formato PDF.

---

## 📸 Características principales

| Funcionalidad | Descripción |
|:--|:--|
| 🛍️ **Catálogo de productos** | Productos organizados en las categorías Sistemas y Componentes. |
| 🛒 **Carrito de compras** | Agregar productos, modificar cantidades y calcular el total. |
| 🧾 **Tickets en PDF** | Generación y descarga de comprobantes de compra. |
| 🔐 **Panel de administración** | Acceso mediante inicio de sesión. |
| 📦 **Gestión de productos** | Alta, edición, activación y desactivación de productos. |
| 📊 **Gestión de ventas** | Consulta de las ventas registradas en el sistema. |

---

## 🧰 Tecnologías utilizadas

| Tecnología | Aplicación |
|:--|:--|
| 🌐 HTML5 | Estructura de las páginas web. |
| 🎨 CSS3 | Diseño visual y estilos de la interfaz. |
| ⚙️ JavaScript | Interactividad del frontend. |
| 🟢 Node.js | Entorno de ejecución del backend. |
| 🚀 Express | Servidor web y API. |
| 🗄️ MySQL | Almacenamiento de productos, usuarios y ventas. |
| 🔗 Sequelize | ORM para modelar y gestionar la base de datos. |
| 🧩 EJS | Plantillas de las vistas del panel de administración. |
| 📄 Puppeteer | Generación de tickets en PDF. |

---

## 📋 Requisitos previos

Antes de instalar el proyecto, asegurate de contar con:

- [Node.js](https://nodejs.org/) **22.12.0 o superior** y npm.
- [MySQL](https://www.mysql.com/) en ejecución, por ejemplo, mediante XAMPP.
- Una cuenta de MySQL con permisos para crear bases de datos y trabajar con sus tablas.
- Conexión a internet para instalar las dependencias del proyecto.

> **Nota:** Puppeteer puede descargar un navegador compatible durante la instalación, por lo que se necesita conexión a internet y espacio disponible en disco.

---

## 🚀 Instalación y puesta en marcha

Seguí estos pasos para ejecutar ElectroBit en tu entorno local.

### 1. Iniciar MySQL

Si utilizás XAMPP, abrí el panel de control e iniciá el servicio **MySQL**.

Verificá el usuario, la contraseña y el puerto configurados en tu instalación.

### 2. Acceder a la carpeta del backend

Desde una terminal, ubicáte en la carpeta principal del proyecto y ejecutá:

```bash
cd Backend
```

### 3. Instalar las dependencias

Ejecutá el siguiente comando para instalar las dependencias definidas en `package-lock.json`:

```bash
npm ci
```

### 4. Configurar las variables de entorno

Creá un archivo llamado `.env` dentro de la carpeta `Backend` con la siguiente configuración de ejemplo:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=electrobit

SESSION_SECRET=REEMPLAZAR_POR_UN_VALOR_LARGO_Y_ALEATORIO
```

**Importante:**

- Ajustá las variables de MySQL según tu instalación.
- Si tu usuario tiene contraseña, completá `DB_PASSWORD`.
- Reemplazá `SESSION_SECRET` por un valor largo, aleatorio y privado.
- No subas el archivo `.env` al repositorio ni compartas sus credenciales.

### 5. Cargar los datos iniciales

Para preparar una base de datos nueva con productos de ejemplo y un usuario administrador, ejecutá:

```bash
npm run seed
```

El proceso prepara la base de datos y las tablas necesarias si no existen, y carga los datos iniciales.

> ⚠️ **Precaución:** la carga inicial puede crear registros faltantes y modificar la imagen de productos existentes con el mismo nombre. Si ya tenés información que querés conservar, realizá una copia de seguridad antes de ejecutar el comando.

### 6. Iniciar el servidor

Ejecutá:

```bash
npm start
```

Si todo está configurado correctamente, el servidor se iniciará en el puerto configurado.

Abrí tu navegador en:

**http://localhost:3000**

Si modificaste la variable `PORT`, utilizá el puerto correspondiente.

La tienda y el panel de administración son servidos por el mismo backend, por lo que no necesitás iniciar un servidor independiente para el frontend.

---

## 🔐 Acceso al panel de administración

Una vez iniciada la aplicación, ingresá a:

**http://localhost:3000/admin/login**

Al ejecutar la carga inicial sobre una base nueva, se crea el siguiente usuario de prueba:

| Campo | Credencial |
|:--|:--|
| 📧 Correo electrónico | `admin@electrobit.com` |
| 🔑 Contraseña | `Admin1234` |

> **Seguridad:** estas credenciales son únicamente para pruebas locales. No deben utilizarse en un entorno de producción. Si el usuario administrador ya existía, la carga inicial no modifica su contraseña.

---

## 🛠️ Modo de desarrollo

Para iniciar el servidor en modo de observación de cambios de Node.js, ejecutá desde la carpeta `Backend`:

```bash
npm run dev
```

Este comando utiliza el modo de observación integrado de Node.js, siempre que esté configurado así en los scripts del proyecto.

Para iniciar el servidor normalmente, utilizá:

```bash
npm start
```

---

## 📁 Estructura del proyecto

```text
ElectroBit/
│
├── Backend/
│   ├── src/
│   │   ├── Configuración, modelos,
│   │   │   rutas y controladores
│   │   └── ...
│   │
│   ├── views/
│   │   └── Vistas EJS y plantilla del ticket
│   │
│   ├── public/
│   │   └── Estilos, scripts e imágenes del panel
│   │
│   ├── .env
│   ├── package.json
│   └── package-lock.json
│
└── ClienteFront/
    └── InicioProductos2/
        └── Interfaz de la tienda
```

*La estructura es orientativa: representa la organización general del proyecto y no necesariamente todos los archivos existentes.*

---

## 🎯 Objetivo del proyecto

ElectroBit fue desarrollado como un proyecto integrador para aplicar conocimientos de desarrollo web, programación backend y gestión de bases de datos.

Su objetivo es integrar en una misma aplicación los procesos principales de una tienda online: visualización de productos, administración del carrito, registro de compras, generación de comprobantes y gestión administrativa.

---

**⚡ ElectroBit — Tecnología para tus proyectos electrónicos.**




