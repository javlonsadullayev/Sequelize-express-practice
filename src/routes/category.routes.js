const {Router} = require("express");
const categoryController = require("../controllers/category.controller");

const categoryRouter = Router();
categoryRouter.post("/create",categoryController.CREATE)
module.exports = categoryRouter;