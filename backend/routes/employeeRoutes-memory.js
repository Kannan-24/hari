const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController-memory');
const { employeeValidation } = require('./validation');

router.post('/', employeeValidation, employeeController.createEmployee);
router.get('/', employeeController.getEmployees);
router.get('/:id', employeeController.getEmployeeById);
router.put('/:id', employeeValidation, employeeController.updateEmployee);
router.delete('/:id', employeeController.deleteEmployee);

module.exports = router;
