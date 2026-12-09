function calculateStreaks(completedDates, asOfDate) {

 
  const uniqueDates = [...new Set(completedDates)].sort()

  const completedSet = new Set(uniqueDates)

  let bestStreak = 0
  let currentRun = 0
  let previousDate = null

  // Calculate the longest historical streak
  for (const date of uniqueDates) {

    if (previousDate === null) {
      currentRun = 1

    } else {

      const previous = new Date(`${previousDate}T00:00:00.000Z`)
      const current = new Date(`${date}T00:00:00.000Z`)

      const difference = (current - previous) / 86400000

      if (difference === 1) {
        currentRun++
      } else {
        currentRun = 1
      }
    }

    bestStreak = Math.max(bestStreak, currentRun)

    previousDate = date
  }

  // Determine whether today's or yesterday's completion
  // should be used to calculate the current streak
  let streakEndDate = asOfDate

  if (!completedSet.has(asOfDate)) {

    const yesterday = new Date(`${asOfDate}T00:00:00.000Z`)

    yesterday.setUTCDate(yesterday.getUTCDate() - 1)

    streakEndDate = yesterday.toISOString().slice(0, 10)
  }

  
  let currentStreak = 0

  const cursorDate = new Date(`${streakEndDate}T00:00:00.000Z`)

  while (completedSet.has(cursorDate.toISOString().slice(0, 10))) {

    currentStreak++

    cursorDate.setUTCDate(cursorDate.getUTCDate() - 1)
  }

  return {
    currentStreak,
    bestStreak
  }
}
module.exports = calculateStreaks