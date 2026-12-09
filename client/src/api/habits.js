const API_URL = 'http://localhost:5000/api/habits'

// GET - Retrieve all habits
export async function getHabits() {
  const response = await fetch(API_URL)

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to retrieve habits')
  }

  return result.data
}

// POST - Create a new habit
export async function createHabit(name) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name })
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to create habit')
  }

  return result.data
}

// PUT - Update an existing habit
export async function updateHabit(id, name) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name })
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to update habit')
  }

  return result.data
}

// DELETE - Remove a habit
export async function deleteHabit(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to delete habit')
  }

  return result.data
}


// PATCH - Toggle daily habit completion
export async function toggleHabit(id, date) {
  const response = await fetch(`${API_URL}/${id}/toggle`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ date })
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      result.message || 'Failed to update habit completion'
    )
  }

  return result.data
}


// GET - Retrieve weekly habit analytics
export async function getWeeklyAnalytics(date) {
  const response = await fetch(
    `${API_URL}/analytics/weekly?date=${date}`
  )

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      result.message || 'Failed to retrieve weekly analytics'
    )
  }

  return result.data
}
