const express = require('express');
const { auth, permit } = require('../middlewares/authMiddleware');
const { enroll, myEnrollments } = require('../controllers/enrollmentController');

const router = express.Router();

router.post('/', auth, permit('student'), enroll);
router.get('/me', auth, permit('student'), myEnrollments);

module.exports = router;