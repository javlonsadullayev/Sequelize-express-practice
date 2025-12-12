const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.connection");

const StudentModel = sequelize.define("Student", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    fullname: { type: DataTypes.STRING, allowNull: false }
}, {
    tableName: 'students',
    timestamps: true
})

module.exports = StudentModel;