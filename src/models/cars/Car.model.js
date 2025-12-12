const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.connection");

const CarModel = sequelize.define('Car',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    carname:{
        type:DataTypes.STRING,
        allowNull:false
    },
    car_year:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    car_color:{
        type:DataTypes.STRING,
        allowNull:false
    },
    car_transmission_type:{
        type:DataTypes.ENUM('manual','avtomatic'),
        allowNull:false
    },
    category_id:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
},{
  tableName:'cars',
  timestamps:true
});

module.exports = CarModel;