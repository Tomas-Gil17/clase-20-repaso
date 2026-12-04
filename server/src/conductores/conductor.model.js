const { DataTypes } = require("sequelize");
const sequelize = require("../database/sequelize");

const Conductor = sequelize.define("Conductor", {
    nombre: {
        type: DataTypes.STRING,
    },
    
    email: {
        type: DataTypes.STRING,
    },

    contrasenia: {
        type: DataTypes.STRING
    }
}, {
    timestamps: true,
    tableName: "Conductores"
})

module.exports = Conductor;