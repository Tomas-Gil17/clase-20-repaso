const sequelize = require("./sequelize");
const { DataTypes } = require("sequelize");

const ConductorGaraje = sequelize.define("GarajeConductor", {
    precioMensual: {
        type: DataTypes.INTEGER
    }
}, {
    tableName: "GarajeConductor"
});

module.exports = ConductorGaraje;