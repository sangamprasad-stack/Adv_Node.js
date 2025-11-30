const Enrollment = require('../models/Enrollment');
const { AppError } = require('../middlewares/errorHandler');

exports.enroll = async (req, res, next) => {
  try {
    const { studentId, courseId } = req.body;
    if (!studentId || !courseId) throw new AppError('studentId and courseId are required', 400);
    const enr = await Enrollment.create({ student: studentId, course: courseId });
    res.status(201).json({ success: true, message: 'Enrollment successful', data: enr });
  } catch (err) {
    if (err.code === 11000) return next(new AppError('Already enrolled', 409));
    next(err);
  }
};

exports.myEnrollments = async (req, res, next) => {
  try {
    const studentId = req.user.sub;
    const data = await Enrollment.find({ student: studentId }).populate('course', 'title duration');
    res.json({ success: true, data });
  } catch (err) { next(err); }
};