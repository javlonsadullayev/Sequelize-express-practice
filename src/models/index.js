
const CarModel = require("./cars/Car.model");
const CategoryModel = require("./cars/Category.model");
const CourseModel = require("./courses/Course.model");
const StudentModel = require("./students/Student.model");
const PassportModel = require("./user/Passport.model");
const UserModel = require("./user/User.model");

//One to many
CategoryModel.hasMany(CarModel, { foreignKey: "category_id", onDelete: "CASCADE" });
CarModel.belongsTo(CategoryModel, { foreignKey: "category_id" });

//One to one
UserModel.hasOne(PassportModel, { foreignKey: 'user_id', onDelete: "CASCADE", as: "passport" });
PassportModel.belongsTo(UserModel, { foreignKey: "user_id", as: "passport" })

//Many to many
StudentModel.belongsToMany(CourseModel, {
    through: "student_courses",
    foreignKey: "student_id",
    otherKey: "course_id"
});
CourseModel.belongsToMany(StudentModel, {
    through: "student_courses",
    foreignKey: "course_id",
    otherKey: "student_id"
});
module.exports = { CategoryModel, CarModel, UserModel, PassportModel, StudentModel, CourseModel }