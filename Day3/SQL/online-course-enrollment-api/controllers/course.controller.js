const { Course } = require("../models");
exports.createCourse = async (req, res, next) => {
 try {
 const course = await Course.create(req.body);
 res.status(201).json(course);
 } catch (err) {
 next(err);
 }
};