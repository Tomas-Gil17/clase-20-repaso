const z = require("zod");

const ValidarCreacion = z.object({
    nombre: z.string().min(3).max(20),
    email: z.email(),
    clave: z.string().min(8)
});

const validarCrearConductor = (req, res, next) => {
    try {
        req.body = ValidarCreacion.parse(req.body);
        next();

    } catch (err) {
        next(err);
    }
}

module.exports = validarCrearConductor;