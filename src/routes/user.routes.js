const {Router} = require("express");
const userController = require("../controllers/user.controller");

const userRouter = Router();
userRouter.post("/create",userController.CREATE);
userRouter.get("/",userController.GET);

module.exports = userRouter;