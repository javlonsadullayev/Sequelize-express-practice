const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.connection");

let PassportModel = sequelize.define('Passport',{
    id:{type:DataTypes.INTEGER,autoIncrement:true,primaryKey:true},
    passport_number:{type:DataTypes.STRING,allowNull:false,unique:true},
    issue_date:{type:DataTypes.DATE,allowNull:false},
    expiry_date:{type:DataTypes.DATE,allowNull:false},
    user_id:{type:DataTypes.INTEGER,allowNull:false}

},{
    tableName:'passports',
    timestamps:true
});

module.exports = PassportModel