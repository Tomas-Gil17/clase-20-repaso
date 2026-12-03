const autoRouter = require("express").Router();
const { traerAutos, crearAuto } = require("./auto.controller");
const { validarAutoCrear } = require("./auto.middleware");

autoRouter.route("/").get(traerAutos).post(validarAutoCrear, crearAuto);

module.exports = autoRouter;