const router = require("express").Router();
const validate = require("../middleware/validate");
const controller = require("../controllers/student.controller");

/**
 * @swagger
 * tags:
 *   - name: Student
 *     description: Student operations
 */

/**
 * @swagger
 * /students:
 *   post:
 *     summary: Create a new student
 *     tags: [Student]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *             properties:
 *               name:
 *                 type: string
 *                 example: David
 *               email:
 *                 type: string
 *                 example: david@gmail.com
 *     responses:
 *       '201':
 *         description: Student created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 name:
 *                   type: string
 *                   example: David
 *                 email:
 *                   type: string
 *                   example: david@gmail.com
 *       '400':
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing required field: name"
 */

router.post("/", validate(["name", "email"]),controller.createStudent);
module.exports = router;
