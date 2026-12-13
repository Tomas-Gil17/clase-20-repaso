const { Op } = require("sequelize");
const { Estadio } = require("../database/relaciones");

const traerEstadios = async (req, res, next) => {
    try {
        const { desde, hasta } = req.query;
        const filtro = {};
    
        if (desde && hasta) {
            filtro.fechaInauguracion = { [Op.between]: [desde, hasta] };
        } else if (desde) {
            filtro.fechaInauguracion = { [Op.gte]: desde };
        } else if (hasta) {
            filtro.fechaInauguracion = { [Op.lte]: hasta };
        }
    
        const estadios = await Estadio.findAll({ where: filtro });
        res.status(200).json(estadios);
    } catch (err) {
        next(err);
    }
}

const crearEstadio = async (req, res, next) => {
    try {
        const estadioCreado = await Estadio.create(req.body);
        return res.status(201).json(estadioCreado);
    } catch (err) {
        next(err);
    }
}

const eliminarEstadio = async (req, res, next) => {
    const { id } = req.params;

    try {
        const eliminados = await Estadio.destroy({ where: { id } });

        return eliminados === 1 ? res.status(200).json({ mensaje: `El estadio con ID ${id} fue eliminado` }) : res.status(404).json({ mensaje: `El estadio con ID ${id} no existe` });
    } catch (err) {
        next(err);
    }
}

module.exports = { traerEstadios, crearEstadio, eliminarEstadio,  };