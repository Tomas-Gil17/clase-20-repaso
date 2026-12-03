const Auto = require("./auto.model");

const traerAutos = async (req, res, next) => {
    try {
        const autos = await Auto.findAll();

        if (autos.length == 0) {
            return res.json({ mensaje: `No hay autos por el momento` });
        }

        res.json(autos);
    } catch (err) {
        next(err);
    }
}

const crearAuto = async (req, res, next) => {
    try {
        const autoCreado = await Auto.create(req.body);
        res.status(201).json(autoCreado);
    } catch (err) {
        next(err);
    }
}

module.exports = { traerAutos, crearAuto };