const Concierto = require("../conciertos/concierto.model");
const Estadio = require("../estadios/estadio.model");
const ConciertoEstadio = require("./ConciertoEstadio");

Concierto.belongsToMany(Estadio, { through: ConciertoEstadio, foreignKey: "idConcierto", otherKey: "idEstadio", onDelete: "CASCADE" });
Estadio.belongsToMany(Concierto, { through: ConciertoEstadio, foreignKey: "idEstadio", otherKey: "idConcierto", onDelete: "CASCADE" });

module.exports = { Concierto, Estadio, ConciertoEstadio };