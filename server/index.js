const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const Habit = require('./models/Habit')
const app = express()
const PORT = process.env.PORT || 5000


app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}))


app.use(express.json())

// GET all habits
app.get('/api/habits', async (req, res) => {
  try {
    // Retrieve all habits from MongoDB
    const habits = await Habit.find()

    // Send the habits back as JSON
    res.status(200).json({
      data: habits
    })

  } catch (error) {
    // Handle database errors
    res.status(500).json({
      message: 'Failed to retrieve habits',
      error: error.message
    })
  }
})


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