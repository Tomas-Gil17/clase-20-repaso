const Auto = require("../autos/auto.model");
const Conductor = require("../conductores/conductor.model");
const Garaje = require("../garaje/garaje.model");
const ConductorGaraje = require("./ConductorGaraje");

Conductor.hasMany(Auto, { foreignKey: "idConductor", onDelete: "CASCADE" });
Auto.belongsTo(Conductor, { foreignKey: "idConductor" });

Garaje.hasMany(Auto, { foreignKey: "idGaraje" });
Auto.belongsTo(Garaje, { foreignKey: "idGaraje", onDelete: "SET NULL" });

Conductor.belongsToMany(Garaje, { through: ConductorGaraje });
Garaje.belongsToMany(Conductor, { through: ConductorGaraje });

module.exports = { Auto, Conductor, Garaje, ConductorGaraje };