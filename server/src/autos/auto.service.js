const { Conductor } = require("../database/relaciones");
const { Garaje } = require("../database/relaciones");

const existeConductor = async (id) => {
    const conductor = await Conductor.findByPk(id);
    return conductor !== null;
}

const existeGaraje = async (id) => {
    const garaje = await Garaje.findByPk(id);
    return garaje !== null;
}

module.exports = { existeConductor, existeGaraje };