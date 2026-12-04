const { includes } = require("zod");
const { Auto, Conductor, Garaje } = require("../database/relaciones");
const { existeConductor, existeGaraje } = require("./auto.service");

const traerAutos = async (req, res, next) => {
    try {
        const autos = await Auto.findAll({ include: { model: Conductor, attributes: { exclude: ["contrasenia"] }} });
        res.status(200).json(autos);
    } catch (err) {
        next(err);
    }
}

const crearAuto = async (req, res, next) => {
    try {
        const { idConductor, idGaraje } = req.body;
        if (idConductor && !(await existeConductor(idConductor))) return res.status(404).json({ error: `El conductor con ID ${idConductor} no existe` });
        if (idGaraje && !(await existeGaraje(idGaraje))) return res.status(404).json({ error: `El garaje con ID ${idGaraje} no existe` });

        const autoCreado = await Auto.create(req.body);
        res.status(201).json(autoCreado);
    } catch (err) {
        next(err);
    }
}

const traerAuto = async (req, res, next) => {
    try {
        const auto = await Auto.findOne({ where: { id: req.params.id}, include: Conductor, Garaje });
        auto !== null ? res.status(200).json(auto) : res.status(404).json({ error: `Auto con ID ${req.params.id} no encontrado` })
    } catch (err) {
        next(err);
    }
}

module.exports = { traerAutos, crearAuto, traerAuto };