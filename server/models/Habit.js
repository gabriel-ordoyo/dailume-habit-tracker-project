const mongoose = require('mongoose')

// Define the structure of a habit
const habitSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  completedDates: {
    type: [String],
    default: []
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
})


const Habit = mongoose.model('Habit', habitSchema)

module.exports = Habit