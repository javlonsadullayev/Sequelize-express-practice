const { globalError } = require("shokhijakhon-error-handler");
const { CarModel, CategoryModel } = require("../models");


module.exports = {
    async CREATE(req, res) {
        try {
            let newCar = req.body;
            let insertCar = await CarModel.create(newCar);
            return res.status(201).json({ message: `Car successfully creted`, status: 201 });
        } catch (err) {
            return globalError(err, res);
        }
    },
    async GET(req, res) {
        try {
            let cars = await CarModel.findAll({
                include: {
                    model: CategoryModel,
                    attributes: ["category_name"]
                },
                attributes: ["carname", "car_year", "car_color", "car_transmission_type"]
            });

            return res.json(cars);
        } catch (err) {
            return globalError(err, res);
        }
    }
}