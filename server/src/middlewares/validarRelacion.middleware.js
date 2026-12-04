const z = require("zod");

const Validador = z.object({
    ConductorId: z.number().positive(),
    GarajeId: z.number().positive(),
    precioMensual: z.number().positive()
})

const validarDatos = async (req, res, next) => {
    try {
        req.body = Validador.parse(req.body);
        next(); 
    } catch (err) {
        next(err);
    }
}

module.exports = { validarDatos };