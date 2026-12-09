const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const app = express()
const PORT = process.env.PORT || 5000


app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}))


app.use(express.json())

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Dailume API is running!'
  })
})

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Dailume server running on port ${PORT}`)
  })
})