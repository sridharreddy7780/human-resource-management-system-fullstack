const express = require('express')
const router = express.Router()
const { register, login, logout, me, refresh } = require('../controllers/authController')
const { authRequired } = require('../middleware/auth')

router.post('/register', register)
router.post('/login', login)
router.post('/logout', authRequired, logout)
router.get('/me', authRequired, me)
router.post('/refresh', refresh)

module.exports = router
