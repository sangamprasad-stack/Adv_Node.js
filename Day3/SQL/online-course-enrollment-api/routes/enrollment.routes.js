const router = require("express").Router();
const validate = require("../middleware/validate");
const auth = require("../middleware/jwtAuth");
const controller = require("../controllers/enrollment.controller");

/**
 * @swagger
 * tags:
 *   - name: Enrollment
 *     description: Enrollment operations
 */

/**
 * @swagger
 * /enrollments:
 *   get:
 *     summary: List enrollments (optional filter by status)
 *     tags: [Enrollment]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [PENDING, APPROVED, REJECTED]
 *         description: Filter enrollments by status
 *     responses:
 *       '200':
 *         description: List of enrollments
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   status:
 *                     type: string
 *                     example: APPROVED
 *                   Student:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       name:
 *                         type: string
 *                         example: David
 *                   Course:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       title:
 *                         type: string
 *                         example: Node.js Masterclass
 *
 *   post:
 *     summary: Enroll a student in a course
 *     tags: [Enrollment]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - courseId
 *             properties:
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               courseId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       '201':
 *         description: Enrollment created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 studentId:
 *                   type: integer
 *                   example: 1
 *                 courseId:
 *                   type: integer
 *                   example: 1
 *                 status:
 *                   type: string
 *                   example: PENDING
 *       '400':
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing required field: studentId"
 *
 * /enrollments/{id}/approve:
 *   put:
 *     summary: Approve an enrollment (manager only)
 *     tags: [Enrollment]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Enrollment id
 *       - in: header
 *         name: x-auth-token
 *         required: true
 *         schema:
 *           type: string
 *         description: Manager auth token
 *     responses:
 *       '200':
 *         description: Enrollment approved
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Enrollment approved
 *       '401':
 *         description: Unauthorized / invalid token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid token
 */

router.post("/", validate(["studentId", "courseId"]),controller.enroll);
router.put("/:id/approve", auth,controller.approveEnrollment);
router.get("/", controller.getEnrollments);
module.exports = router;