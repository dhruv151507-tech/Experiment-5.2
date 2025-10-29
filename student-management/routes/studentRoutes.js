const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.get('/', studentController.getAllStudents);
router.post('/add', studentController.createStudent);
router.post('/update/:id', studentController.updateStudent);
router.get('/delete/:id', studentController.deleteStudent);

module.exports = router;
