const { Concierto } = require("../database/relaciones");

const traerConciertos = async (req, res, next) => {
    try {
        const pagina = Number(req.query.pagina) || 1;
        const limite = Number(req.query.limite) || 5;
        const conciertos = await Concierto.findAll();
        const inicio = (pagina - 1) * limite;
        const fin = inicio + limite;
        res.json(conciertos.slice(inicio, fin));
    } catch (err) {
        next(err);
    }
}

const crearConcierto = async (req, res, next) => {
    try {
        const conciertoNuevo = await Concierto.create(req.body);
        res.status(201).json(conciertoNuevo);
    } catch (err) {
        next(err);
    }
}

const eliminarConcierto = async (req, res, next) => {
    const { id } = req.params;

    try {
        const eliminados = await Concierto.destroy({ where: { id } });

        return eliminados === 1 ? res.status(200).json({ mensaje: `El concierto con ID ${id} fue eliminado` }) : res.status(404).json({ mensaje: `El concierto con ID ${id} no existe` });
    } catch (err) {
        next(err);
    }
}

module.exports = { traerConciertos, crearConcierto, eliminarConcierto };