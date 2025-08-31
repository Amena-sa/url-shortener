const express = require('express')
require('./db/mongoose')
const url = require('./routers/url')

const app = express()
const port = 3000

app.use(express.json())
app.use(url)

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
}) 