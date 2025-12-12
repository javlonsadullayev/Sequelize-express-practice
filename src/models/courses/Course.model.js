const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.connection");

const CourseModel = sequelize.define("Course", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    course_name: { type: DataTypes.STRING, allowNull: false }
}, {
    tableName: "courses",
    timestamps: true
});

module.exports = CourseModel;