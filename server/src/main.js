const express = require("express");

const app = express();

const sequelize = require("./database/sequelize");
const errorMW = require("./middlewares/error.middleware");
const registrar = require("./middlewares/registrar.middleware");
const conciertoRouter = require("./conciertos/concierto.routes");
const estadioRouter = require("./estadios/estadio.routes");
const relacionRouter = require("./relaciones/relacion.routes");

const traerRegistros = require("./registro/registro.controller");

// CONFIG
app.use(express.json());
app.use(registrar);

// ROUTES
app.use("/imagenes", express.static("img"));
// app.use("/autos", autoRouter);
app.use("/conciertos", conciertoRouter);
app.use("/estadios", estadioRouter);
app.use("/relaciones", relacionRouter);
app.get("/registros", traerRegistros);
app.use((req, res) => {
    res.status(404).json({ mensaje: "Ruta no encontrada" });
});

// ERROR MIDDLEWARE GLOBAL
app.use(errorMW);

// START
async function iniciar() {
    try {
        await sequelize.sync(); // Primero hago que se haga la conexión a la base de datos
    } catch (err) {
        console.error("Error al conectar con la base de datos");
    }
    
    app.listen(process.env.PUERTO, () => {
        console.log(`Arrancó el servidor en el puerto ${process.env.PUERTO}`);
    });
}

iniciar();