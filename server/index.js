const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const Habit = require('./models/Habit')
const calculateStreaks = require('./utils/streaks')
const app = express()
const PORT = process.env.PORT || 5000


app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}))


app.use(express.json())

// GET  all habits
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


// POST - Create a new habit
app.post('/api/habits', async (req, res) => {
  try {
    // Get the habit name from the request
    const { name } = req.body

    // Validate the habit name
    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        message: 'Please provide a valid habit name'
      })
    }

    
    const newHabit = new Habit({
      name: name.trim()
    })

    // Save the habit in MongoDB
    const savedHabit = await newHabit.save()

   
    res.status(201).json({
      message: 'Habit created successfully',
      data: savedHabit
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to create habit',
      error: error.message
    })
  }
})


// PUT - Update an existing habit
app.put('/api/habits/:id', async (req, res) => {
  try {
    
    const { name } = req.body

    // Validate the habit name
    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        message: 'Please provide a valid habit name'
      })
    }

    
    const habit = await Habit.findById(req.params.id)

    // Check whether the habit exists
    if (!habit) {
      return res.status(404).json({
        message: 'Habit not found'
      })
    }

    // Update the habit name
    habit.name = name.trim()

    // Save the updated habit
    const updatedHabit = await habit.save()

    // Return the updated habit
    res.status(200).json({
      message: 'Habit updated successfully',
      data: updatedHabit
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to update habit',
      error: error.message
    })
  }
})


// PATCH - Toggle daily habit completion
app.patch('/api/habits/:id/toggle', async (req, res) => {
  try {
    // Get the completion date from the request
    const { date } = req.body

    // Validate the date format
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({
        message: 'Please provide a valid date in YYYY-MM-DD format'
      })
    }

    // Find the habit using its MongoDB ID
    const habit = await Habit.findById(req.params.id)

    // Check whether the habit exists
    if (!habit) {
      return res.status(404).json({
        message: 'Habit not found'
      })
    }

    // Check whether the date is already completed
    if (habit.completedDates.includes(date)) {

      // Remove the date if already completed
      habit.completedDates = habit.completedDates.filter(
        (completedDate) => completedDate !== date
      )

    } else {

      // Add the date if not completed
      habit.completedDates.push(date)

    }

    // Save the updated habit
    const updatedHabit = await habit.save()

    // Return the updated document
    res.status(200).json({
      message: 'Habit completion updated successfully',
      data: updatedHabit
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to update habit completion',
      error: error.message
    })
  }
})


// DELETE - Remove an existing habit
app.delete('/api/habits/:id', async (req, res) => {
  try {
    // Find the habit and delete it from MongoDB
    const deletedHabit = await Habit.findByIdAndDelete(req.params.id)

    // Check whether the habit exists
    if (!deletedHabit) {
      return res.status(404).json({
        message: 'Habit not found'
      })
    }

   
    res.status(200).json({
      message: 'Habit deleted successfully',
      data: deletedHabit
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete habit',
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


// GET - Calculate weekly habit analytics
app.get('/api/habits/analytics/weekly', async (req, res) => {
  try {
    
    const selectedDate = req.query.date

    // Validate the date format
    if (!selectedDate || !/^\d{4}-\d{2}-\d{2}$/.test(selectedDate)) {
      return res.status(400).json({
        message: 'Please provide a date in YYYY-MM-DD format'
      })
    }

    
    const endDate = new Date(`${selectedDate}T00:00:00.000Z`)

    if (
      Number.isNaN(endDate.getTime()) ||
      endDate.toISOString().slice(0, 10) !== selectedDate
    ) {
      return res.status(400).json({
        message: 'Invalid calendar date'
      })
    }

    // Generate the last seven dates
    const dates = []

    for (let i = 6; i >= 0; i--) {
      const currentDate = new Date(endDate)
      currentDate.setUTCDate(endDate.getUTCDate() - i)

      dates.push(currentDate.toISOString().slice(0, 10))
    }

   
    const habits = await Habit.find()

    // Calculate streak information for every habit
    const habitStreaks = habits.map((habit) => {

    const streaks = calculateStreaks(
    habit.completedDates,
    selectedDate
  )

   return {
    id: habit._id,
    name: habit.name,
    totalCheckIns: habit.completedDates.length,
    currentStreak: streaks.currentStreak,
    bestStreak: streaks.bestStreak
  }
})

    // Find the highest current streak among habits
    const longestCurrentStreak = habitStreaks.length === 0
  ? 0
  : Math.max(
      ...habitStreaks.map((habit) => habit.currentStreak)
    )

    // Find the highest historical streak among habits
    const longestBestStreak = habitStreaks.length === 0
  ? 0
  : Math.max(
      ...habitStreaks.map((habit) => habit.bestStreak)
    )

    const totalHabits = habits.length

    // Calculate daily completion
    const daily = dates.map((date) => {
      const completed = habits.filter((habit) =>
        habit.completedDates.includes(date)
      ).length

      const dailyRate = totalHabits === 0
        ? 0
        : Math.round((completed / totalHabits) * 100)

      return {
        date,
        completed,
        totalHabits,
        completionRate: dailyRate
      }
    })

    // Calculate total weekly check-ins
    const totalCompletionsThisWeek = daily.reduce(
      (total, day) => total + day.completed,
      0
    )

    // Calculate possible weekly check-ins
    const possibleCompletionsThisWeek = totalHabits * 7

    // Calculate weekly completion percentage
    const completionRate = possibleCompletionsThisWeek === 0
      ? 0
      : Math.round(
          (totalCompletionsThisWeek / possibleCompletionsThisWeek) * 100
        )

    // Return the weekly analytics
    res.status(200).json({
    data: {
    asOfDate: selectedDate,
    totalHabits,
    totalCompletionsThisWeek,
    possibleCompletionsThisWeek,
    completionRate,

    // Overall streak statistics
    longestCurrentStreak,
    longestBestStreak,

    // Individual habit streaks
    habits: habitStreaks,

    // Daily completion information
    daily
  }
})

  } catch (error) {
    res.status(500).json({
      message: 'Failed to calculate weekly analytics',
      error: error.message
    })
  }
})


connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Dailume server running on port ${PORT}`)
  })
})