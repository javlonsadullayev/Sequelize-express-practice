const { globalError } = require("shokhijakhon-error-handler");
const { UserModel, PassportModel } = require("../models");

module.exports = {
    async CREATE(req, res) {
        try {
            let newUser = req.body;
            let insertUser = await UserModel.create({ full_name: newUser.full_name, birth_date: newUser.birth_date }, { returning: true });


            await PassportModel.create({
                passport_number: newUser.passport_number,
                issue_date: newUser.issue_date, expiry_date: newUser.expiry_date, user_id: insertUser.id
            });
            return res.status(201).json({ message: `User seccessfully created !`, status: 201, id: insertUser.id });
        } catch (err) {
            return globalError(err, res);
        }
    },
    async GET(req, res) {
        try {
            let users = await UserModel.findAll({
                include: {
                    model: PassportModel,
                    as: 'passport', attributes: ["passport_number", "expiry_date", 'issue_date']
                }
            });
            return res.json(users);
        } catch (err) {
            return globalError(err, res);
        }
    }
}