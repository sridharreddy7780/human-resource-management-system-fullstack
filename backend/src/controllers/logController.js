const { AuditLog, User } = require('../models')

async function listLogs(req, res) {
  const orgId = req.organisation.id
  try {
    const logs = await AuditLog.findAll({
      where: { organisation_id: orgId },
      include: [{ model: User, attributes: ['id','email','name'] }],
      order: [['createdAt', 'DESC']],
      limit: 100
    })

    const result = logs.map(l => ({
      id: l.id,
      organisation_id: l.organisation_id,
      user_id: l.user_id,
      action: l.action,
      entity_type: l.entity_type,
      entity_id: l.entity_id,
      details: l.details,
      created_at: l.createdAt
    }))
    res.json(result)
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Error fetching logs' })
  }
}

module.exports = { listLogs }
