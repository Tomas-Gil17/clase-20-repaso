const z = require("zod");

const Validador = z.object({
    idConcierto: z.number().int().positive(),
    idEstadio: z.number().int().positive()
});

const validarCrearRelacionMW = (req, res, next) => {
    try {
        req.body = Validador.parse(req.body);
        next();

    } catch (err) {
        next(err);
    }
}

module.exports = validarCrearRelacionMW;