const garajeRouter = require("express").Router();
const { traerGarajes, crearGaraje } = require("./garaje.controller");
const validarCrearGarajeMW = require("./garage.middleware");
const upload = require("../utils/multer");

garajeRouter.route("/").get(traerGarajes).post(upload.single("imagen"), validarCrearGarajeMW, crearGaraje);

module.exports = garajeRouter;