const z = require("zod");
const { ConnectionError } = require("sequelize");

const errorMW = (err, req, res, next) => {
    if (err instanceof z.ZodError) {
        return res.status(400).json(err.issues);
    }

    if (err instanceof ConnectionError) {
        return res.status(500).json({ error: "No se pudo conectar con la base de datos" });
    }

    res.status(500).json({ mensaje: `Error desconocido` });
}

module.exports = errorMW;