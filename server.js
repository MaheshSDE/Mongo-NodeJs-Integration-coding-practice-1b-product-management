const express = require('express')
const app = express()

const productRoutes = require('./routes/productRoutes')

const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()

app.use(express.json())
app.use('/products/', productRoutes)
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log('DB Connected Successfully..!')
  })
  .catch(err => {
    console.log(`Error: ${err}`)
  })

app.listen(3000, () => {
  console.log('server is running at:3000')
})

module.exports = app
