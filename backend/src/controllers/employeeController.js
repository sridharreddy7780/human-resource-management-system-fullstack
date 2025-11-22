const { Employee } = require('../models')
const { logAction } = require('../utils/audit')

// GET /api/employees?q=
async function listEmployees(req, res) {
  const orgId = req.organisation.id
  const { q } = req.query
  const where = { organisation_id: orgId }

  try {
    let employees = await Employee.findAll({ where, order: [['createdAt', 'DESC']] })
    if (q) {
      const lower = q.toLowerCase()
      employees = employees.filter(e =>
        `${e.first_name} ${e.last_name}`.toLowerCase().includes(lower) ||
        (e.email || '').toLowerCase().includes(lower)
      )
    }
    res.json(employees)
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Error fetching employees' })
  }
}

// POST /api/employees
async function createEmployee(req, res) {
  const orgId = req.organisation.id
  try {
    const employee = await Employee.create({ ...req.body, organisation_id: orgId })
    await logAction({
      organisation_id: orgId,
      user_id: req.user.id,
      action: 'CREATE_EMPLOYEE',
      entity_type: 'employee',
      entity_id: employee.id,
      details: req.body
    })
    res.status(201).json(employee)
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Error creating employee' })
  }
}

// PUT /api/employees/:id
async function updateEmployee(req, res) {
  const orgId = req.organisation.id
  const id = req.params.id
  try {
    const employee = await Employee.findOne({ where: { id, organisation_id: orgId } })
    if (!employee) return res.status(404).json({ message: 'Not found' })
    await employee.update(req.body)
    await logAction({
      organisation_id: orgId,
      user_id: req.user.id,
      action: 'UPDATE_EMPLOYEE',
      entity_type: 'employee',
      entity_id: employee.id,
      details: req.body
    })
    res.json(employee)
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Error updating employee' })
  }
}

// DELETE /api/employees/:id
async function deleteEmployee(req, res) {
  const orgId = req.organisation.id
  const id = req.params.id
  try {
    const employee = await Employee.findOne({ where: { id, organisation_id: orgId } })
    if (!employee) return res.status(404).json({ message: 'Not found' })
    await employee.destroy()
    await logAction({
      organisation_id: orgId,
      user_id: req.user.id,
      action: 'DELETE_EMPLOYEE',
      entity_type: 'employee',
      entity_id: employee.id,
      details: {}
    })
    res.json({ ok: true })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Error deleting employee' })
  }
}

module.exports = { listEmployees, createEmployee, updateEmployee, deleteEmployee }
