import { useState } from 'react'
import { updateHabit, deleteHabit, toggleHabit } from '../api/habits'

function getTodayDate() {
  const today = new Date()

  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function HabitCard({ habit, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [habitName, setHabitName] = useState(habit.name)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')
  const [isToggling, setIsToggling] = useState(false)


  const todayDate = getTodayDate()
  const isCompletedToday = habit.completedDates.includes(todayDate)

  // Save the updated habit name
  async function handleSave(event) {
    event.preventDefault()

    const trimmedName = habitName.trim()

    if (!trimmedName) {
      setError('Please enter a habit name.')
      return
    }

    try {
      setIsSaving(true)
      setError('')

      const updatedHabit = await updateHabit(
        habit._id,
        trimmedName
      )

      onUpdate(updatedHabit)
      setIsEditing(false)

    } catch (error) {
      setError(error.message)
    } finally {
      setIsSaving(false)
    }
  }

  // Cancel editing
  function handleCancel() {
    setHabitName(habit.name)
    setError('')
    setIsEditing(false)
  }

  // Delete the habit
  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${habit.name}"?`
    )

    if (!confirmed) {
      return
    }

    try {
      setIsDeleting(true)
      setError('')

      await deleteHabit(habit._id)

      onDelete(habit._id)

    } catch (error) {
      setError(error.message)
    } finally {
      setIsDeleting(false)
    }
  }


async function handleToggle() {
  try {
    setIsToggling(true)
    setError('')

    const updatedHabit = await toggleHabit(
      habit._id,
      todayDate
    )

    onUpdate(updatedHabit)

  } catch (error) {
    setError(error.message)
  } finally {
    setIsToggling(false)
  }
}


  return (
    <article className="habit-item">

      {isEditing ? (

        <form className="habit-edit-form" onSubmit={handleSave}>

          <div className="habit-edit-fields">
            <label htmlFor={`habit-${habit._id}`}>
              Habit name
            </label>

            <input
              type="text"
              id={`habit-${habit._id}`}
              value={habitName}
              onChange={(event) => setHabitName(event.target.value)}
              maxLength={60}
              required
            />
          </div>

          <div className="habit-actions">

            <button
              type="submit"
              className="habit-action-button save-button"
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>

            <button
              type="button"
              className="habit-action-button cancel-button"
              onClick={handleCancel}
              disabled={isSaving}
            >
              Cancel
            </button>

          </div>

        </form>

      ) : (

       <>
  {/* Habit information */}
  <div className="habit-information">
    <div className="habit-icon">✦</div>

    <div>
      <h3>{habit.name}</h3>
      <p>{habit.completedDates.length} total check-ins</p>
    </div>
  </div>

  {/* Daily completion checkbox */}
  <label className="habit-completion">
    <input
      type="checkbox"
      checked={isCompletedToday}
      onChange={handleToggle}
      disabled={isToggling}
    />

    <span>
      {isCompletedToday
        ? 'Completed today'
        : 'Mark as complete'}
    </span>
  </label>

          <div className="habit-actions">

            <span className="habit-status">ACTIVE</span>

            <button
              type="button"
              className="habit-action-button"
              onClick={() => {
                setHabitName(habit.name)
                setError('')
                setIsEditing(true)
              }}
            >
              Edit
            </button>

            <button
              type="button"
              className="habit-action-button delete-button"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>

          </div>
        </>

      )}

      {error && (
        <p className="error-message">{error}</p>
      )}

    </article>
  )
}
export default HabitCard