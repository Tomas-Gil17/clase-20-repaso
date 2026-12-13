const Registro = require("../database/registro");

const traerRegistros = async (req, res, next) => {
    try {
        const registros = await Registro.findAll();
        res.json(registros);
    } catch (err) {
        next(err);
    }
}

module.exports = traerRegistros;