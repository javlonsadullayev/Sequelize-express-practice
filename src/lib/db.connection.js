const c = require("config");
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
    dialect: "postgres",
    database: c.get("DB_NAME"),
    port: c.get("DB_PORT"),
    host: c.get("DB_HOST"),
    password: c.get("DB_PASSWORD"),
    username: c.get("DB_USER"),
    logging: false
})

async function dbConnection() {
    try {
        await sequelize.authenticate();
        require("../models");
        await sequelize.sync({alter:true});
    } catch (err) {
        throw new Error(`DB connection error: ${err.message}`);

    }

};

module.exports = { dbConnection, sequelize };