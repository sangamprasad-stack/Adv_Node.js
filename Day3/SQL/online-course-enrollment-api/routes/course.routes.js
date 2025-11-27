const router = require("express").Router();
const validate = require("../middleware/validate");
const controller = require("../controllers/course.controller");

/**
 * @swagger
 * tags:
 *   - name: Course
 *     description: Course operations
 */

/**
 * @swagger
 * /courses:
 *   post:
 *     summary: Create a new course
 *     tags: [Course]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - instructor
 *             properties:
 *               title:
 *                 type: string
 *                 example: Node.js Masterclass
 *               instructor:
 *                 type: string
 *                 example: John Watson
 *     responses:
 *       '201':
 *         description: Course created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 title:
 *                   type: string
 *                   example: Node.js Masterclass
 *                 instructor:
 *                   type: string
 *                   example: John Watson
 *       '400':
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing required field: title"
 *       '500':
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 */

router.post("/", validate(["title", "instructor"]),controller.createCourse);
module.exports = router;