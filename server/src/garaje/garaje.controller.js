const { Garaje } = require("../database/relaciones");

const traerGarajes = async (req, res, next) => {
    try {
        const garajes = await Garaje.findAll();
        res.status(200).json(garajes);

    } catch (err) {
        next(err);
    }
}

const crearGaraje = async (req, res, next) => {
    try {
        if (!req.file) return res.status(400).json({ error: `Debe enviar una imagen del garaje` });
        const ruta = `http://localhost:${process.env.PUERTO}/imagenes/${req.file.filename}`;
        const garajeCreado = await Garaje.create({ ...req.body, urlImagen: ruta })
        return res.status(201).json(garajeCreado);
    } catch (err) {
        next(err);
    }
}

module.exports = { traerGarajes, crearGaraje };