const express = require('express')
const router = express.Router()
const { authRequired } = require('../middleware/auth')
const { listTeams, createTeam, updateTeam, deleteTeam } = require('../controllers/teamController')

router.use(authRequired)
router.get('/', listTeams)
router.post('/', createTeam)
router.put('/:id', updateTeam)
router.delete('/:id', deleteTeam)

module.exports = router
