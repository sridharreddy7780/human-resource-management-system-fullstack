require('dotenv').config()
const app = require('./app')
const { syncDb } = require('./models')

const PORT = process.env.PORT || 4000

async function start() {
  await syncDb()
  app.listen(PORT, () => {
    console.log('Backend running at http://localhost:' + PORT)
  })
}

start()
