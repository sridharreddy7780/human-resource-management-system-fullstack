const express = require('express')
const router = express.Router()
const { authRequired } = require('../middleware/auth')
const { listLogs } = require('../controllers/logController')

router.use(authRequired)
router.get('/', listLogs)

module.exports = router
