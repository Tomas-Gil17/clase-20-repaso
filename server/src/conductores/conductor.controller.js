const { Conductor, Garaje, ConductorGaraje } = require("../database/relaciones");
const { hashear, validar } = require("../utils/bcrypt");


const traerConductores = async (req, res, next) => {
    try {
        const conductores = await Conductor.findAll({ attributes: { exclude: ["contrasenia"] }});
        res.json(conductores); // Respondo con un Array vacío, el mensaje no corresponde porque no se encarga la API de eso
    } catch (err) {
        next(err);
    }
}

const crearConductor = async (req, res, next) => {
    try {
        const { clave } = req.body;
        const contrasenia = hashear(clave);
        const conductorNuevo = await Conductor.create({ ...req.body, contrasenia });
        res.status(201).json({ mensaje: `Conductor creado correctamente`, id: conductorNuevo.id });
    } catch (err) {
        next(err);
    }
}

const eliminarConductor = async (req, res, next) => {
    const id = req.params.id;
    
    try {
        const conductorEliminado = await Conductor.destroy({ where: { id } });
        return conductorEliminado == 1 ? res.status(200).json({ mensaje: `El conductor con ID ${id} fue eliminado` }) : res.status(404).json({ mensaje: `El conductor con ID ${id} no existe` });
    } catch (err) {
        next(err);
    }
}

const validarConductor = async (req, res, next) => {
    try {
        const { email, clave } = req.body;

        const conductor = await Conductor.findOne({ where: { email } });

        if (conductor === null) return res.status(404).json({ error: `No existe un conductor con el email ${email}` });

        const hash = conductor.contrasenia;

        validar(clave, hash) ? res.status(200).json({ mensaje: `Usuario válido` }) : res.status(400).json({ mensaje: `Usuario inválido` });
    } catch (err) {
        next(err);
    }
}

const crearRelacion = async (req, res, next) => {
    try {
        const { ConductorId, GarajeId } = req.body;
        const conductor = await Conductor.findByPk(ConductorId);
        const garaje = await Conductor.findByPk(GarajeId);

        if (!conductor) return res.status(400).json({ error: `Conductor con ID ${ConductorId} no existe` }); 
        if (!garaje) return res.status(400).json({ error: `Garaje con ID ${GarajeId} no existe` }); 
    
        const relacion = await ConductorGaraje.create(req.body);
        res.status(201).json(relacion);
    } catch (err) {
        next(err);
    }
}

module.exports = { traerConductores, crearConductor, eliminarConductor, validarConductor, crearRelacion };