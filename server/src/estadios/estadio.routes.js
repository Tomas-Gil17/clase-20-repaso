const estadioRouter = require("express").Router();
const { traerEstadios, crearEstadio, eliminarEstadio } = require("./estadio.controller");
const validarCrearEstadioMW = require("./estadio.middleware");
const { ValidarID } = require("../middlewares/validarID.middleware");

estadioRouter.route("/").get(traerEstadios).post(validarCrearEstadioMW, crearEstadio);
estadioRouter.delete("/:id", ValidarID, eliminarEstadio);

module.exports = estadioRouter;