const Registro = require("../database/registro");

const registrar = async (req, res, next) => {
    try {
        await Registro.create({ metodo: req.method, ruta: req.originalUrl, horario: new Date() });
        next();
    } catch (err) {
        next(err);
    }
};

module.exports = registrar;