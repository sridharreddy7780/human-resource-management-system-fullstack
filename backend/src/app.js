const express = require('express')
const cors = require('cors')
const authRoutes = require('./routes/auth')
const employeeRoutes = require('./routes/employees')
const teamRoutes = require('./routes/teams')
const logRoutes = require('./routes/logs')

const app = express()

app.use(cors({
  origin: '*',
  credentials: false
}))


app.use(express.json())

app.get('/api/health', (req, res) => res.json({ ok: true }))

app.use('/api/auth', authRoutes)
app.use('/api/employees', employeeRoutes)
app.use('/api/teams', teamRoutes)
app.use('/api/logs', logRoutes)

module.exports = app
