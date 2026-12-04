const autoRouter = require("express").Router();
const { traerAutos, crearAuto, traerAuto } = require("./auto.controller");
const { validarAutoCrear } = require("./auto.middleware");
const { ValidarID } = require("../middlewares/validarID.middleware");

autoRouter.route("/").get(traerAutos).post(validarAutoCrear, crearAuto);
autoRouter.route("/:id").get(ValidarID, traerAuto);

module.exports = autoRouter;