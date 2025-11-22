const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { Organisation, User } = require('../models')
const { logAction } = require('../utils/audit')

const JWT_SECRET = process.env.JWT_SECRET || 'secret'

function createToken(user) {
  return jwt.sign(
    {
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      organisation_id: user.organisation_id
    },
    JWT_SECRET,
    { expiresIn: '8h' }
  )
}

// POST /api/auth/register { orgName, name, email, password }
async function register(req, res) {
  const { orgName, name, email, password } = req.body
  if (!orgName || !email || !password) {
    return res.status(400).json({ message: 'Missing required fields' })
  }
  try {
    const existing = await User.findOne({ where: { email } })
    if (existing) return res.status(400).json({ message: 'Email already in use' })

    const org = await Organisation.create({ name: orgName })
    const hash = await bcrypt.hash(password, 10)
    const user = await User.create({
      name,
      email,
      password_hash: hash,
      organisation_id: org.id,
      role: 'admin'
    })

    const token = createToken(user)
    await logAction({
      organisation_id: org.id,
      user_id: user.id,
      action: 'REGISTER_ORG',
      entity_type: 'organisation',
      entity_id: org.id,
      details: { orgName }
    })
    res.json({ accessToken: token, user })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Server error' })
  }
}

// POST /api/auth/login { email, password }
async function login(req, res) {
  const { email, password } = req.body
  if (!email || !password) return res.status(400).json({ message: 'Missing fields' })

  try {
    const user = await User.findOne({ where: { email }, include: Organisation })
    if (!user) return res.status(400).json({ message: 'Invalid credentials' })

    const ok = await bcrypt.compare(password, user.password_hash)
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' })

    const token = createToken(user)
    await logAction({
      organisation_id: user.organisation_id,
      user_id: user.id,
      action: 'LOGIN',
      entity_type: 'user',
      entity_id: user.id,
      details: { email: user.email }
    })
    res.json({ accessToken: token, user })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Server error' })
  }
}

// POST /api/auth/logout
async function logout(req, res) {
  if (req.user) {
    await logAction({
      organisation_id: req.user.organisation_id,
      user_id: req.user.id,
      action: 'LOGOUT',
      entity_type: 'user',
      entity_id: req.user.id,
      details: {}
    })
  }
  res.json({ ok: true })
}

// GET /api/auth/me
async function me(req, res) {
  res.json({ user: req.user })
}

// Simple refresh for assignment (re-sign token from old token in Authorization)
async function refresh(req, res) {
  const header = req.headers.authorization || ''
  const token = header.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'Missing token' })
  try {
    const payload = jwt.verify(token, JWT_SECRET, { ignoreExpiration: true })
    const user = await User.findByPk(payload.userId)
    if (!user) return res.status(401).json({ message: 'Invalid token user' })
    const newToken = createToken(user)
    res.json({ accessToken: newToken })
  } catch (e) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}

module.exports = { register, login, logout, me, refresh }
