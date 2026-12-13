const z = require("zod");

const Validador = z.object({
    nombre: z.string().min(3).max(30),
    fechaInauguracion: z.coerce.date(),
    capacidad: z.number().int().positive().min(100),
    cantidadSectores: z.number().int().positive(),
    cantidadPuertas: z.number().int().positive()    
})

const validarCrearEstadioMW = (req, res, next) => {
    try {
        req.body = Validador.parse(req.body);
        next();
    } catch (err) {
        next(err);
    }
}

module.exports = validarCrearEstadioMW;