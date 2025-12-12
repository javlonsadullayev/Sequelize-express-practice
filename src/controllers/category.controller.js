
const { globalError } = require("shokhijakhon-error-handler");
const { CategoryModel } = require("../models");

module.exports = {
    async CREATE(req,res){
        try{
            let newCategory = req.body;
            let insertCategory = await CategoryModel.bulkCreate(newCategory);
            return res.status(201).json({message:`Category succesfully created !`,status:201});
        }catch(err){
            return globalError(err,res);
        }
    }
}