const { DataTypes } = require("sequelize");
const sequelize = require("../database/sequelize");

const Concierto = sequelize.define("Concierto", {
    artista: {
        type: DataTypes.STRING,
    },
    
    agotado: {
        type: DataTypes.STRING,
    },

    precioEntrada: {
        type: DataTypes.INTEGER
    },

    duracionMinutos: {
        type: DataTypes.INTEGER
    },

    fecha: {
        type: DataTypes.DATEONLY
    },

}, {
    timestamps: true,
})

module.exports = Concierto;