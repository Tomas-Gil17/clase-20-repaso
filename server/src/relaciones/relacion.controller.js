const { ConciertoEstadio, Concierto, Estadio } = require("../database/relaciones");

const traerRelaciones = async (req, res, next) => {
    try {
        const orden = (req.query.orden || "asc").toUpperCase();

        if (orden !== "ASC" && orden !== "DESC") {
            return res.status(400).json({ error: "orden debe ser asc o desc" });
        }

        const relaciones = await ConciertoEstadio.findAll({ order: [["idConcierto", orden], ["idEstadio", orden]]});

        res.json(relaciones);
    } catch (err) {
        next(err);
    }
}

// const crearRelacion = async (req, res, next) => {
//     try {
//         const relacionNueva = await ConciertoEstadio.create(req.body);
//         res.status(201).json(relacionNueva);
//     } catch (err) {
//         next(err);
//     }
// }

// const eliminarConductor = async (req, res, next) => {
//     const id = req.params.id;
    
//     try {
//         const conductorEliminado = await Conductor.destroy({ where: { id } });
//         return conductorEliminado == 1 ? res.status(200).json({ mensaje: `El conductor con ID ${id} fue eliminado` }) : res.status(404).json({ mensaje: `El conductor con ID ${id} no existe` });
//     } catch (err) {
//         next(err);
//     }
// }

// const validarConductor = async (req, res, next) => {
//     try {
//         const { email, clave } = req.body;

//         const conductor = await Conductor.findOne({ where: { email } });

//         if (conductor === null) return res.status(404).json({ error: `No existe un conductor con el email ${email}` });

//         const hash = conductor.contrasenia;

//         validar(clave, hash) ? res.status(200).json({ mensaje: `Usuario válido` }) : res.status(400).json({ mensaje: `Usuario inválido` });
//     } catch (err) {
//         next(err);
//     }
// }

const crearRelacion = async (req, res, next) => {
    try {
        const { idConcierto, idEstadio } = req.body;
        const concierto = await Concierto.findByPk(idConcierto);
        const estadio = await Estadio.findByPk(idEstadio);

        if (!concierto) return res.status(400).json({ error: `Concierto con ID ${idConcierto} no existe` }); 
        if (!estadio) return res.status(400).json({ error: `Estadio con ID ${idEstadio} no existe` }); 
    
        const relacion = await ConciertoEstadio.create(req.body);
        res.status(201).json(relacion);
    } catch (err) {
        next(err);
    }
}

// module.exports = { traerConductores, crearConductor, eliminarConductor, validarConductor, crearRelacion };
module.exports = { traerRelaciones, crearRelacion };