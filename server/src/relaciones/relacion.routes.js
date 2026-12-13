const relacionRouter = require("express").Router();
const { traerRelaciones, crearRelacion } = require("./relacion.controller");
// const { traerConductores, crearConductor, eliminarConductor, validarConductor, crearRelacion } = require("./conductor.controller");
const validarCrearRelacionMW = require("./relacion.middleware");
// const validarCrearConductor = require("./conductor.middleware");
// const { ValidarID } = require("../middlewares/validarID.middleware");
// const { validarDatos } = require("../middlewares/validarRelacion.middleware");

relacionRouter.route("/").get(traerRelaciones).post(validarCrearRelacionMW, crearRelacion);
// conciertoRouter.route("/").get(traerConductores).post(validarCrearConductor, crearConductor);
// conciertoRouter.route("/:id").delete(ValidarID, eliminarConductor);
// conciertoRouter.post("/validar", validarConductor);
// conciertoRouter.post("/garaje", validarDatos, crearRelacion)

module.exports = relacionRouter;