const conciertoRouter = require("express").Router();
const { traerConciertos, crearConcierto, eliminarConcierto } = require("./concierto.controller");
const validarCrearConciertoMW = require("./concierto.middleware");
const { ValidarID } = require("../middlewares/validarID.middleware");

conciertoRouter.route("/").get(traerConciertos).post(validarCrearConciertoMW, crearConcierto);
conciertoRouter.delete("/:id", ValidarID, eliminarConcierto);
module.exports = conciertoRouter;