const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.connection");

const CategoryModel = sequelize.define(`Category`, {
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    category_name:{
        type:DataTypes.STRING,
        allowNull:false
    }
}, {
    tableName: 'categories',
    timestamps: true
})

module.exports = CategoryModel;