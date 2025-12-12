const {Router} = require("express");
const carController = require("../controllers/car.controller");

const carRouter = Router();
carRouter.post("/create",carController.CREATE)
carRouter.get("/",carController.GET);
module.exports = carRouter;