const z = require("zod");

const errorMW = (err, req, res, next) => {
    if (err instanceof z.ZodError) {
        return res.status(400).json(err.issues);
    }

    res.status(500).json({ mensaje: `Error desconocido` });
}

module.exports = errorMW;