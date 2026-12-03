const express = require("express");

const app = express();

const sequelize = require("./database/sequelize");
const errorMW = require("./middlewares/error.middleware");

// CONFIG
app.use(express.json());

sequelize.sync();

// ROUTES
const autoRouter = require("./autos/auto.routes");

app.use("/autos", autoRouter);

// ERROR MIDDLEWARE GLOBAL
app.use(errorMW);

// START
app.listen(process.env.PUERTO, () => {
    console.log(`Arrancó el servidor en el puerto ${process.env.PUERTO}`);
});