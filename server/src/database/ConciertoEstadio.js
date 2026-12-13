const sequelize = require("./sequelize");
const { DataTypes } = require("sequelize");

const ConciertoEstadio = sequelize.define("ConciertoEstadio", {
    idConcierto: {
        type: DataTypes.INTEGER,
        primaryKey: true,
    },
    idEstadio: {
        type: DataTypes.INTEGER,
        primaryKey: true
    }
    
}, {
    tableName: "ConciertoEstadio"
});

module.exports = ConciertoEstadio;