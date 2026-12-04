const sequelize = require("../database/sequelize");
const { DataTypes } = require("sequelize");

const Garaje = sequelize.define("Garaje", {
    nombre: {
        type: DataTypes.STRING
    },
    
    direccion: {
        type: DataTypes.STRING
    },
    
    urlImagen: {
        type: DataTypes.STRING
    }
}, {

});

module.exports = Garaje;