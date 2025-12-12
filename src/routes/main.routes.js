const { Router } = require("express");
const categoryRouter = require("./category.routes");
const carRouter = require("./car.routes");
const userRouter = require("./user.routes");
const { globalError, ClientError } = require("shokhijakhon-error-handler");
const { StudentModel, CourseModel } = require("../models");

const mainRouter = Router();

//One to many
mainRouter.use("/categories", categoryRouter);
mainRouter.use("/cars", carRouter);

//One to one
mainRouter.use("/users", userRouter);

//Many to many
mainRouter.post("/students/create", async (req, res) => {
    try {
        let newStudent = req.body;
        await StudentModel.create(newStudent);
        return res.status(201).json({ message: `Student succesfully created!`, status: 201 });
    } catch (err) {
        return globalError(err, res);
    }
})

mainRouter.get("/students", async (req, res) => {
    try {
        const students = await StudentModel.find();
        return res.status(200).json(students);
    } catch (err) {
        return globalError(err, res);
    }
});

mainRouter.get("/students/:id", async (req, res) => {
    try {
        const student = await StudentModel.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found", status: 404 });
        }
        return res.status(200).json(student);
    } catch (err) {
        return globalError(err, res);
    }
});

mainRouter.put("/students/:id",async (req,res) => {
        try {
            let { id } = req.params;
            const findUser = await StudentModel.findOne({ where: { id } });
            if (!findUser) throw new ClientError("User not found", 404);
            let updateData = req.body;
            await StudentModel.update(updateData, { where: { id } });
            return res.json({ message: "User successfully updated!", status: 200 });
        } catch (err) {
            console.error(err);
            return globalError(err, res);
        
    }
});

mainRouter.delete("/students/:id",async (req,res) => {
    try{
        let {id} = req.params;
        const findUser = await StudentModel.findOne({where:{id}});
        if(!findUser) throw new ClientError(`User not found`,404);
        await StudentModel.destroy({where:{id}});
        return res.json({message:`User successfully deleted`,status:200});
    }catch(err){
        return globalError(err,res);
    }
})

//kurslar
mainRouter.post("/courses/create", async (req, res) => {
    try {
        let newCourse = req.body;
        await CourseModel.create(newCourse);
        return res.status(201).json({ message: `Course succesfully created!`, status: 201 });
    } catch (err) {
        return globalError(err, res);
    }
})

mainRouter.post("/add/student/course", async (req, res) => {
    try {
        let { student_id, course_id } = req.body;
        let student = await StudentModel.findByPk(student_id);
        let course = await CourseModel.findByPk(course_id);
        await student.addCourse(course);
        return res.json({ message: `Success!` });
    } catch (err) {
        return globalError(err, res);
    }
})


mainRouter.get("/course/:id/students", async (req, res) => {
    try {
        let { id } = req.params;

        let course = await CourseModel.findByPk(id, {
            include: {
                model: StudentModel,
                through: { attributes: [] }
            }
        });
        return res.json(course);
    } catch (err) {
        return globalError(err, res)
    }
})
module.exports = mainRouter;