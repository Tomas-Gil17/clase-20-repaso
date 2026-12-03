// 3.5 Base de datos
const { Sequelize } = require('sequelize'); // Importo

// 3. Forma - URI de conexión
// Estructura: "database://username:password@host:port/database"
const sequelize = new Sequelize(process.env.DB_URI);

// Función para probar la conexión
async function testDB() {
    try {
        await sequelize.authenticate();
        console.log("Connection has been established successfully.");

    } catch (error) {
        console.log("Unable to connect yo the database:", error);
    }
}

module.exports = sequelize;