const { Team, Employee } = require('../models')
const { logAction } = require('../utils/audit')

// GET /api/teams
async function listTeams(req, res) {
  const orgId = req.organisation.id
  try {
    const teams = await Team.findAll({
      where: { organisation_id: orgId },
      include: [{ model: Employee, through: { attributes: [] } }],
      order: [['createdAt', 'DESC']]
    })

    const result = teams.map(t => ({
      id: t.id,
      name: t.name,
      description: t.description,
      members: t.Employees || []
    }))
    res.json(result)
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Error fetching teams' })
  }
}

// POST /api/teams { name, description, employeeIds[] }
async function createTeam(req, res) {
  const orgId = req.organisation.id
  const { name, description, employeeIds = [] } = req.body

  try {
    const team = await Team.create({ name, description, organisation_id: orgId })
    if (employeeIds.length) {
      const emps = await Employee.findAll({
        where: { id: employeeIds, organisation_id: orgId }
      })
      await team.setEmployees(emps)
    }
    await logAction({
      organisation_id: orgId,
      user_id: req.user.id,
      action: 'CREATE_TEAM',
      entity_type: 'team',
      entity_id: team.id,
      details: { name, employeeIds }
    })

    const withMembers = await Team.findByPk(team.id, {
      include: [{ model: Employee, through: { attributes: [] } }]
    })
    res.status(201).json({
      id: withMembers.id,
      name: withMembers.name,
      description: withMembers.description,
      members: withMembers.Employees || []
    })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Error creating team' })
  }
}

// PUT /api/teams/:id
async function updateTeam(req, res) {
  const orgId = req.organisation.id
  const id = req.params.id
  const { name, description, employeeIds } = req.body

  try {
    const team = await Team.findOne({
      where: { id, organisation_id: orgId },
      include: [{ model: Employee }]
    })
    if (!team) return res.status(404).json({ message: 'Not found' })

    await team.update({ name, description })

    if (Array.isArray(employeeIds)) {
      const emps = await Employee.findAll({
        where: { id: employeeIds, organisation_id: orgId }
      })
      const previousIds = (team.Employees || []).map(e => e.id)
      const newIds = emps.map(e => e.id)

      await team.setEmployees(emps)

      await logAction({
        organisation_id: orgId,
        user_id: req.user.id,
        action: 'UPDATE_TEAM_ASSIGNMENTS',
        entity_type: 'team',
        entity_id: id,
        details: { from: previousIds, to: newIds }
      })
    } else {
      await logAction({
        organisation_id: orgId,
        user_id: req.user.id,
        action: 'UPDATE_TEAM',
        entity_type: 'team',
        entity_id: id,
        details: { name, description }
      })
    }

    const updated = await Team.findByPk(id, {
      include: [{ model: Employee, through: { attributes: [] } }]
    })
    res.json({
      id: updated.id,
      name: updated.name,
      description: updated.description,
      members: updated.Employees || []
    })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Error updating team' })
  }
}

// DELETE /api/teams/:id
async function deleteTeam(req, res) {
  const orgId = req.organisation.id
  const id = req.params.id
  try {
    const team = await Team.findOne({ where: { id, organisation_id: orgId } })
    if (!team) return res.status(404).json({ message: 'Not found' })
    await team.destroy()
    await logAction({
      organisation_id: orgId,
      user_id: req.user.id,
      action: 'DELETE_TEAM',
      entity_type: 'team',
      entity_id: id,
      details: {}
    })
    res.json({ ok: true })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Error deleting team' })
  }
}

module.exports = { listTeams, createTeam, updateTeam, deleteTeam }
