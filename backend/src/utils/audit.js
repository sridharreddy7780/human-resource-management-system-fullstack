const { AuditLog } = require('../models')

async function logAction({ organisation_id, user_id, action, entity_type, entity_id, details }) {
  try {
    await AuditLog.create({ organisation_id, user_id, action, entity_type, entity_id, details })
  } catch (e) {
    console.error('Audit log error', e)
  }
}

module.exports = { logAction }
