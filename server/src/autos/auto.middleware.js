const z = require("zod");

const ValidadorCrearAuto = z.object({
    marca: z.string().min(3).max(25).toUpperCase(),
    modelo: z.string().min(2).max(25),
    precio: z.coerce.number().min(1000),
    fechaSalida: z.date().default(() => new Date())
})

const validarAutoCrear = (req, res, next) => {
    try {
        req.body = ValidadorCrearAuto.parse(req.body);
        next();
    } catch (err) {
        next(err);
    }
}

module.exports = { validarAutoCrear };