const express = require('express');
const { auth, permit } = require('../middlewares/authMiddleware');
const { upload } = require('../utils/fileHandler');
const { createCourse, getCourses, getCourseById, uploadMaterial } = require('../controllers/courseController');

const router = express.Router();

router.post('/', auth, permit('instructor'), createCourse);
router.get('/', auth, getCourses);
router.get('/:id', auth, getCourseById);
router.post('/:id/materials', auth, permit('instructor'), upload.single('file'), uploadMaterial);

module.exports = router;