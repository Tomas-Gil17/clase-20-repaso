const z = require("zod");

const ValidarCreacion = z.object({
    nombre: z.string().min(3).max(30),
    direccion: z.string().min(3).max(30)
})

const validarCrearGarajeMW = (req, res, next) => {
    try {
        req.body = ValidarCreacion.parse(req.body);
        next();
    } catch (err) {
        next(err);
    }
}

module.exports = validarCrearGarajeMW;