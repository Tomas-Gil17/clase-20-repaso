# NOTAS GENERALES

### Comandos
1. npm init -y
2. npm install node
3. npm install expressg
4. npm install sequelize mysql2
5. npm install cors
6. npm install zod

### app.use()
- Si se pasa un solo parámetro, sirve para configuraciones
- Se se pasan 2 parámetros, el primero sería una ruta y el segundo sería la configuración para esa ruta

### Express/main.js
- Va en el main.js
1. Se importa Express y los Router: 
    - const express = require("express");
    - const nombreRouter = require("ruta del router");
2. Se crea la instancia:
    - const app = express();
3. Configuraciones extras (para leer JSON de un body):
    - app.use(express.json());
    - app.use("ruta", express.static("nombre de la carpeta"));
4. Se definen las rutas y se asignan las instancias:
    - app.use("/ruta", nombreRouter);
5. Se conecta la instancia al puerto deseado:
    - app.listen(puerto, () => { console.log(mensaje) });

### Express/main.js (mejorado)
- Va en el main.js
1. Se importa Express, Sequelize del archivo sequelize.js, archivo de relaciones.js y los Router: 
    - const express = require("express");
    - const nombreRouter = require("ruta del router");
2. Se crea la instancia:
    - const app = express();
3. Configuraciones extras (para leer JSON de un body):
    - app.use(express.json());
    - app.use(cors({ origin: "http://127.0.0.1:5500", allowedHeaders: "Content-Type", methods: "GET, POST, PUT, DELETE" }));
4. Se definen las rutas y se asignan las instancias:
    - app.use("/ruta", nombreRouter);
5. Se conecta la instancia al puerto deseado:
    - app.listen(puerto, () => { console.log(mensaje) });

### Sequelize
- Va dentro de la carpeta database, en el archivo sequelize.js
- En Workbench creo la base de datos con: CREATE DATABASE nombre_base
1. Se importa Sequelize:
    - const {sequelize} = require("sequelize");
2. Conectamos a la base de datos:
    - const sequelize = new Sequelize("mysql://root:root@localhost:3306/nombre_base");
3. Probar la conexión (se puede probar un vez y después comentar):
    - async function testDB() {
        try {
            await sequelize.authenticate();
            console.log("La conexión fue establecida correctamente.");

        } catch (error) {
            console.log("No se pudo conectar a la base de datos:", error);
        }
    }

    testDB();
4. Se exporta sequelize:
    - module.exports = sequelize;


### Estructura
main.js -> routes.js -> controller.js -> relaciones.js -> model.js -> sequelize.js

### Model
- Es una abstracción que representa una tabla en la base de datos.
- Es la abstracción de la abstracción.
- Las tablas son la abstracción de la realidad, lo que se va a guardar y los modelos van a ser la abstracción de las tablas.
- Le indica a Sequelize propiedades de la entidad, como el nombre de la tabla y las columnas que va a tener (y los tipos de datos de cada una).
1. Importamos Sequelize del archivo database/sequelize.js:
    - const sequelize = require("../database/sequelize");
2. Importamos DataTypes de Sequelize:
    - const { DataTypes } = require("sequelize");
3. Se define el modelo:
    - const Modelo = sequelize.define("Nombre", {nombre_columna: {type: DateType.tipo}, nombre_columna2: {}, nombre_columna3: {}})
    - Se puede agregar un tercer parámetro para más configuraciones de la tabla en general.
4. Se exporta el modelo para utilizar en el archivo de relaciones:
    - module.exports = Modelo;

### Controller
1. Importo el modelo:
    - const Modelo = require("./modelo.model");
2. Creo las funciones
3. Exporto las funciones para el archivo routes.

### Routes
1. Importo Express:
    - const express = require("express");
2. Creo un router
    - const nombreRouter = express.Router();
3. Importo las funciones del archivo controller:
    - const { funcion1, funcion2 } = require("./nombre.controller");
4. Defino las rutas y asigno las funciones:
    - nombreRouter.metodo("/ruta", funcionImportada);
5. Exporto el router para el main.js:
    - module.exports = nombreRouter;

### Relaciones
1. Importo los modelos de los archivos model
2. Genero las relaciones
3. Sincronizo
4. Exporto los modelos

### database
1. sequelize.js
2. relaciones.js
3. modelo de una relación de muchos a muchos
- Se puede crear el modelo si es que en la tabla van a haber más datos aparte de los ID's
- Si no contiene un dato aparte, se puede crear la tabla relacionada con string

### IMPORTANTE
- Claude en las correciones, me corrigió que en el archivo de relaciones.js solamente son las relaciones y la sincronización es en el main.js
- Primero se importa Express, luego Sequelize, luego el archivo de relaciones.js y por último los router

### ERROR DE ÍNDICES GENERADOS CON ALTER:TRUE
- Se puede solucionar con el tercer parámetro del modelo:
    - indexes: [
        { name: "libros_isbn_unico", unique: true, fields: ["isbn"] },
    ],