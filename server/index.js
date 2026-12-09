const express = require('express')
const cors = require('cors')
require('dotenv').config()


const app = express()


const PORT = process.env.PORT || 5000

// Allow the React frontend to communicate with Express
app.use(cors({
  origin: 'http://localhost:5173'
}))


app.use(express.json())

// Test endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Dailume API is running!'
  })
})


app.listen(PORT, () => {
  console.log(`Dailume server running on port ${PORT}`)
})
