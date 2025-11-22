const jwt = require('jsonwebtoken')
const { User, Organisation } = require('../models')

const JWT_SECRET = process.env.JWT_SECRET || 'secret'

async function authRequired(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'Missing token' })

  try {
    const payload = jwt.verify(token, JWT_SECRET)
    const user = await User.findByPk(payload.userId, { include: Organisation })
    if (!user) return res.status(401).json({ message: 'Invalid token user' })
    req.user = user
    req.organisation = user.Organisation
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}

module.exports = { authRequired }
