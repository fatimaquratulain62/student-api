

const express = require("express");

const router = express.Router();

const {
    getStudents,
    createStudent
} = require("../controllers/studentController");

/**
 * @swagger
 * /students:
 *   get:
 *     summary: Get all students
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", getStudents);

/**
 * @swagger
 * /students:
 *   post:
 *     summary: Create Student
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateStudentDto'
 *     responses:
 *       201:
 *         description: Student Created
 */
router.post("/", createStudent);

module.exports = router;