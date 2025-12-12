const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.connection");

let UserModel = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    full_name: { type: DataTypes.STRING, allowNull: false },
    birth_date: { type: DataTypes.DATE, allowNull: false }
}, {
    timestamps: true,
    tableName: 'users'

});

module.exports = UserModel;