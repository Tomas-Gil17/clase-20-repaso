const sequelize = require("./sequelize");
const { DataTypes } = require("sequelize");

const Registro = sequelize.define("Registro", {
    metodo: {
        type: DataTypes.STRING,
    },

    ruta: {
        type: DataTypes.STRING,
    },

    horario: {
        type: DataTypes.DATE,
    }
}, {
    tableName: "Registro",
    timestamps: false
});

module.exports = Registro;