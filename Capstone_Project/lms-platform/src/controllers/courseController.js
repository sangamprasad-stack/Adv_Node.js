const Course = require('../models/Course');
const { AppError } = require('../middlewares/errorHandler');
const cache = new Map(); // simple in-memory cache

exports.createCourse = async (req, res, next) => {
  try {
    const { title, description, instructor, duration } = req.body;
    const course = await Course.create({ title, description, instructor, duration });
    cache.delete('courses:list'); // invalidate cache
    res.status(201).json({ success: true, message: 'Course created successfully', data: course });
  } catch (err) { next(err); }
};

exports.getCourses = async (req, res, next) => {
  try {
    const { page = 1, limit = 5, duration } = req.query;
    const key = `courses:list:${page}:${limit}:${duration || 'any'}`;
    if (cache.has(key)) return res.json({ success: true, data: cache.get(key).data, pagination: cache.get(key).pagination });

    const q = {};
    if (duration) q.duration = duration;

    const [data, total] = await Promise.all([
      Course.find(q).populate('instructor', 'name email').skip((page - 1) * limit).limit(parseInt(limit)),
      Course.countDocuments(q)
    ]);

    const pagination = { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) };
    cache.set(key, { data, pagination });
    res.json({ success: true, data, pagination });
  } catch (err) { next(err); }
};

exports.getCourseById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) throw new AppError('Invalid Course ID format', 400);
    const course = await Course.findById(id).populate('instructor', 'name email');
    if (!course) throw new AppError('Course not found', 404);
    res.json({ success: true, data: course });
  } catch (err) { next(err); }
};

exports.uploadMaterial = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) throw new AppError('Invalid Course ID format', 400);
    if (!req.file) throw new AppError('No file uploaded', 400);

    const course = await Course.findById(id);
    if (!course) throw new AppError('Course not found', 404);

    course.materials.push({
      fileName: req.file.filename,
      filePath: `/uploads/${req.file.filename}`
    });

    await course.save();
    res.status(201).json({
      success: true,
      message: 'Material uploaded successfully',
      data: {
        fileName: req.file.filename,
        filePath: `/uploads/${req.file.filename}`,
        uploadedAt: new Date().toISOString()
      }
    });
  } catch (err) { next(err); }
};