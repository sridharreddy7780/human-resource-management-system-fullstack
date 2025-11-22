const express = require('express')
const router = express.Router()
const { authRequired } = require('../middleware/auth')
const { listEmployees, createEmployee, updateEmployee, deleteEmployee } = require('../controllers/employeeController')

router.use(authRequired)
router.get('/', listEmployees)
router.post('/', createEmployee)
router.put('/:id', updateEmployee)
router.delete('/:id', deleteEmployee)

module.exports = router
