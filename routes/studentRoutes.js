const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.post('/', studentController.addStudent);

router.get('/', studentController.getStudents);

router.get('/:roll', studentController.getStudent);

router.put('/:roll', studentController.updateStudent);

router.delete('/:roll', studentController.deleteStudent);

module.exports = router;
