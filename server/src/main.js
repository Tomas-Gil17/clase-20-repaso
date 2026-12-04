const express = require("express");

const app = express();

const sequelize = require("./database/sequelize");
const errorMW = require("./middlewares/error.middleware");
const autoRouter = require("./autos/auto.routes");
const conductorRouter = require("./conductores/conductor.routes");
const garajeRouter = require("./garaje/garaje.routes");

// CONFIG
app.use(express.json());

// ROUTES
app.use("/imagenes", express.static("img"));
app.use("/autos", autoRouter);
app.use("/conductores", conductorRouter);
app.use("/garajes", garajeRouter);
app.use((req, res) => {
    res.status(404).json({ mensaje: "Ruta no encontrada" });
});

// ERROR MIDDLEWARE GLOBAL
// app.use(errorMW);

// START
async function iniciar() {
    try {
        await sequelize.sync(); // Primero hago que se haga la conexión a la base de datos
    } catch (err) {
        console.error("Error al conectar con la base de datos:", err.message);
    }
    
    app.listen(process.env.PUERTO, () => {
        console.log(`Arrancó el servidor en el puerto ${process.env.PUERTO}`);
    });
}

iniciar();