const z = require("zod");

const ValidarID = (req, res, next) => {
    try { 
        z.coerce.number().int().positive().parse(req.params.id);
        next();
    } catch (err) {
        next(err);
    }
}

module.exports = { ValidarID };