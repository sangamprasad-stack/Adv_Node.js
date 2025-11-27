const { Enrollment, Student, Course, sequelize } = require("../models");
// Student enrolls for a course
exports.enroll = async (req, res, next) => {
 try {
 const enrollment = await Enrollment.create({
 studentId: req.body.studentId,
 courseId: req.body.courseId
 });
 res.status(201).json(enrollment);
 } catch (err) {
 next(err);
 }
};
// Manager approves enrollment
exports.approveEnrollment = async (req, res, next) => {
 const t = await sequelize.transaction();
 try {
	 const enrollment = await
Enrollment.findByPk(req.params.id);
 if (!enrollment) throw new Error("Enrollment not found");
 enrollment.status = "APPROVED";
 await enrollment.save({ transaction: t });
 await t.commit();
 res.json({ message: "Enrollment approved" });
 } catch (err) {
 await t.rollback();
 next(err);
 }
};
// Query filter based on status
exports.getEnrollments = async (req, res, next) => {
 try {
 const { status } = req.query;
 const enrollments = await Enrollment.findAll({
 where: { ...(status && { status }) },
 include: [Student, Course],
 });
 res.json(enrollments);
 } catch (err) {
 next(err);
 }
};