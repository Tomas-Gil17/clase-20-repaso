const sequelize = require("../database/sequelize");
const { DataTypes } = require("sequelize");

const Estadio = sequelize.define("Estadio", {
    nombre: {
        type: DataTypes.STRING
    },
    
    fechaInauguracion: {
        type: DataTypes.DATEONLY
    },
    
    capacidad: {
        type: DataTypes.INTEGER
    },

    cantidadSectores: {
        type: DataTypes.INTEGER
    },

    cantidadPuertas: {
        type: DataTypes.INTEGER
    }
}, {

});

module.exports = Estadio;