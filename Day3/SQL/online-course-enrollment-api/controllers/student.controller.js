const { Student } = require("../models");
exports.createStudent = async (req, res, next) => {
 try {
 const student = await Student.create(req.body);
 res.status(201).json(student);
 } catch (err) {
 next(err);
 }
};