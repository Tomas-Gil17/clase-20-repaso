const sequelize = require("../database/sequelize");
const { DataTypes } = require("sequelize");

const Auto = sequelize.define("Auto", {
    marca: {
        type: DataTypes.STRING
    },

    modelo: {
        type: DataTypes.STRING
    },

    precio: {
        type: DataTypes.INTEGER
    },
    
    fechaSalida: {
        type: DataTypes.DATEONLY
    }
}, {
    timestamps: true,
    paranoid: true
});

module.exports = Auto;