const conductorRouter = require("express").Router();
const { traerConductores, crearConductor, eliminarConductor, validarConductor, crearRelacion } = require("./conductor.controller");
const validarCrearConductor = require("./conductor.middleware");
const { ValidarID } = require("../middlewares/validarID.middleware");
const { validarDatos } = require("../middlewares/validarRelacion.middleware");

conductorRouter.route("/").get(traerConductores).post(validarCrearConductor, crearConductor);
conductorRouter.route("/:id").delete(ValidarID, eliminarConductor);
conductorRouter.post("/validar", validarConductor);
conductorRouter.post("/garaje", validarDatos, crearRelacion)

module.exports = conductorRouter;