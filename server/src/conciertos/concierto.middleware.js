const z = require("zod");

const Validador = z.object({
    artista: z.string().min(3).max(30),
    agotado: z.boolean(),
    precioEntrada: z.number().positive().min(10),
    duracionMinutos: z.number().positive().int(),
    fecha: z.coerce.date()
});

const validarCrearConciertoMW = (req, res, next) => {
    try {
        req.body = Validador.parse(req.body);
        next();

    } catch (err) {
        next(err);
    }
}

module.exports = validarCrearConciertoMW;